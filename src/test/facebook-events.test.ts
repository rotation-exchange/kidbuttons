import { describe, expect, it } from "vitest";
import { pastEvents, upcomingEvents } from "@/lib/events";

const allEvents = [...upcomingEvents, ...pastEvents];

describe("Facebook show archive", () => {
  it("includes both upcoming shows and all 48 recovered past events", () => {
    expect(upcomingEvents).toHaveLength(2);
    expect(pastEvents).toHaveLength(48);
    expect(new Set(allEvents.map((event) => event.id))).toHaveLength(50);
  });

  it("links recovered shows to their own Facebook events and has local posters", () => {
    for (const event of allEvents.filter((event) => event.id !== "2648606508895014")) {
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
    expect(upcomingEvents.find((event) => event.id === "2924142224629948")).toMatchObject({
      id: "2924142224629948",
      date: "2026-12-31",
      location: "Lubelska Formacja Artystyczna · Lublin",
    });
  });

  it("includes Jazz Kissa Nights on 12 December with the supplied Facebook announcement", () => {
    const event = upcomingEvents.find((event) => event.id === "2648606508895014");
    expect(event).toMatchObject({
      date: "2026-12-12",
      title: "Jazz Kissa Nights / Hipnoza x Paul's Boutique / Kid Buttons",
      location: "Jazz Club Hipnoza · Katowice",
      url: "https://www.facebook.com/100064861383126/videos/pcb.1628337172671647/2648606508895014",
    });
    expect(event?.image).toMatch(/^\/__l5e\/assets-v1\//);
  });
});
