import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import heroImg from "@/assets/clients_photo.jpg.asset.json";
import { meta, clients } from "@/lib/site";

export const Route = createFileRoute("/clients")({
  head: () => ({ meta: meta("Clients — Kid Buttons", "Clubs, radio stations, festivals and collectives Kid Buttons has played for.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="Clients" hero={<div className="h-56 w-full bg-cover bg-center md:h-72" style={{ backgroundImage: `url(${heroImg.url})` }} role="img" aria-label="Kid Buttons" />}>
      <ul className="mx-auto max-w-2xl space-y-3 text-center text-sm leading-relaxed">
        {clients.map((c) => <li key={c}>{c}</li>)}
      </ul>
    </SiteLayout>
  );
}
