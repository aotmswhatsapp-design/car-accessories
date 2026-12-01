import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9361;
const PROFILE = path.resolve(".chrome-acc-plates-" + Date.now());
const OUT = path.resolve(".");
const BASE = "http://localhost:3001";
const ROUTE = "/services/car-accessories";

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

let ws;
try {
  await waitForDebugger();
  const target = await (
    await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: "PUT" })
  ).json();

  ws = await new Promise((res, rej) => {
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

  const evaluate = async (expression) => {
    const { result } = await send(ws, "Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    return result.value;
  };

  const shot = async (name) => {
    const { data } = await send(ws, "Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(OUT, `preview-acc-${name}.png`), Buffer.from(data, "base64"));
  };

  const report = {};

  /* ── desktop: plate alignment ─────────────────────────────── */
  await send(ws, "Emulation.setDeviceMetricsOverride", {
    width: 1440, height: 900, deviceScaleFactor: 1, mobile: false,
  });
  await send(ws, "Page.navigate", { url: BASE + ROUTE });
  await sleep(6000);

  await evaluate(`document.getElementById("accessories")?.scrollIntoView({block:"start"})`);
  await sleep(4500);
  await shot("accessories");

  report.plates = await evaluate(`(() => {
    const cards = Array.from(document.querySelectorAll("#accessories article"));
    return cards.map((card) => {
      const h3 = card.querySelector("h3");
      const p = card.querySelector("h3 + p");
      const rule = card.querySelector("p + span");
      return {
        title: h3?.innerText.trim(),
        titleTop: Math.round(h3.getBoundingClientRect().top),
        copyTop: Math.round(p.getBoundingClientRect().top),
        ruleTop: Math.round(rule.getBoundingClientRect().top),
        cardHeight: Math.round(card.getBoundingClientRect().height),
      };
    });
  })()`);

  report.desktopBasics = await evaluate(`(() => {
    const q = (s) => document.querySelector(s);
    const qa = (s) => Array.from(document.querySelectorAll(s));
    return {
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      title: document.title,
      sectionCount: qa("main > section").length,
      faqTriggers: qa("[id^='accessories-faq-trigger-']").length,
      serviceField: q("#enquiry select")?.value,
      schemaType: (() => { try { return qa("script[type='application/ld+json']").map((n) => JSON.parse(n.textContent)["@type"]); } catch (e) { return "parse-error"; } })(),
      heroImageWidth: Math.round(q("img[alt*='Quilted tan']")?.getBoundingClientRect().width ?? 0),
      phones: qa("a[href^='tel:']").map((a) => a.getAttribute("href")).filter((v, i, arr) => arr.indexOf(v) === i),
      h2s: qa("main h2").map((h) => {
        const cs = getComputedStyle(h);
        return {
          text: h.innerText.replace(/\\s+/g, " ").trim(),
          lines: Math.round(h.getBoundingClientRect().height / (parseFloat(cs.lineHeight) || 1)),
        };
      }),
    };
  })()`);

  /* ── mobile ──────────────────────────────────────────────── */
  await send(ws, "Emulation.setDeviceMetricsOverride", {
    width: 390, height: 844, deviceScaleFactor: 2, mobile: true,
  });
  await send(ws, "Page.navigate", { url: BASE + ROUTE });
  await sleep(6000);

  await evaluate(`document.getElementById("accessories")?.scrollIntoView({block:"start"})`);
  await sleep(4500);

  report.mobile = await evaluate(`(() => {
    const q = (s) => document.querySelector(s);
    return {
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      serviceField: q("#enquiry select")?.value,
      plateCopyTop: Math.round(q("#accessories article h3 + p")?.getBoundingClientRect().top ?? 0),
      wideElements: Array.from(document.querySelectorAll("main *")).filter((el) => !el.closest("[aria-hidden='true']") && el.getBoundingClientRect().right > window.innerWidth + 1 && el.getBoundingClientRect().width > 0).slice(0, 4).map((el) => el.tagName + " " + (el.className || "").toString().slice(0, 70)),
    };
  })()`);

  report.consoleErrors = consoleErrors;
  console.log(JSON.stringify(report, null, 2));
} finally {
  try { if (ws) await send(ws, "Browser.close"); } catch {}
  await sleep(1000);
  try { chrome.kill(); } catch {}
  await sleep(800);
  try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch {}
}
