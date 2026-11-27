import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, MixPlayer } from "@/components/SiteLayout";
import heroImg from "@/assets/news_photo.jpg.asset.json";
import { meta, mixes } from "@/lib/site";

export const Route = createFileRoute("/news")({
  head: () => ({ meta: meta("News — Kid Buttons", "Latest mixes and updates from Kid Buttons (Uszy Duszy).") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="News" hero={<div className="h-56 w-full bg-cover bg-center md:h-72" style={{ backgroundImage: `url(${heroImg.url})` }} role="img" aria-label="Kid Buttons" />}>
      <div className="mx-auto max-w-3xl space-y-8">
        {mixes.slice(0, 5).map((m) => <MixPlayer key={m.key} feed={m.key} />)}
      </div>
    </SiteLayout>
  );
}
