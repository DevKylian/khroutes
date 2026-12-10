// Captures for docs/screens (needs `npm run build && npm start` on PORT, default 3000).
//   node scripts/screens.cjs
const { chromium } = require("playwright");
const base = `http://localhost:${process.env.PORT || 3000}`;
const out = require("path").join(__dirname, "..", "docs", "screens");

const shots = [
  { name: "desktop-home", path: "/", w: 1440, full: true },
  { name: "desktop-menu", path: "/", w: 1440, menu: "Places" },
  { name: "desktop-route", path: "/routes/phnom-penh-to-siem-reap", w: 1440, full: true },
  { name: "desktop-multileg", path: "/routes/phnom-penh-to-koh-rong", w: 1440, full: true },
  { name: "desktop-border", path: "/routes/phnom-penh-to-ho-chi-minh-city", w: 1440, full: true },
  { name: "desktop-destination", path: "/destinations/kampot", w: 1440, full: true },
  { name: "desktop-routes", path: "/routes", w: 1440, full: true },
  { name: "mobile-home", path: "/", w: 390, full: true },
  { name: "mobile-menu", path: "/", w: 390, burger: true },
  { name: "mobile-route", path: "/routes/phnom-penh-to-siem-reap", w: 390, scroll: 900 },
];

(async () => {
  const b = await chromium.launch();
  for (const s of shots) {
    const mobile = s.w < 500;
    const p = await b.newPage({ viewport: { width: s.w, height: mobile ? 844 : 900 }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
    await p.goto(base + s.path, { waitUntil: "networkidle" });
    // load the lazy images before a full-page capture
    await p.evaluate(async () => {
      for (const i of document.images) {
        i.loading = "eager";
        i.decoding = "sync"; // full-page captures skip async-decoded images
        i.scrollIntoView({ block: "center" });
        await new Promise((r) => setTimeout(r, 80));
        if (!i.complete || !i.naturalWidth) await new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 3000); });
      }
      await Promise.all([...document.images].map((i) => i.decode().catch(() => null)));
      // scrollIntoView also slides the swipe rows: put them back at the start
  for (const e of document.querySelectorAll("*")) if (e.scrollLeft) e.scrollLeft = 0;
  window.scrollTo(0, 0);
    });
    await p.waitForLoadState("networkidle");
    if (s.menu) {
      await p.getByRole("button", { name: s.menu }).focus();
      await p.keyboard.press("ArrowDown");
      await p.waitForTimeout(200);
    }
    if (s.burger) {
      await p.getByRole("button", { name: "Open menu" }).click();
      await p.waitForTimeout(200);
    }
    if (s.scroll) {
      await p.evaluate((y) => window.scrollTo(0, y), s.scroll);
      await p.waitForTimeout(200);
    }
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    console.log(s.name, sw > s.w ? `OVERFLOW ${sw}` : "ok");
    await p.screenshot({ path: `${out}/${s.name}.png`, fullPage: !!s.full });
    await p.close();
  }
  await b.close();
})();
