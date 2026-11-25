import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { meta, mixes, fmtDate } from "@/lib/site";

export const Route = createFileRoute("/news")({
  head: () => ({ meta: meta("News — Kid Buttons", "Latest mixes and updates from Kid Buttons (Uszy Duszy).") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="News">
      <div className="space-y-12">
        {mixes.slice(0, 5).map((m) => (
          <article key={m.key} className="grid gap-6 border-b border-border pb-12 md:grid-cols-[200px_1fr]">
            <img src={m.img} alt={m.title} className="aspect-square w-full object-cover" loading="lazy" />
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{fmtDate(m.date)}</p>
              <h2 className="text-base font-semibold">New mix: {m.title}</h2>
              <p className="text-muted-foreground">Recorded at {m.venue}. {m.tags.join(" · ")}.</p>
              <a className="nav-link font-mono text-xs uppercase tracking-[0.2em]" href={`https://www.mixcloud.com${m.key}`} target="_blank" rel="noreferrer">Listen →</a>
            </div>
          </article>
        ))}
      </div>
    </SiteLayout>
  );
}
