import type { MetadataRoute } from "next";
import { SITE } from "@/lib/links";

/**
 * Everything is open except /go/ (the 302 redirects to partners). AI crawlers are named so the
 * intent is explicit: a bot that matches its own group ignores "*", so each group repeats the rules.
 * On Cloudflare, also check Security → Bots: "Block AI bots" or the managed robots.txt can override this file.
 */
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/go/" },
      { userAgent: AI_BOTS, allow: "/", disallow: "/go/" },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
