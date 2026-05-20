import { createFileRoute } from "@tanstack/react-router";
import { events, SITE_TITLE, SITE_URL, SITE_DESCRIPTION } from "../../lib/events";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildRssXml(): string {
  const items = events
    .map((e) => {
      const pubDate = new Date(e.date + "T14:30:00+01:00").toUTCString();
      const link = `${SITE_URL}/events/${e.slug}`;
      return `    <item>
      <title>${escapeXml(e.title)}: ${escapeXml(e.topic)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="false">${escapeXml(e.slug)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(e.description)}</description>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_TITLE)}</title>
    <link>${SITE_URL}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/api/rss" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;
}

export const Route = createFileRoute("/api/rss")({
  server: {
    handlers: {
      GET: async () => {
        const xml = buildRssXml();
        return new Response(xml, {
          status: 200,
          headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
