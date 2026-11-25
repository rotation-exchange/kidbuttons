import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { meta, folks } from "@/lib/site";

export const Route = createFileRoute("/folks")({
  head: () => ({ meta: meta("Folks — Kid Buttons", "DJs, radios and selectors Kid Buttons follows and respects.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="Folks">
      <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {folks.map((f) => (
          <li key={f.url}><a href={f.url} target="_blank" rel="noreferrer" className="block border border-border p-6 font-display text-xl transition-colors hover:border-primary hover:text-primary">{f.name}</a></li>
        ))}
      </ul>
    </SiteLayout>
  );
}
