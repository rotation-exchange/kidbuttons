import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, SocialStickers } from "@/components/SiteLayout";
import { meta, LANDING_IMAGE } from "@/lib/site";

export const Route = createFileRoute("/home")({
  head: () => ({ meta: meta("Kid Buttons — DJ, musical researcher & traveller", "Kid Buttons (Uszy Duszy): DJ from Lublin mixing soul, jazz, funk, disco, reggae, dub, Latin, Afro and all-tropical sounds.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="Home" hero={<img src={LANDING_IMAGE} alt="Kid Buttons" className="block h-auto w-full" />}>
      <SocialStickers />
    </SiteLayout>
  );
}
