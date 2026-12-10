import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Open Graph card: paper background, the light lockup top left (PNG: Satori cannot read the
 * inline SVG mask), the title in Young Serif, the codes, and a laterite rule along the bottom.
 * Satori reads ttf/otf/woff only: Young Serif ships a .woff, Kantumruy Pro only .woff2,
 * so the card is set in Young Serif alone. Generated at build time.
 */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export async function ogCard({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  const [serif, logo] = await Promise.all([
    readFile(join(process.cwd(), "node_modules/@fontsource/young-serif/files/young-serif-latin-400-normal.woff")),
    readFile(join(process.cwd(), "public/logo/khroutes-logo.png"), "base64"),
  ]);
  const parts = title.split(" to ");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#F5EEE1", color: "#1E1510", fontFamily: "Young Serif", padding: "64px 72px 0" }}>
        {/* the PNG carries padding around the lockup (ink box 169,66 → 1114,274 of 1280×340): crop it so the
            mark lines up with the text column */}
        <div style={{ display: "flex", position: "relative", width: 254, height: 56, overflow: "hidden" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${logo}`} width={344} height={91} alt="" style={{ position: "absolute", left: -45, top: -18 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" }}>
          <div style={{ fontSize: 34, letterSpacing: 6, color: "#A3402A", marginBottom: 18 }}>{kicker}</div>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: title.length > 36 ? 70 : 84, lineHeight: 1.08 }}>
            {parts.map((p, i) => (
              <span key={i} style={{ display: "flex", marginRight: 22 }}>
                {i > 0 && <span style={{ color: "#A3402A", marginRight: 22 }}>to</span>}
                {p}
              </span>
            ))}
          </div>
          {sub && <div style={{ fontSize: 34, marginTop: 26, color: "#5A4A3E" }}>{sub}</div>}
        </div>
        <div style={{ display: "flex", height: 14, background: "#A3402A", margin: "0 -72px" }} />
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Young Serif", data: serif, style: "normal", weight: 400 }] },
  );
}
