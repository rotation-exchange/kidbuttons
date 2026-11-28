import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, MainPhoto } from "@/components/SiteLayout";
import heroImg from "@/assets/folks_photo_trimmed.jpg.asset.json";
import { meta } from "@/lib/site";

export const Route = createFileRoute("/folks")({
  head: () => ({ meta: meta("Folks — Kid Buttons", "DJs, radios and selectors Kid Buttons follows and respects.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="Folks" hero={<MainPhoto src={heroImg.url} alt="Dancers at a Kid Buttons party" />}>
      <div />
    </SiteLayout>
  );
}
