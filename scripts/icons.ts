/**
 * Copies the khroutes logo files, unchanged, from docs/logo (the brand board) to where the site
 * serves them. The logo is never redrawn here: change the files in docs/logo, then
 *   npm run icons
 *
 *   docs/logo/khroutes-favicon.svg   → src/app/icon.svg        (favicon, Next file convention)
 *   docs/logo/apple-touch-icon.png   → src/app/apple-icon.png  (iOS home screen)
 *   docs/logo/khroutes-logo.png      → public/logo/            (Open Graph cards)
 *   docs/logo/khroutes-logo-dark.png → public/logo/
 *   docs/logo/khroutes-mark-512.png  → public/logo/
 *
 * The header and footer lockup is the inline SVG in src/components/Logo.tsx (same paths as
 * docs/logo/khroutes-logo.svg, with a useId mask id so two logos on a page do not clash).
 */
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const root = join(dirname(new URL(import.meta.url).pathname), "..");
const copies: [string, string][] = [
  ["khroutes-favicon.svg", "src/app/icon.svg"],
  ["apple-touch-icon.png", "src/app/apple-icon.png"],
  ["khroutes-logo.png", "public/logo/khroutes-logo.png"],
  ["khroutes-logo-dark.png", "public/logo/khroutes-logo-dark.png"],
  ["khroutes-mark-512.png", "public/logo/khroutes-mark-512.png"],
];

for (const [from, to] of copies) {
  mkdirSync(dirname(join(root, to)), { recursive: true });
  copyFileSync(join(root, "docs/logo", from), join(root, to));
  console.log(`docs/logo/${from} → ${to}`);
}
