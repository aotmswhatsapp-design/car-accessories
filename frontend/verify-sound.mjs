import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9351;
const PROFILE = path.resolve(".chrome-sound-verify");
const OUT = path.resolve(".");
const BASE = "http://localhost:3000";
const ROUTE = "/services/sound-proofing";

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
    }, 45000);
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
  await send(ws, "Emulation.setFocusEmulationEnabled", { enabled: true });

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
    fs.writeFileSync(path.join(OUT, `preview-sound-${name}.png`), Buffer.from(data, "base64"));
  };

  const sections = [
    "top", "noise", "what", "benefits", "zones", "standards",
    "process", "compare", "fit", "care", "faq", "local",
  ];

  const report = {};

  /* ── desktop ─────────────────────────────────────────────── */
  await send(ws, "Emulation.setDeviceMetricsOverride", {
    width: 1440, height: 900, deviceScaleFactor: 1, mobile: false,
  });
  await send(ws, "Page.navigate", { url: BASE + ROUTE });
  await sleep(6000);

  report.desktop = await evaluate(`(() => {
    const q = (s) => document.querySelector(s);
    const qa = (s) => Array.from(document.querySelectorAll(s));
    const h2s = qa("main h2").map((h) => {
      const cs = getComputedStyle(h);
      return {
        text: h.innerText.replace(/\\s+/g, " ").trim(),
        lines: Math.round(h.getBoundingClientRect().height / (parseFloat(cs.lineHeight) || 1)),
      };
    });
    return {
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      scrollHeight: document.documentElement.scrollHeight,
      title: document.title,
      h1: q("h1")?.innerText.replace(/\\s+/g, " ").trim(),
      missingSections: ${JSON.stringify(sections)}.filter((id) => !document.getElementById(id)),
      sectionCount: qa("main > section").length,
      faqTriggers: qa("[id^='sound-faq-trigger-']").length,
      firstFaqExpanded: q("[id^='sound-faq-trigger-']")?.getAttribute("aria-expanded"),
      serviceField: q("#enquiry select")?.value,
      breadcrumb: q("nav[aria-label='Breadcrumb']")?.innerText.replace(/\\s+/g, " ").trim(),
      ariaCurrent: q("[aria-current='page']")?.textContent?.trim(),
      schemaType: (() => { try { return qa("script[type='application/ld+json']").map((n) => JSON.parse(n.textContent)["@type"]); } catch (e) { return "parse-error"; } })(),
      heroImageWidth: Math.round(q("img[alt*='Sound deadening mats']")?.getBoundingClientRect().width ?? 0),
      tel: qa("a[href^='tel:']").length,
      wa: qa("a[href*='wa.me']").length,
      phones: qa("a[href^='tel:']").map((a) => a.getAttribute("href")).filter((v, i, arr) => arr.indexOf(v) === i),
      serviceLinks: qa("a[href^='/services/']").map((a) => a.getAttribute("href")).filter((v, i, arr) => arr.indexOf(v) === i),
      h2s,
    };
  })()`);

  for (const id of sections) {
    await evaluate(`document.getElementById(${JSON.stringify(id)})?.scrollIntoView({block:'start'})`);
    await sleep(id === "top" ? 1800 : 4200);
    await shot(id);
  }

  report.visual = await evaluate(`(() => {
    return {
      fitTiles: Array.from(document.querySelectorAll("#fit article")).map((el) => ({
        opacity: getComputedStyle(el).opacity,
        animation: getComputedStyle(el).animationName,
      })),
      zoneCount: document.querySelectorAll("#zones article").length,
      zoneOpacity: (() => { const p = document.querySelector("#zones article"); return p ? getComputedStyle(p).opacity : null; })(),
      careRows: document.querySelectorAll("#care article").length,
      standardsCells: document.querySelectorAll("#standards article").length,
      benefitCards: document.querySelectorAll("#benefits article").length,
      compareCards: document.querySelectorAll("#compare article").length,
    };
  })()`);

  report.accordion = await evaluate(`(async () => {
    const t4 = document.getElementById("sound-faq-trigger-3");
    t4?.click();
    await new Promise((r) => setTimeout(r, 900));
    return {
      fourthExpanded: t4?.getAttribute("aria-expanded"),
      firstExpanded: document.getElementById("sound-faq-trigger-0")?.getAttribute("aria-expanded"),
      fourthPanelHeight: Math.round(document.getElementById("sound-faq-panel-3")?.getBoundingClientRect().height ?? 0),
    };
  })()`);

  /* ── home page wiring ────────────────────────────────────── */
  await send(ws, "Page.navigate", { url: BASE + "/" });
  await sleep(5000);
  report.home = await evaluate(`(() => {
    const links = Array.from(document.querySelectorAll("a[href^='/services/']")).map((a) => a.getAttribute("href"));
    const card = document.querySelector("a[href='/services/sound-proofing']");
    return {
      serviceLinks: links.filter((v, i, arr) => arr.indexOf(v) === i),
      cardFound: !!card,
      cardText: card?.innerText.replace(/\\s+/g, " ").trim().slice(0, 80),
    };
  })()`);

  report.cardClick = await evaluate(`(async () => {
    const card = document.querySelector("a[href='/services/sound-proofing']");
    if (!card) return "missing";
    card.scrollIntoView({ block: "center" });
    await new Promise((r) => setTimeout(r, 400));
    card.click();
    await new Promise((r) => setTimeout(r, 3000));
    return location.pathname;
  })()`);
  await sleep(2500);
  report.afterClick = await evaluate(`location.pathname + " | " + document.querySelector("h1")?.innerText.replace(/\\s+/g, " ").trim()`);

  /* ── mobile ──────────────────────────────────────────────── */
  await send(ws, "Emulation.setDeviceMetricsOverride", {
    width: 390, height: 844, deviceScaleFactor: 2, mobile: true,
  });
  await send(ws, "Page.navigate", { url: BASE + ROUTE });
  await sleep(6000);

  report.mobile = await evaluate(`(() => {
    const q = (s) => document.querySelector(s);
    return {
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      h1: q("h1")?.innerText.replace(/\\s+/g, " ").trim(),
      heroImageWidth: Math.round(q("img[alt*='Sound deadening mats']")?.getBoundingClientRect().width ?? 0),
      serviceField: q("#enquiry select")?.value,
      wideElements: Array.from(document.querySelectorAll("main *")).filter((el) => !el.closest("[aria-hidden='true']") && el.getBoundingClientRect().right > window.innerWidth + 1 && el.getBoundingClientRect().width > 0).slice(0, 4).map((el) => el.tagName + " " + (el.className || "").toString().slice(0, 70)),
    };
  })()`);

  for (const id of ["top", "noise", "zones", "compare"]) {
    await evaluate(`document.getElementById(${JSON.stringify(id)})?.scrollIntoView({block:'start'})`);
    await sleep(4200);
    const { data } = await send(ws, "Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(OUT, `preview-sound-m-${id}.png`), Buffer.from(data, "base64"));
  }

  report.consoleErrors = consoleErrors;
  fs.writeFileSync(path.join(OUT, "sound-report.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2).slice(0, 6000));

  ws.close();
} finally {
  chrome.kill();
  await sleep(1200);
  try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch {}
}
