import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, MainPhoto } from "@/components/SiteLayout";
import heroImg from "@/assets/clients_photo_trimmed.jpg.asset.json";
import { meta, clients } from "@/lib/site";

export const Route = createFileRoute("/clients")({
  head: () => ({ meta: meta("Clients — Kid Buttons", "Clubs, radio stations, festivals and collectives Kid Buttons has played for.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="Clients" hero={<MainPhoto src={heroImg.url} alt="Kid Buttons — Uszy Duszy" />}>
      <ul className="mx-auto max-w-2xl space-y-3 text-center text-sm leading-relaxed">
        {clients.map((c) => <li key={c}>{c}</li>)}
      </ul>
    </SiteLayout>
  );
}
