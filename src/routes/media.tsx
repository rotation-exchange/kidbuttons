import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, MixPlayer, MainPhoto } from "@/components/SiteLayout";
import { meta, mixes } from "@/lib/site";
import mediaPhoto from "@/assets/media_photo_trimmed.jpg.asset.json";

export const Route = createFileRoute("/media")({
  head: () => ({ meta: meta("Media — Kid Buttons mixes", "Listen to Kid Buttons mixes: jazz, funk, soul, latin, afro and breaks.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="Media" hero={<MainPhoto src={mediaPhoto.url} alt="Kid Buttons with turntables and a djembe drum" />}>
      <div className="mx-auto max-w-3xl space-y-8">
        {mixes.map((m) => <MixPlayer key={m.key} feed={m.key} />)}
      </div>
    </SiteLayout>
  );
}
