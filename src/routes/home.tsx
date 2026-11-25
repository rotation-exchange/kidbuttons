import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, MixPlayer } from "@/components/SiteLayout";
import { meta, mixes, links, PROFILE_IMAGE } from "@/lib/site";

export const Route = createFileRoute("/home")({
  head: () => ({ meta: meta("Kid Buttons — DJ, musical researcher & traveller", "Kid Buttons (Uszy Duszy): crazy eclectic DJ from Lublin mixing soul, jazz, funk, dub and broken beat.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="Home">
      <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
        <img src={PROFILE_IMAGE} alt="Kid Buttons" className="w-full object-cover grayscale" />
        <div className="space-y-6">
          <p className="text-base font-semibold leading-snug">Organic soul, jazz, funk and folk meeting dub, broken beat and disco. Crazy eclectic since the 90s.</p>
          <p className="text-muted-foreground">Latest mix: <span className="text-foreground">{mixes[0]!.title}</span></p>
          <MixPlayer feed={mixes[0]!.key} />
          <div className="flex flex-wrap gap-4 font-mono text-xs uppercase tracking-[0.2em]">
            <a className="btn-outline" href={links.mixcloud} target="_blank" rel="noreferrer">Mixcloud</a>
            <a className="btn-outline" href={links.mixcloudLive} target="_blank" rel="noreferrer">Live sets</a>
            <a className="btn-outline" href={links.soundcloud} target="_blank" rel="noreferrer">Soundcloud</a>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
