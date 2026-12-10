import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Open Graph card: white background, the light lockup top left (PNG: Satori cannot read the
 * inline SVG mask), the title in Bricolage Grotesque, the codes, and a brand rule along the bottom.
 * Satori reads ttf/otf/woff only, so the fonts come from the static @fontsource package (.woff),
 * latin plus latin-ext for the Vietnamese names. Generated at build time.
 */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export async function ogCard({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  const font = (sub: string, w: number) => readFile(join(process.cwd(), `node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-${sub}-${w}-normal.woff`));
  const [b800, b800x, b500, b500x, logo] = await Promise.all([
    font("latin", 800),
    font("latin-ext", 800),
    font("latin", 500),
    font("latin-ext", 500),
    readFile(join(process.cwd(), "public/logo/khroutes-logo.png"), "base64"),
  ]);
  const parts = title.split(" to ");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#FFFFFF", color: "#0C1222", fontFamily: "Bricolage", padding: "64px 72px 0" }}>
        {/* the PNG carries padding around the lockup (ink box 169,66 → 1114,274 of 1280×340): crop it so the
            mark lines up with the text column */}
        <div style={{ display: "flex", position: "relative", width: 254, height: 56, overflow: "hidden" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${logo}`} width={344} height={91} alt="" style={{ position: "absolute", left: -45, top: -18 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" }}>
          <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: 5, color: "#C03D25", marginBottom: 18 }}>{kicker}</div>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: title.length > 36 ? 72 : 88, fontWeight: 800, letterSpacing: -3, lineHeight: 1.02 }}>
            {parts.map((p, i) => (
              <span key={i} style={{ display: "flex", marginRight: 22 }}>
                {i > 0 && <span style={{ color: "#C03D25", marginRight: 22 }}>to</span>}
                {p}
              </span>
            ))}
          </div>
          {sub && <div style={{ fontSize: 34, fontWeight: 500, marginTop: 26, color: "#5F687C" }}>{sub}</div>}
        </div>
        <div style={{ display: "flex", height: 14, background: "#C03D25", margin: "0 -72px" }} />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Bricolage", data: b800, style: "normal", weight: 800 },
        { name: "Bricolage", data: b800x, style: "normal", weight: 800 },
        { name: "Bricolage", data: b500, style: "normal", weight: 500 },
        { name: "Bricolage", data: b500x, style: "normal", weight: 500 },
      ],
    },
  );
}
