import { createFileRoute } from "@tanstack/react-router";
import { MainPhoto, SiteLayout } from "@/components/SiteLayout";
import heroImg from "@/assets/shows_photo_bright.jpg.asset.json";
import { pastEvents, upcomingEvents, type FacebookEvent } from "@/lib/events";
import { fmtDate, meta } from "@/lib/site";

export const Route = createFileRoute("/shows")({
  head: () => ({ meta: meta("Shows — Kid Buttons", "Upcoming and past Facebook events hosted by Kid Buttons and Uszy Duszy.") }),
  component: Page,
});

function EventList({ events }: { events: FacebookEvent[] }) {
  return (
    <ul className="divide-y divide-border">
      {events.map((event) => (
        <li key={event.id}>
          <a
            href={event.url}
            target="_blank"
            rel="noreferrer"
            className="group grid grid-cols-[4.5rem_1fr] items-start gap-x-4 gap-y-2 py-5 sm:grid-cols-[5rem_6.5rem_1fr] sm:items-center sm:gap-x-6"
          >
            <img
              src={event.image}
              alt=""
              loading="lazy"
              className="col-start-1 row-start-1 h-14 w-18 object-cover sm:row-span-2 sm:h-16 sm:w-20"
            />
            <time dateTime={event.date} className="col-start-2 row-start-1 font-mono text-xs text-primary sm:row-span-2">
              {fmtDate(event.date)}
            </time>
            <span className="col-start-2 row-start-2 min-w-0 sm:col-start-3 sm:row-start-1 sm:row-span-2">
              <span className="block text-sm leading-relaxed transition-colors group-hover:text-primary">{event.title}</span>
              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{event.location}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Page() {
  return (
    <SiteLayout title="Shows" hero={<MainPhoto src={heroImg.url} alt="Kid Buttons at the turntables" />}>
      <div className="mx-auto max-w-3xl space-y-16">
        {upcomingEvents.length > 0 && (
          <section aria-labelledby="upcoming-shows">
            <h2 id="upcoming-shows" className="mb-5 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Upcoming</h2>
            <EventList events={upcomingEvents} />
          </section>
        )}
        <section aria-labelledby="past-shows">
          <h2 id="past-shows" className="mb-5 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Past</h2>
          <EventList events={pastEvents} />
        </section>
      </div>
    </SiteLayout>
  );
}
