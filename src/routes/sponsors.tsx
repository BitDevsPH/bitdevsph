import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/sponsors")({
  head: () => ({
    meta: [
      { title: "Sponsors — BitDevsPH" },
      { name: "description", content: "Sponsors of BitDevsPH." },
    ],
  }),
  component: Sponsors,
});

function Sponsors() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Sponsors</h2>
      <p>
        BitDevsPH is supported by the community. Interested in sponsoring? Reach
        out to us on Twitter or Discord.
      </p>
    </div>
  );
}
