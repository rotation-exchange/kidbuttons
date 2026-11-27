import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import heroImg from "@/assets/media_photo.jpg.asset.json";
import { meta, mixes, fmtDate } from "@/lib/site";

export const Route = createFileRoute("/shows")({
  head: () => ({ meta: meta("Shows — Kid Buttons", "Recent and past DJ shows by Kid Buttons in Lublin and beyond.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="Shows" hero={<div className="h-56 w-full bg-cover bg-center md:h-72" style={{ backgroundImage: `url(${heroImg.url})` }} role="img" aria-label="Kid Buttons" />}>
      <ul className="mx-auto max-w-md divide-y divide-border">
        {mixes.filter((m) => m.venue !== "Archive" && m.venue !== "Studio mix").map((m) => (
          <li key={m.key} className="flex items-center gap-6 py-4">
            <img src={m.img} alt="" loading="lazy" className="h-14 w-14 object-cover" />
            <span className="font-mono text-sm text-primary">{fmtDate(m.date)}</span>
          </li>
        ))}
      </ul>
    </SiteLayout>
  );
}
