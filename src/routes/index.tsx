import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { events, SITE_DESCRIPTION } from "../lib/events";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BitDevsPH — Bitcoin Developers Port Harcourt" },
      {
        name: "description",
        content: SITE_DESCRIPTION,
      },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    if (document.querySelector('script[src="https://embed.lu.ma/calendar-embed.js"]')) return;
    const s = document.createElement("script");
    s.src = "https://embed.lu.ma/calendar-embed.js";
    s.async = true;
    document.body.appendChild(s);
  }, []);

  return (
    <div className="space-y-8">
      <p>
        BitDevsPH is a community in Port Harcourt, Nigeria, for those interested in discussing and
        participating in the research and development of Bitcoin and related protocols and software.
      </p>

      <section>
        <h2 className="text-xl sm:text-2xl font-bold mb-4">Upcoming and Recent Events</h2>
        <ul className="space-y-2 sm:space-y-1">
          {events.map((e) => (
            <li
              id={e.slug}
              key={e.slug}
              className="flex flex-col sm:flex-row sm:items-baseline gap-0 sm:gap-0 scroll-mt-24"
            >
              <span className="text-foreground/50 text-xs sm:text-sm shrink-0">{e.date}</span>
              <span className="text-accent mx-2 hidden sm:inline">»</span>
              <Link
                to="/events/$slug"
                params={{ slug: e.slug }}
                className="text-accent text-sm sm:text-base"
              >
                {e.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div
          className="luma-embed"
          data-luma-calendar-id="PLACEHOLDER_CALENDAR_ID"
          style={{ minHeight: 450 }}
        />
      </section>
    </div>
  );
}
