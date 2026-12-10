// khroutes final logo: Angkor (three lotus-bud towers). Writes SVG + PNG files and the reference board.
// usage: FONTS_DIR=<node_modules with @fontsource/young-serif, @fontsource-variable/kantumruy-pro> node logo.js <outdir>
// needs: playwright, opentype.js@1
const { chromium } = require('playwright');
const ot = require('opentype.js');
const path = require('path');
const fs = require('fs');

const C = { laterite: '#A3402A', sand: '#D9B47C', saffron: '#E9891F', indigo: '#1D2B57', ink: '#1E1510', paper: '#F5EEE1', card: '#FFFBF4' };
const FD = process.env.FONTS_DIR || '/tmp/claude-0/s/783734476955/scratchpad/kl/fonts/node_modules';
const SERIF = ot.loadSync(path.join(FD, '@fontsource/young-serif/files/young-serif-latin-400-normal.woff'));
const fx = (n) => +n.toFixed(2);

// Lotus-bud tower: straight lower walls, then a bud curve to the tip.
const bud = (cx, base, top, w) => {
  const h = base - top;
  return `M${fx(cx - w)} ${base} V${fx(base - h * 0.3)} C${fx(cx - w)} ${fx(top + h * 0.28)} ${fx(cx - w * 0.3)} ${fx(top + h * 0.06)} ${cx} ${top} C${fx(cx + w * 0.3)} ${fx(top + h * 0.06)} ${fx(cx + w)} ${fx(top + h * 0.28)} ${fx(cx + w)} ${fx(base - h * 0.3)} V${base} Z`;
};
// Horizontal cuts that read as the tiers of each tower.
const cuts = (cx, base, top, w, n, sw) => {
  let d = '';
  for (let i = 1; i <= n; i++) d += `M${fx(cx - w - 1)} ${fx(base - ((base - top) * 0.78 * i) / (n + 1))} H${fx(cx + w + 1)} `;
  return `<path d="${d}" stroke="#000" stroke-width="${sw}"/>`;
};
// Shape as a mask: white = filled, black = cut out. Small = the 16–32 px version (fewer, wider cuts).
const shape = (small) => `
  <path d="${bud(32, 46, 6, 8.5)}" fill="#fff"/>${cuts(32, 46, 6, 8.5, small ? 3 : 4, small ? 2.2 : 1.4)}
  <path d="${bud(15, 46, 20, 6)}" fill="#fff"/>${cuts(15, 46, 20, 6, small ? 2 : 3, small ? 2.2 : 1.4)}
  <path d="${bud(49, 46, 20, 6)}" fill="#fff"/>${cuts(49, 46, 20, 6, small ? 2 : 3, small ? 2.2 : 1.4)}
  <path d="M6 ${small ? 48 : 47.5} H58 V52 H6 Z M2 ${small ? 54.5 : 53.5} H62 V58 H2 Z" fill="#fff"/>`;

let uid = 0;
const markBody = (color, small = false) => {
  const id = `kh-angkor-${small ? 's' : 'm'}-${uid++}`;
  return `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64"><rect width="64" height="64" fill="#000"/>${shape(small)}</mask><rect width="64" height="64" fill="${color}" mask="url(#${id})"/>`;
};
const svg = (vb, body, w, h) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"${w ? ` width="${w}" height="${h}"` : ''}>${body}</svg>`;
const mark = (color, size, small) => svg('0 0 64 64', markBody(color, small), size, size);
const appIcon = (size) => svg('0 0 64 64', `<rect width="64" height="64" rx="14" fill="${C.laterite}"/><g transform="translate(9 8) scale(.72)">${markBody(C.paper, true)}</g>`, size, size);

