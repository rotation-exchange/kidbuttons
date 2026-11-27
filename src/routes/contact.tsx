import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import heroImg from "@/assets/contact_photo.jpg.asset.json";
import { meta, links } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: meta("Contact & bookings — Kid Buttons", "Book Kid Buttons (Uszy Duszy) for your club, festival or radio.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="Contact" hero={<div className="h-56 w-full bg-cover bg-center md:h-72" style={{ backgroundImage: `url(${heroImg.url})` }} role="img" aria-label="Kid Buttons" />}>
      <div className="space-y-6 text-base md:text-lg">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">Bookings</p>
        <a href={`mailto:${links.email}`} className="block hover:text-primary">{links.email}</a>
        <a href={`tel:${links.phone.replace(/ /g, "")}`} className="block hover:text-primary">{links.phone}</a>
        <div className="flex flex-wrap gap-4 pt-6 font-mono text-xs uppercase tracking-[0.2em]">
          <a className="btn-outline" href={links.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a className="btn-outline" href={links.facebook} target="_blank" rel="noreferrer">Facebook</a>
          <a className="btn-outline" href={links.mixcloud} target="_blank" rel="noreferrer">Mixcloud</a>
        </div>
      </div>
    </SiteLayout>
  );
}
