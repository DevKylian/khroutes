import { getCloudflareContext } from "@opennextjs/cloudflare";
import { placeById, tgSlug } from "@/data/places";
import { legBetween } from "@/lib/graph";

/**
 * Internal affiliate redirect. Every 12Go link on the site points here, never at 12Go directly:
 *   /go/<fromId>/<toId>?d=YYYY-MM-DD&s=<page sub-id>
 * → https://12go.asia/en/travel/<from>/<to>?date=<d>&z=<partner>&sub_id=khroutes-<page>
 * `date` is only sent when the traveller picked one. The sub_id says which site (the partner id is
 * shared with thailandvoyager.com and phroutes.com) and which page and button converted.
 */
/** 12Go partner id ("z"): fallback when wrangler.jsonc vars are not available (next start, tests). */
const PARTNER_ID = "17003608";
export const dynamic = "force-dynamic";

/** 12Go's sub_id: at most 60 characters of [a-z0-9-_.] */
const subId = (s: string | null) => `khroutes-${(s ?? "").toLowerCase().replace(/[^a-z0-9\-_.]/g, "") || "direct"}`.slice(0, 60);

/** A real calendar day, YYYY-MM-DD (2027-02-30 is refused) */
const isDate = (d: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
  const t = new Date(`${d}T00:00:00Z`);
  return !Number.isNaN(t.getTime()) && t.toISOString().slice(0, 10) === d;
};

export async function GET(req: Request, { params }: { params: Promise<{ from: string; to: string }> }) {
  const { from, to } = await params;
  const a = placeById.get(from);
  const b = placeById.get(to);
  const url = new URL(req.url);

  let env: Partial<CloudflareEnv> = {};
  try {
    env = (await getCloudflareContext({ async: true })).env;
  } catch {
    /* next start / next dev without bindings */
  }
  const base = env.TWELVEGO_BASE || process.env.TWELVEGO_BASE || "https://12go.asia";
  const partner = env.TWELVEGO_PARTNER_ID || process.env.TWELVEGO_PARTNER_ID || PARTNER_ID;

  // flights are listed between cities on 12Go: the leg can override the places' own slugs
  const pair = a && b ? (legBetween(a.id, b.id)?.tg ?? [tgSlug(a), tgSlug(b)]) : null;
  const target = new URL(pair ? `/en/travel/${pair[0]}/${pair[1]}` : "/en", base);
  const d = url.searchParams.get("d");
  if (d && isDate(d)) target.searchParams.set("date", d);
  target.searchParams.set("z", partner);
  target.searchParams.set("sub_id", subId(url.searchParams.get("s")));

  return new Response(null, {
    status: 302,
    headers: {
      Location: target.toString(),
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "no-referrer-when-downgrade",
    },
  });
}
