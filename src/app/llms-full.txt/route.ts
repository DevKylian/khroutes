import { llmsFullTxt } from "@/lib/llms";

// Built with the pages, so it lists the same published pages. noindex: it repeats the pages as plain text.
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsFullTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" } });
}
