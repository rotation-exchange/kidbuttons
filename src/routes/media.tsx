import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, MixPlayer } from "@/components/SiteLayout";
import { meta, mixes } from "@/lib/site";
import mediaPhoto from "@/assets/media_photo2.jpg.asset.json";

export const Route = createFileRoute("/media")({
  head: () => ({ meta: meta("Media — Kid Buttons mixes", "Listen to Kid Buttons mixes: jazz, funk, soul, latin, afro and breaks.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="Media" hero={<div className="h-56 w-full bg-cover bg-center md:h-72" style={{ backgroundImage: `url(${mediaPhoto.url})` }} role="img" aria-label="Kid Buttons" />}>
      <div className="mx-auto max-w-3xl space-y-8">
        {mixes.map((m) => <MixPlayer key={m.key} feed={m.key} />)}
      </div>
    </SiteLayout>
  );
}
