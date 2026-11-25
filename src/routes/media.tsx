import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, MixPlayer } from "@/components/SiteLayout";
import { meta, mixes } from "@/lib/site";

export const Route = createFileRoute("/media")({
  head: () => ({ meta: meta("Media — Kid Buttons mixes", "Listen to Kid Buttons mixes: jazz, funk, soul, latin, afro and breaks.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="Media">
      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 md:grid-cols-3">
        {mixes.map((m) => (
          <div key={m.key} className="space-y-3">
            <img src={m.img} alt={m.title} className="aspect-square w-full object-cover" loading="lazy" />
            <h2 className="text-sm">{m.title}</h2>
            <MixPlayer feed={m.key} />
          </div>
        ))}
      </div>
    </SiteLayout>
  );
}
