import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, MixPlayer, MainPhoto } from "@/components/SiteLayout";
import heroImg from "@/assets/news_photo_shoulder_retouched.png.asset.json";
import { meta, mixes } from "@/lib/site";

export const Route = createFileRoute("/news")({
  head: () => ({ meta: meta("News — Kid Buttons", "Latest mixes and updates from Kid Buttons (Uszy Duszy).") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="News" hero={<MainPhoto src={heroImg.url} alt="Kid Buttons at the turntables" />}>
      <div className="mx-auto max-w-3xl space-y-8">
        {mixes.slice(0, 10).map((m) => <MixPlayer key={m.key} feed={m.key} />)}
      </div>
    </SiteLayout>
  );
}
