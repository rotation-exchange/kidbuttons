import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { meta, clients } from "@/lib/site";

export const Route = createFileRoute("/clients")({
  head: () => ({ meta: meta("Clients — Kid Buttons", "Clubs, radio stations, festivals and collectives Kid Buttons has played for.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="Clients">
      <ul className="grid gap-px bg-border sm:grid-cols-2 md:grid-cols-3">
        {clients.map((c) => (
          <li key={c} className="bg-background p-8 font-display text-xl">{c}</li>
        ))}
      </ul>
    </SiteLayout>
  );
}
