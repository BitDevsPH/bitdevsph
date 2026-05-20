import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — BitDevsPH" },
      { name: "description", content: "About BitDevsPH and our Socratic Seminars in Port Harcourt, Nigeria." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <article className="space-y-6">
      <p>
        BitDevsPH is inspired by the original BitDevs NYC to help grow a community
        in Port Harcourt, Nigeria, for those interested in discussing and
        participating in the research and development of Bitcoin and related
        protocols and software. You can be well versed with or new to the topics,
        all are welcome. Be advised: discussion will occasionally be technical.
      </p>

      <h2 className="text-2xl font-bold pt-4">Socratic Seminars</h2>
      <p>
        Our monthly Socratic Seminar events are formatted to foster debate,
        information sharing and lively discussion. In the weeks preceding the
        event, discussion topics are collated by meetup members from a variety
        of sources: pull requests in popular git repositories (e.g. Bitcoin
        Core, lnd, c-lightning, Fedimint and Electrum), research papers,
        technical blog posts, IRC logs, network monitors and more. To complete
        the meeting, members present open source projects, companies, research
        and other relevant materials. A feedback and Q&amp;A section follow.
        After the event the group gathers at a nearby spot to socialize.
      </p>
      <p>
        An event page will be posted on this site prior to each meetup outlining
        discussion topics. The discussion portion of the event is NEVER recorded.
        It is recommended that you have a firm grasp of the basics of Bitcoin in
        order to extract the most value from our Socratic events.
      </p>
      <p>
        Please contact the organizers if you'd like to present at a future
        Socratic event or have a recommended topic for discussion.
      </p>
    </article>
  );
}