// Wordmark: Young Serif, outlined. "kh" in the accent colour.
function wordmark(text, accent) {
  const pa = SERIF.getPath('kh', 0, 0, 100), adv = SERIF.getAdvanceWidth('kh', 100);
  const pb = SERIF.getPath('routes', adv, 0, 100), bb = SERIF.getPath('khroutes', 0, 0, 100).getBoundingBox();
  return { w: bb.x2 - bb.x1, h: bb.y2 - bb.y1, body: `<g transform="translate(${fx(-bb.x1)} ${fx(-bb.y1)})"><path d="${pa.toPathData(2)}" fill="${accent}"/><path d="${pb.toPathData(2)}" fill="${text}"/></g>` };
}
// Lockup: mark height h, wordmark height 46% of h, gap 22% of h.
const lockup = (dark, h, px = true) => {
  const wm = wordmark(dark ? C.paper : C.ink, dark ? C.sand : C.laterite);
  const sc = (h * 0.46) / wm.h, gap = h * 0.22, W = h + gap + wm.w * sc;
  return svg(`0 0 ${fx(W)} ${h}`, `<g transform="scale(${fx(h / 64)})">${markBody(dark ? C.sand : C.laterite)}</g><g transform="translate(${fx(h + gap)} ${fx((h - wm.h * sc) / 2 + h * 0.03)}) scale(${fx(sc)})">${wm.body}</g>`, px ? fx(W) : 0, px ? h : 0);
};

const files = {
  'khroutes-mark.svg': mark(C.laterite),
  'khroutes-mark-dark.svg': mark(C.sand),
  'khroutes-mark-white.svg': mark('#FFFFFF'),
  'khroutes-mark-ink.svg': mark(C.ink),
  'khroutes-favicon.svg': mark(C.laterite, 0, true),
  'khroutes-app-icon.svg': appIcon(),
  'khroutes-logo.svg': lockup(false, 64, false),
  'khroutes-logo-dark.svg': lockup(true, 64, false),
};

