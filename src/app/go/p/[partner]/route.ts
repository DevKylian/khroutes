import { partnerTarget } from "@/data/partners";

/**
 * Redirect for the secondary partners (Trip.com, GetYourGuide, Holafly, SafetyWing, Revolut).
 *   /go/p/<partner>?q=<city or IATA-IATA>
 * Same headers as /go: 302, no-store, noindex.
 */
export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ partner: string }> }) {
  const { partner } = await params;
  const q = new URL(req.url).searchParams.get("q");
  const target = partnerTarget(partner, q);
  if (!target) return new Response("Not found", { status: 404, headers: { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" } });
  return new Response(null, {
    status: 302,
    headers: {
      Location: target,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "no-referrer-when-downgrade",
    },
  });
}
