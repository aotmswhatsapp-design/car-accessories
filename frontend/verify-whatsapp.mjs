import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9365;
const PROFILE = path.resolve(".chrome-wa-verify");
const OUT = path.resolve(".");
const BASE = process.env.BASE ?? "http://localhost:3000";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const SEL = "a[data-floating='whatsapp']";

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

let seq = 0;
const pending = new Map();
const consoleErrors = [];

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
    }, 45000);
  });
}

try {
  for (let i = 0; i < 80; i++) {
    try {
      await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json();
      break;
    } catch {
      await sleep(250);
    }
  }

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
    } else if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
      consoleErrors.push(msg.params.args.map((a) => a.value ?? a.description).join(" "));
    } else if (msg.method === "Runtime.exceptionThrown") {
      consoleErrors.push(
        msg.params.exceptionDetails.text +
          " " +
          (msg.params.exceptionDetails.exception?.description ?? ""),
      );
    }
  };

  await send(ws, "Page.enable");
  await send(ws, "Runtime.enable");

  const ev = async (expression) =>
    (await send(ws, "Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }))
      .result.value;

  const shot = async (name) => {
    const { data } = await send(ws, "Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(OUT, `preview-wa-${name}.png`), Buffer.from(data, "base64"));
  };

  const hover = async (x, y) => {
    await send(ws, "Input.dispatchMouseEvent", { type: "mouseMoved", x, y, button: "none" });
  };

  const probe = `(() => {
    const link = document.querySelector(${JSON.stringify(SEL)});
    if (!link) return { found: false };
    const r = link.getBoundingClientRect();
    const cs = getComputedStyle(link);
    const label = link.querySelector("span");
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return {
      found: true,
      href: link.getAttribute("href"),
      target: link.getAttribute("target"),
      rel: link.getAttribute("rel"),
      ariaHidden: link.getAttribute("aria-hidden"),
      tabIndex: link.getAttribute("tabindex"),
      opacity: cs.opacity,
      pointerEvents: cs.pointerEvents,
      zIndex: cs.zIndex,
      position: cs.position,
      box: {
        left: Math.round(r.left),
        top: Math.round(r.top),
        right: Math.round(r.right),
        bottom: Math.round(r.bottom),
        width: Math.round(r.width),
        height: Math.round(r.height),
      },
      offsets: {
        fromRight: Math.round(window.innerWidth - r.right),
        fromBottom: Math.round(window.innerHeight - r.bottom),
      },
      labelOpacity: label ? getComputedStyle(label).opacity : null,
      hitIsButton: !!hit && (hit === link || link.contains(hit)),
      hitLeftOfCircle: (() => {
        const left = document.elementFromPoint(r.left - 24, r.top + r.height / 2);
        return !!left && (left === link || link.contains(left));
      })(),
      hitChain: hit ? (hit.closest("a") ? "a" : hit.tagName.toLowerCase()) : null,
      hitInsidePanel: !!hit?.closest("#mobile-nav"),
      viewport: { w: window.innerWidth, h: window.innerHeight },
      scrollWidth: document.documentElement.scrollWidth,
    };
  })()`;

  const report = {};

  /* ── desktop 1440x900 ─────────────────────────────────────── */
  await send(ws, "Emulation.setDeviceMetricsOverride", {
    width: 1440, height: 900, deviceScaleFactor: 1, mobile: false,
  });
  await send(ws, "Page.navigate", { url: BASE + "/" });
  await sleep(6500);

  report.desktopTop = await ev(probe);
  report.fabDom = await ev(`(() => {
    const a = document.querySelector(${JSON.stringify(SEL)});
    const circle = a.children[a.children.length - 1];
    const inner = circle.firstElementChild?.tagName === "SPAN" ? circle.children[circle.children.length - 1] : null;
    const info = (el) => {
      if (!el) return null;
      const cs = getComputedStyle(el);
      return { cls: el.className, display: cs.display, w: cs.width, h: cs.height, radius: cs.borderRadius };
    };
    const d = document.createElement("div");
    d.className = "h-12 w-12";
    d.style.position = "absolute";
    document.body.appendChild(d);
    const r = d.getBoundingClientRect();
    const probeBox = { w: r.width, h: r.height };
    d.remove();
    return { anchor: info(a), circle: info(circle), inner: info(inner), probeBox };
  })()`);
  await shot("desktop");

  const box = report.desktopTop.box;
  await hover(box.right - box.width / 2, box.top + box.height / 2);
  await sleep(600);
  report.desktopHover = await ev(probe);
  report.desktopHoverLabelText = await ev(
    `document.querySelector(${JSON.stringify(SEL)})?.querySelector("span")?.textContent.trim() ?? null`,
  );
  await shot("desktop-hover");

  /* bottom of the page: the footer bottom bar owns that corner */
  await ev(`window.scrollTo(0, document.documentElement.scrollHeight)`);
  await sleep(1400);
  report.desktopBottom = await ev(probe);
  await shot("desktop-bottom");

  /* the button must come back when scrolling up again */
  await ev(`window.scrollTo(0, 1200)`);
  await sleep(1200);
  report.desktopBackUp = await ev(probe);

  /* client navigation to a service page keeps a single working button */
  await ev(`document.querySelector("a[href='/services/thar-mods']")?.click()`);
  await sleep(3500);
  report.desktopServicePage = await ev(probe);
  report.servicePath = await ev(`location.pathname`);
  await shot("desktop-service");

  /* and it steps aside again at the bottom of a service page */
  await ev(`window.scrollTo(0, document.documentElement.scrollHeight)`);
  await sleep(1400);
  report.desktopServiceBottom = await ev(probe);

  /* ── mobile 390x844 ───────────────────────────────────────── */
  await send(ws, "Emulation.setDeviceMetricsOverride", {
    width: 390, height: 844, deviceScaleFactor: 2, mobile: true,
  });
  await send(ws, "Page.navigate", { url: BASE + "/" });
  await sleep(6000);

  report.mobileTop = await ev(probe);
  await shot("mobile");

  await ev(`document.querySelector("button[aria-controls='mobile-nav']")?.click()`);
  await sleep(900);
  report.mobileMenuOpen = await ev(probe);
  await shot("mobile-menu");

  await ev(`document.querySelector("button[aria-controls='mobile-nav']")?.click()`);
  await sleep(700);

  report.mobileCount = await ev(
    `document.querySelectorAll(${JSON.stringify(SEL)}).length`,
  );

  report.consoleErrors = consoleErrors;
  fs.writeFileSync(path.join(OUT, "wa-report.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));

  ws.close();
} finally {
  chrome.kill();
  await sleep(1200);
  try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch {}
}