const FONT = (p) => 'file://' + path.join(FD, p);
const css = `
@font-face { font-family: YS; src: url(${FONT('@fontsource/young-serif/files/young-serif-latin-400-normal.woff2')}); }
@font-face { font-family: KP; src: url(${FONT('@fontsource-variable/kantumruy-pro/files/kantumruy-pro-latin-wght-normal.woff2')}); font-weight: 100 700; }
* { box-sizing: border-box; margin: 0; }
body { width: 1800px; background: ${C.paper}; color: ${C.ink}; font-family: KP; padding: 70px; }
.lab { font: 600 13px/1.4 KP; letter-spacing: .14em; text-transform: uppercase; }
.top { display: flex; justify-content: space-between; align-items: end; padding-bottom: 22px; margin-bottom: 36px; border-bottom: 2px solid ${C.ink}; }
.top h1 { font: 400 60px/1 YS; letter-spacing: -.02em; }
.top h1 span { color: ${C.laterite}; }
.hero { display: grid; grid-template-columns: 1.25fr 1fr; gap: 20px; }
.p { display: grid; place-items: center; position: relative; overflow: hidden; }
.p > .lab { position: absolute; left: 22px; top: 18px; opacity: .55; }
.row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 20px; }
.w { background: ${C.card}; border: 1px solid #0001; }
.sizes { display: flex; gap: 34px; align-items: end; }
.sizes figure { display: grid; gap: 10px; justify-items: center; }
.sizes figcaption { font: 500 12px KP; opacity: .55; }
.sw { display: flex; gap: 12px; }
.sw div { width: 132px; }
.sw i { display: block; height: 56px; border: 1px solid #0002; }
.sw span { display: block; font: 500 12.5px/1.4 KP; margin-top: 8px; }
.note p { font-size: 15.5px; line-height: 1.55; color: #5b4a40; margin-top: 8px; }
.note b { color: ${C.ink}; }
`;
const board = `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="top"><h1>khroutes, <span>Angkor</span></h1><span class="lab">Final logo · mark, lockups, favicon, palette</span></div>
<div class="hero">
  <div class="p w" style="height:520px"><span class="lab">Primary · light</span>${lockup(false, 150)}</div>
  <div style="display:grid;gap:20px">
    <div class="p" style="background:${C.indigo};height:250px"><span class="lab" style="color:${C.paper}">Dark · Tonle indigo</span>${lockup(true, 84)}</div>
    <div class="p" style="background:${C.laterite};height:250px"><span class="lab" style="color:${C.paper}">One colour · on laterite</span>
      ${lockup(true, 84).replaceAll(C.sand, C.paper)}</div>
  </div>
</div>
<div class="row">
  <div class="p w" style="height:300px"><span class="lab">Mark</span>${mark(C.laterite, 200)}</div>
  <div class="p w" style="height:300px"><span class="lab">16–32 px use the favicon cut</span>
    <div class="sizes">${[16, 24, 32, 48].map((s) => `<figure>${mark(C.laterite, s, s <= 32)}<figcaption>${s}px</figcaption></figure>`).join('')}
    <figure>${appIcon(120)}<figcaption>app icon · 180</figcaption></figure></div></div>
  <div class="p w" style="height:300px"><span class="lab">Ink and white</span>
    <div style="display:flex;gap:36px;align-items:center">${mark(C.ink, 130)}<div style="background:${C.ink};padding:16px">${mark('#FFFFFF', 110)}</div></div></div>
</div>
<div class="row" style="grid-template-columns:1.35fr 1fr">
  <div class="w" style="padding:26px 28px"><span class="lab" style="opacity:.55">Palette</span>
    <div class="sw" style="margin-top:16px">${[['Laterite · brand', C.laterite], ['Sandstone', C.sand], ['Saffron · 12Go only', C.saffron], ['Tonle indigo', C.indigo], ['Ink', C.ink], ['Rice paper', C.paper], ['Card', C.card]]
      .map(([n, c]) => `<div><i style="background:${c}"></i><span>${n}<br>${c}</span></div>`).join('')}</div></div>
  <div class="w note" style="padding:26px 28px"><span class="lab" style="opacity:.55">Rules</span>
    <p><b>Wordmark:</b> Young Serif, lowercase, already outlined in the SVG files. “kh” in laterite (sandstone on dark).</p>
    <p><b>Gap</b> mark → wordmark = 22% of the mark height; wordmark = 46% of it. <b>Clear space</b> = one tower base on every side.</p>
    <p><b>16–32 px:</b> favicon cut (fewer, wider tiers). Cut-outs are real holes: the mark works on any background.</p>
  </div>
</div></body></html>`;

(async () => {
  const out = process.argv[2];
  fs.mkdirSync(out, { recursive: true });
  for (const [n, s] of Object.entries(files)) fs.writeFileSync(path.join(out, n), s + '\n');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1800, height: 1000 }, deviceScaleFactor: 2 });
  const file = path.join(out, '.board.html');
  fs.writeFileSync(file, board);
  await p.goto('file://' + file);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(out, 'khroutes-logo-final.png'), fullPage: true });
  fs.unlinkSync(file);
  const shot = async (html, w, h, name) => {
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(`<style>body{margin:0;display:grid;place-items:center;height:${h}px;background:transparent}</style>${html}`);
    await p.screenshot({ path: path.join(out, name), omitBackground: true });
  };
  await shot(lockup(false, 128), 640, 170, 'khroutes-logo.png');
  await shot(lockup(true, 128), 640, 170, 'khroutes-logo-dark.png');
  await shot(mark(C.laterite, 512), 512, 512, 'khroutes-mark-512.png');
  await p.setViewportSize({ width: 180, height: 180 });
  await p.setContent(`<style>body{margin:0}</style>${svg('0 0 64 64', `<rect width="64" height="64" fill="${C.laterite}"/><g transform="translate(9 8) scale(.72)">${markBody(C.paper, true)}</g>`, 180, 180)}`);
  await p.screenshot({ path: path.join(out, 'apple-touch-icon.png') });
  await b.close();
})();
