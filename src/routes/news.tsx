import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, MixPlayer } from "@/components/SiteLayout";
import { meta, mixes, fmtDate } from "@/lib/site";

export const Route = createFileRoute("/news")({
  head: () => ({ meta: meta("News — Kid Buttons", "Latest mixes and updates from Kid Buttons (Uszy Duszy).") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="News">
      <div className="mx-auto max-w-3xl space-y-14">
        {mixes.slice(0, 5).map((m) => (
          <article key={m.key} className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{fmtDate(m.date)}</p>
            <h2 className="text-sm font-semibold">New mix: {m.title}</h2>
            <p className="text-xs text-muted-foreground">Recorded at {m.venue}. {m.tags.join(" · ")}.</p>
            <MixPlayer feed={m.key} />
          </article>
        ))}
      </div>
    </SiteLayout>
  );
}
