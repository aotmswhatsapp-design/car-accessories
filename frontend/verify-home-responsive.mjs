import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9351;
const PROFILE = path.resolve(".chrome-home-verify");
const BASE = "http://localhost:3000";
const ROUTE = "/";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForDebugger() {
  for (let i = 0; i < 80; i++) {
    try {
      return await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json();
    } catch {
      await sleep(250);
    }
  }
  throw new Error("debugger never came up");
}

let seq = 0;
const pending = new Map();

function send(ws, method, params = {}) {
  const id = ++seq;
  ws.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    setTimeout(() => {
      if (pending.has(id)) {
        pending.delete(id);
        reject(new Error(`${method} timed out`));
      }
    }, 60000);
  });
}

const chrome = spawn(CHROME, [
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${PROFILE}`,
  "--headless=new",
  "--hide-scrollbars",
  "--no-first-run",
  "--no-default-browser-check",
  "--disable-extensions",
  "--force-device-scale-factor=1",
  "about:blank",
]);
chrome.stderr.on("data", () => {});

const VIEWPORTS = [
  { name: "desktop-1920", width: 1920, height: 1080, mobile: false },
  { name: "desktop-1440", width: 1440, height: 900, mobile: false },
  { name: "laptop-1366", width: 1366, height: 768, mobile: false },
  { name: "laptop-1280", width: 1280, height: 800, mobile: false },
  { name: "laptop-1180", width: 1180, height: 800, mobile: false },
  { name: "tablet-1024", width: 1024, height: 768, mobile: false },
  { name: "tablet-900", width: 900, height: 1000, mobile: false },
  { name: "tablet-820", width: 820, height: 1180, mobile: false },
  { name: "tablet-768", width: 768, height: 1024, mobile: false },
  { name: "mobile-480", width: 480, height: 900, mobile: true },
  { name: "mobile-430", width: 430, height: 932, mobile: true },
  { name: "mobile-390", width: 390, height: 844, mobile: true },
  { name: "mobile-360", width: 360, height: 800, mobile: true },
  { name: "mobile-320", width: 320, height: 740, mobile: true },
];

const MEASURE = `(() => {
  const vw = window.innerWidth;
  const docW = document.documentElement.scrollWidth;
  const bodyW = document.body.scrollWidth;
  const offenders = [];
  const path = (el) => {
    const parts = [];
    let n = el;
    while (n && n !== document.body && parts.length < 4) {
      const cls = typeof n.className === "string" ? n.className : "";
      parts.unshift(n.tagName.toLowerCase() + (cls ? "." + cls.trim().split(/\\s+/).slice(0, 2).join(".") : ""));
      n = n.parentElement;
    }
    return parts.join(" > ");
  };
  const all = document.querySelectorAll("body *");
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.position === "fixed") continue;
    if (cs.visibility === "hidden" || cs.display === "none") continue;
    // decorative layers and the off-canvas drawer are intentionally clipped
    if (el.closest("[aria-hidden='true']")) continue;
    if (el.closest("aside")) continue;
    if (el.closest("svg")) continue;
    if (r.right > vw + 1 || r.left < -1) {
      const over = Math.max(Math.round(r.right - vw), Math.round(-r.left));
      offenders.push({
        p: path(el),
        left: Math.round(r.left),
        right: Math.round(r.right),
        w: Math.round(r.width),
        over,
        pos: cs.position,
        anim: cs.animationName,
      });
    }
  }
  const uniq = [];
  const seen = new Set();
  for (const o of offenders) {
    if (seen.has(o.p)) continue;
    seen.add(o.p);
    uniq.push(o);
  }
  const sections = Array.from(document.querySelectorAll("main > section, main > div, footer")).map((s) => ({
    tag: s.tagName.toLowerCase(),
    id: s.id || "",
    left: Math.round(s.getBoundingClientRect().left),
    right: Math.round(s.getBoundingClientRect().right),
    sw: s.scrollWidth,
    cw: s.clientWidth,
    ovfx: getComputedStyle(s).overflowX,
  }));
  return {
    vw,
    docW,
    bodyW,
    overflow: docW - vw,
    offenders: uniq.sort((a, b) => b.over - a.over).slice(0, 14),
    offenderCount: uniq.length,
    sections,
  };
})()`;

try {
  await waitForDebugger();
  const target = await (
    await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: "PUT" })
  ).json();

  const ws = await new Promise((res, rej) => {
    const s = new WebSocket(target.webSocketDebuggerUrl);
    s.onopen = () => res(s);
    s.onerror = rej;
  });

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    }
  };

  await send(ws, "Page.enable");
  await send(ws, "Runtime.enable");

  const evaluate = async (expression) => {
    const { result, exceptionDetails } = await send(ws, "Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (exceptionDetails) throw new Error(JSON.stringify(exceptionDetails));
    return result.value;
  };

  const report = {};

  for (const vp of VIEWPORTS) {
    await send(ws, "Emulation.setDeviceMetricsOverride", {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 1,
      mobile: vp.mobile,
    });
    await send(ws, "Page.navigate", { url: BASE + ROUTE });
    await sleep(6000);
    // force every scroll-reveal / lazy layer to materialise before measuring
    report[vp.name] = await evaluate(`(async () => {
      const step = Math.round(window.innerHeight * 0.75);
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 90));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 700));
      return ${MEASURE};
    })()`);
  }

  fs.writeFileSync(path.resolve("home-responsive-report.json"), JSON.stringify(report, null, 2));

  for (const [name, data] of Object.entries(report)) {
    console.log(`\n== ${name}  vw=${data.vw} doc=${data.docW} body=${data.bodyW} overflow=${data.overflow} offenders=${data.offenderCount}`);
    for (const o of data.offenders) {
      console.log(`   L${o.left} R${o.right} W${o.w} pos=${o.pos} anim=${o.anim} :: ${o.p}`);
    }
  }

  ws.close();
} finally {
  chrome.kill();
  await sleep(1200);
  try {
    fs.rmSync(PROFILE, { recursive: true, force: true });
  } catch {}
}
