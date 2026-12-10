import { describe, expect, it } from "vitest";
import { pastEvents, upcomingEvents } from "@/lib/events";

const allEvents = [...upcomingEvents, ...pastEvents];

describe("Facebook show archive", () => {
  it("includes three upcoming shows and all 50 recovered past events", () => {
    expect(upcomingEvents).toHaveLength(3);
    expect(pastEvents).toHaveLength(50);
    expect(new Set(allEvents.map((event) => event.id))).toHaveLength(53);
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

  it("lists past shows newest date first", () => {
    const dates = pastEvents.map((event) => event.date);
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  it("includes the Hip Hop Hub all day session on 17 October 2026 in Lublin", () => {
    const event = pastEvents.find((event) => event.id === "1640629517428386");
    expect(event).toMatchObject({
      date: "2026-10-17",
      title: "Hip Hop Hub - All Day Session",
      location: "Rynek 18, 20-111 Lublin, Poland · Lublin",
      url: "https://www.facebook.com/events/1640629517428386/",
    });
    expect(event?.image).toMatch(/^\/__l5e\/assets-v1\//);
    expect(pastEvents[1]?.id).toBe("1640629517428386");
  });

  it("includes the 30th International Dance Theatres Festival on 7 November 2026 in Lublin", () => {
    const event = pastEvents.find((event) => event.id === "1122782343501263");
    expect(event).toMatchObject({
      date: "2026-11-07",
      title: "30. Międzynarodowe Spotkania Teatrów Tańca",
      location: "Centrum Kultury w Lublinie · Lublin",
      url: "https://www.facebook.com/events/1122782343501263/",
    });
    expect(event?.image).toMatch(/^\/__l5e\/assets-v1\//);
    expect(pastEvents[0]?.id).toBe("1122782343501263");
  });

  it("includes the choreography centre benefit on 18 December in Lublin", () => {
    const event = upcomingEvents.find((event) => event.id === "1062660656872500");
    expect(event).toMatchObject({
      date: "2026-12-18",
      title: "BENEFIS KRAJOWEGO CENTRUM CHOREOGRAFICZNEGO W LUBLINIE",
      location: "Centrum Kultury w Lublinie · Lublin",
      url: "https://www.facebook.com/events/1062660656872500/",
    });
    expect(event?.image).toMatch(/^\/__l5e\/assets-v1\//);
  });
});
