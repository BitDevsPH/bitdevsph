import { createFileRoute, Link } from "@tanstack/react-router";
import { events } from "../lib/events";

export const Route = createFileRoute("/events/$slug")({
  head: ({ params }) => {
    const event = events.find((e) => e.slug === params.slug);
    return {
      meta: [
        {
          title: event
            ? `${event.title}: ${event.topic} — BitDevsPH`
            : "Event Not Found — BitDevsPH",
        },
        {
          name: "description",
          content: event
            ? event.description.slice(0, 160)
            : "Event not found.",
        },
      ],
    };
  },
  component: EventDetail,
  notFoundComponent: () => (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2 text-sm">Event not found.</p>
      <Link to="/" className="mt-4 inline-block text-accent underline">
        ← Back to all events
      </Link>
    </div>
  ),
});

function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function EventDetail() {
  const { slug } = Route.useParams();
  const event = events.find((e) => e.slug === slug);

  if (!event) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl font-bold">404</h1>
        <p className="mt-2 text-sm">Event not found.</p>
        <Link to="/" className="mt-4 inline-block text-accent underline">
          ← Back to all events
        </Link>
      </div>
    );
  }

  return (
    <article className="space-y-8">
      {/* Back link */}
      <Link
        to="/"
        className="text-foreground/50 hover:text-accent text-sm no-underline hover:no-underline"
      >
        ← All Events
      </Link>

      {/* Title */}
      <header>
        <h1 className="text-2xl sm:text-3xl font-bold">{event.title}</h1>
        <p className="text-foreground/50 text-sm mt-1">
          {event.topic} · {formatDate(event.date)}
        </p>
      </header>

      {/* Location */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-2">Location</h2>
        <p>{event.location}</p>
      </section>

      {/* Announcements */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-2">Announcements</h2>
        <p>
          {event.sponsor ? (
            <>
              A special thank you to our sponsor{" "}
              <strong>{event.sponsor}</strong> for supporting this session.{" "}
            </>
          ) : null}
          {event.host ? (
            <>
              This session was hosted by{" "}
              {event.hostUrl ? (
                <a href={event.hostUrl} target="_blank" rel="noreferrer">
                  <strong>{event.host}</strong>
                </a>
              ) : (
                <strong>{event.host}</strong>
              )}
              .{" "}
            </>
          ) : null}
          {event.guest ? (
            <>
              Featuring guest{" "}
              {event.guestUrl ? (
                <a href={event.guestUrl} target="_blank" rel="noreferrer">
                  <strong>{event.guest}</strong>
                </a>
              ) : (
                <strong>{event.guest}</strong>
              )}
              .{" "}
            </>
          ) : null}
          {!event.sponsor && !event.host && !event.guest ? (
            <>
              Join us for another Bitcoin{" "}
              <Link to="/about" className="text-accent">
                Socratic Seminar
              </Link>
              !
            </>
          ) : null}
        </p>
        {event.attendance && (
          <p className="text-foreground/50 text-sm mt-1">
            Attendance: {event.attendance} participants
          </p>
        )}
      </section>

      {/* Reminders */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-2">Reminders</h2>
        <ul className="list-disc list-inside space-y-1">
          <li>We prefer no photos and no videos during the event</li>
          <li>
            <a
              href="https://www.chathamhouse.org/about-us/chatham-house-rule"
              target="_blank"
              rel="noreferrer"
            >
              Chatham House Rule
            </a>
          </li>
          <li>Leave the meeting space as clean as you found it</li>
          <li>
            Suggest topics for the next Socratic Seminar! Check{" "}
            <Link to="/about" className="text-accent">
              our About page
            </Link>{" "}
            for guidance
          </li>
        </ul>
      </section>

      {/* Discussion Topics */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-2">
          Discussion Topics
        </h2>
        <p className="mb-3">{event.description}</p>
        <ul className="list-disc list-inside space-y-1">
          {event.discussions.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>
      </section>

      {/* Back to events */}
      <div className="pt-4 border-t border-foreground/10">
        <Link
          to="/"
          className="text-foreground/50 hover:text-accent text-sm no-underline hover:no-underline"
        >
          ← Back to all events
        </Link>
      </div>
    </article>
  );
}
