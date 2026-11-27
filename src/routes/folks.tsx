import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import heroImg from "@/assets/folks_photo.jpg.asset.json";
import { meta } from "@/lib/site";

export const Route = createFileRoute("/folks")({
  head: () => ({ meta: meta("Folks — Kid Buttons", "DJs, radios and selectors Kid Buttons follows and respects.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="Folks" hero={<div className="h-56 w-full bg-cover bg-center md:h-72" style={{ backgroundImage: `url(${heroImg.url})` }} role="img" aria-label="Kid Buttons" />}>
      <div />
    </SiteLayout>
  );
}
