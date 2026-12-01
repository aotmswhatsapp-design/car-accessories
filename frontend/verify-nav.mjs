import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9353;
const PROFILE = path.resolve(".chrome-nav-verify");
const OUT = path.resolve(".");
const BASE = "http://localhost:3000";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/*
 * Next keeps the outgoing route in the document behind a display:none wrapper,
 * so every probe has to pick the copy that actually lays out.
 */
const HELPERS = `
  const q = (sel) => Array.from(document.querySelectorAll(sel)).find((n) => n.getClientRects().length > 0) ?? null;
  const qa = (sel) => Array.from(document.querySelectorAll(sel)).filter((n) => n.getClientRects().length > 0);
`;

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

  const raw = async (expression) => {
    const { result } = await send(ws, "Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    return result.value;
  };

  const evaluate = (body) => raw(`(() => { ${HELPERS} ${body} })()`);

  const shot = async (name) => {
    const { data } = await send(ws, "Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(OUT, `preview-nav-${name}.png`), Buffer.from(data, "base64"));
  };

  /* client navigations finish on their own schedule — poll instead of guessing */
  const until = async (expression, timeout = 15000) => {
    const started = Date.now();
    while (Date.now() - started < timeout) {
      if (await evaluate(`return (${expression});`)) return Math.round(Date.now() - started);
      await sleep(250);
    }
    return null;
  };

  const report = {};

  /* ── desktop: landing scroll-spy ───────────────────────────── */
  await send(ws, "Emulation.setDeviceMetricsOverride", {
    width: 1440, height: 900, deviceScaleFactor: 1, mobile: false,
  });
  await send(ws, "Page.navigate", { url: BASE + "/" });
  await sleep(6500);

  report.spy = {};
  for (const id of ["brands", "experience", "services", "why", "reach", "enquiry"]) {
    await evaluate(`(() => {
      const el = q("[id='${id}']");
      if (!el) return "missing";
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 10);
    })()`);
    await sleep(1100);
    report.spy[id] = await evaluate(`
      const nav = q("nav[aria-label='Primary']");
      const active = nav?.querySelector("a[aria-current='location']");
      const button = nav?.querySelector("button[aria-controls='services-menu']");
      return {
        scrollY: Math.round(window.scrollY),
        anchor: active?.textContent.trim() ?? null,
        servicesActive: button ? button.classList.contains("text-white") : null,
      };
    `);
    await shot(`spy-${id}`);
  }

  /* ── desktop: dropdown ────────────────────────────────────── */
  await evaluate(`window.scrollTo({ top: 0 }); document.body.style.overflow = "";`);
  await sleep(900);
  await evaluate(`q("button[aria-controls='services-menu']")?.click()`);
  await sleep(800);

  report.dropdown = await evaluate(`
    const menu = q("#services-menu");
    const trigger = q("button[aria-controls='services-menu']");
    const r = menu?.getBoundingClientRect();
    return {
      expanded: trigger?.getAttribute("aria-expanded"),
      opened: menu ? getComputedStyle(menu).opacity : null,
      links: Array.from(menu?.querySelectorAll("a") ?? []).map((a) => a.getAttribute("href")),
      boxes: r ? { left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top), bottom: Math.round(r.bottom), width: Math.round(r.width) } : null,
      viewport: { w: window.innerWidth, h: window.innerHeight },
      currentItem: menu?.querySelector("[aria-current='page']")?.innerText.trim() ?? null,
    };
  `);
  await shot("dropdown");

  await evaluate(`q("#services-menu a[href='/services/thar-mods']")?.click()`);
  const waitedForThar = await until(`location.pathname === "/services/thar-mods"`);
  await sleep(900);
  report.afterServiceClick = await evaluate(`
    const trigger = q("button[aria-controls='services-menu']");
    return {
      waitedMs: ${JSON.stringify(waitedForThar)},
      path: location.pathname,
      h1: q("h1")?.innerText.replace(/\\s+/g, " ").trim(),
      menuExpanded: trigger?.getAttribute("aria-expanded"),
      servicesActive: trigger?.classList.contains("text-white") ?? null,
      bodyOverflow: document.body.style.overflow,
    };
  `);

  /* on a service page: dropdown marks the current item, and another item navigates */
  await evaluate(`q("button[aria-controls='services-menu']")?.click()`);
  await sleep(800);
  report.servicePageMenu = await evaluate(`
    const menu = q("#services-menu");
    return {
      currentItem: menu?.querySelector("[aria-current='page']")?.innerText.replace(/\\s+/g, " ").trim() ?? null,
      open: menu ? getComputedStyle(menu).opacity : null,
    };
  `);
  await shot("service-dropdown");

  await evaluate(`q("#services-menu a[href='/services/sound-proofing']")?.click()`);
  const waitedForSound = await until(`location.pathname === "/services/sound-proofing"`);
  await sleep(900);
  report.secondServiceClick = { path: await evaluate(`location.pathname`), waitedMs: waitedForSound };

  /* section link from a service route must land on the home section */
  await evaluate(`q("nav[aria-label='Primary'] a[href='/#why']")?.click()`);
  const waitedForHome = await until(`location.pathname === "/" && !!q("[id='why']")`);
  await sleep(1500);
  report.crossRouteAnchor = await evaluate(`
    const el = q("[id='why']");
    return {
      waitedMs: ${JSON.stringify(waitedForHome)},
      path: location.pathname,
      hash: location.hash,
      sectionTop: el ? Math.round(el.getBoundingClientRect().top) : null,
      h1: q("h1")?.innerText.replace(/\\s+/g, " ").trim().slice(0, 32),
      activeAnchor: q("nav[aria-label='Primary'] a[aria-current='location']")?.textContent.trim() ?? null,
    };
  `);
  await shot("cross-route");

  /* same-page anchor still intercepts and offsets instead of reloading */
  await evaluate(`q("nav[aria-label='Primary'] a[href='/#reach']")?.click()`);
  await sleep(2200);
  report.samePageAnchor = await evaluate(`
    const el = q("[id='reach']");
    return {
      path: location.pathname,
      hash: location.hash,
      sectionTop: el ? Math.round(el.getBoundingClientRect().top) : null,
      activeAnchor: q("nav[aria-label='Primary'] a[aria-current='location']")?.textContent.trim() ?? null,
    };
  `);

  /* "View all services" from the home page */
  await evaluate(`window.scrollTo({ top: 0 });`);
  await sleep(900);
  await evaluate(`q("button[aria-controls='services-menu']")?.click()`);
  await sleep(700);
  await evaluate(`q("#services-menu a[href='/#services']")?.click()`);
  const waitedForServices = await until(`location.hash === "#services"`);
  await sleep(1600);
  report.viewAll = await evaluate(`
    const el = q("[id='services']");
    return {
      waitedMs: ${JSON.stringify(waitedForServices)},
      hash: location.hash,
      servicesTop: el ? Math.round(el.getBoundingClientRect().top) : null,
      menuExpanded: q("button[aria-controls='services-menu']")?.getAttribute("aria-expanded"),
    };
  `);
  await shot("view-all");

  /* ── mobile: accordion ────────────────────────────────────── */
  await send(ws, "Emulation.setDeviceMetricsOverride", {
    width: 390, height: 844, deviceScaleFactor: 2, mobile: true,
  });
  await send(ws, "Page.navigate", { url: BASE + "/" });
  await sleep(6000);

  await evaluate(`q("button[aria-controls='mobile-nav']")?.click()`);
  await sleep(900);
  await evaluate(`q("#mobile-nav button[aria-controls='mobile-services']")?.click()`);
  await sleep(1000);

  report.mobile = await evaluate(`
    const panel = q("#mobile-nav");
    const sub = q("#mobile-services");
    return {
      panelOpen: panel ? getComputedStyle(panel).opacity : null,
      bodyOverflow: document.body.style.overflow,
      subExpanded: q("#mobile-nav button[aria-controls='mobile-services']")?.getAttribute("aria-expanded"),
      subHeight: sub ? Math.round(sub.getBoundingClientRect().height) : null,
      links: Array.from(sub?.querySelectorAll("a") ?? []).map((a) => a.getAttribute("href")),
      scrollWidth: document.documentElement.scrollWidth,
    };
  `);
  await shot("m-menu");

  await evaluate(`q("#mobile-services a[href='/services/car-accessories']")?.click()`);
  const waitedForMobile = await until(`location.pathname === "/services/car-accessories"`);
  await sleep(900);
  report.mobileNav = await evaluate(`
    return {
      waitedMs: ${JSON.stringify(waitedForMobile)},
      path: location.pathname,
      h1: q("h1")?.innerText.replace(/\\s+/g, " ").trim(),
      bodyOverflow: document.body.style.overflow || "(empty)",
      panelOpacity: getComputedStyle(q("#mobile-nav")).opacity,
    };
  `);

  await evaluate(`q("button[aria-controls='mobile-nav']")?.click()`);
  await sleep(700);
  await evaluate(`q("#mobile-nav button[aria-controls='mobile-services']")?.click()`);
  await sleep(900);
  report.mobileServicePage = await evaluate(`
    const sub = q("#mobile-services");
    return {
      viewingBadge: !!q("#mobile-nav button[aria-controls='mobile-services']")?.innerText.toLowerCase().includes("viewing"),
      currentItem: sub?.querySelector("[aria-current='page']")?.innerText.replace(/\\s+/g, " ").trim() ?? null,
    };
  `);
  await shot("m-service-menu");

  /* landing scroll-spy must ignore the retired copy of a section */
  await evaluate(`q("#mobile-nav a[href='/#why']")?.click()`);
  const waitedForMobileHome = await until(`location.pathname === "/" && !!q("[id='why']")`);
  await sleep(1800);
  report.mobileCrossRoute = await evaluate(`
    return {
      waitedMs: ${JSON.stringify(waitedForMobileHome)},
      path: location.pathname,
      hash: location.hash,
      whyTop: Math.round(q("[id='why']")?.getBoundingClientRect().top ?? -1),
    };
  `);

  report.retainedTrees = await evaluate(`
    const navs = Array.from(document.querySelectorAll("nav[aria-label='Primary']"));
    return {
      navCount: navs.length,
      visible: qa("nav[aria-label='Primary']").length,
      whyCopies: document.querySelectorAll("[id='why']").length,
    };
  `);

  report.consoleErrors = consoleErrors;
  fs.writeFileSync(path.join(OUT, "nav-report.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));

  ws.close();
} finally {
  chrome.kill();
  await sleep(1200);
  try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch {}
}
