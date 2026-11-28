import { describe, expect, it } from "vitest";
import { pastEvents, upcomingEvents } from "@/lib/events";

const allEvents = [...upcomingEvents, ...pastEvents];

describe("Facebook show archive", () => {
  it("includes the upcoming listing and all 48 recovered past events", () => {
    expect(upcomingEvents).toHaveLength(1);
    expect(pastEvents).toHaveLength(48);
    expect(new Set(allEvents.map((event) => event.id))).toHaveLength(49);
  });

  it("links every show to its own Facebook event and has a local poster", () => {
    for (const event of allEvents) {
      expect(event.url).toBe(`https://www.facebook.com/events/${event.id}/`);
      expect(event.image).not.toBe("");
    }
  });

  it("preserves a visible Facebook venue, city and full event date", () => {
    const event = pastEvents.find((event) => event.id === "901506722470668");
    expect(event).toMatchObject({
      date: "2026-04-06",
      location: "Scena Avatary Miasta · Lublin",
    });
  });

  it("uses Lublin when Facebook lists no venue or city", () => {
    const event = pastEvents.find((event) => event.id === "744302241417463");
    expect(event?.location).toBe("Lublin");
  });

  it("includes the upcoming New Year's Eve event", () => {
    expect(upcomingEvents[0]).toMatchObject({
      id: "2924142224629948",
      date: "2026-12-31",
      location: "Lubelska Formacja Artystyczna · Lublin",
    });
  });
});
