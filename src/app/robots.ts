import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/**
 * AI search and assistant crawlers, named so the welcome is explicit: when someone asks
 * ChatGPT, Claude, Perplexity or Google's AI for an electrician in Riyadh, they can cite this site.
 */
const AI_CRAWLERS = [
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
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
