import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { meta, mixes, fmtDate } from "@/lib/site";

export const Route = createFileRoute("/shows")({
  head: () => ({ meta: meta("Shows — Kid Buttons", "Recent and past DJ shows by Kid Buttons in Lublin and beyond.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="Shows">
      <ul className="divide-y divide-border">
        {mixes.filter((m) => m.venue !== "Archive" && m.venue !== "Studio mix").map((m) => (
          <li key={m.key} className="grid gap-2 py-5 md:grid-cols-[160px_1fr_1fr] md:items-center">
            <span className="font-mono text-sm text-primary">{fmtDate(m.date)}</span>
            <span className="font-display text-xl">{m.title}</span>
            <span className="text-muted-foreground md:text-right">{m.venue}</span>
          </li>
        ))}
      </ul>
    </SiteLayout>
  );
}
