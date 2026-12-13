import landing from "@/assets/landing_party_remix.jpg.asset.json";
export const LANDING_IMAGE = landing.url;
export const PROFILE_IMAGE =
  "https://thumbnailer.mixcloud.com/unsafe/600x600/profile/9/5/4/0/4c78-c8eb-4cd7-934d-a895c6c9a00d";

export const links = {
  mixcloud: "https://www.mixcloud.com/kidbuttons/",
  mixcloudLive: "https://www.mixcloud.com/kidbuttonslive/",
  soundcloud: "https://soundcloud.com/kidbuttons",
  facebook: "https://facebook.com/uszyduszy",
  instagram: "https://www.instagram.com/kidbuttonsuszyduszy/",
  email: "kidbutttons@gmail.com",
  phone: "+48 607 810 324",
};

export type Mix = { title: string; venue: string; date: string; key: string; img: string; tags: string[] };
const t = (s: string) => `https://thumbnailer.mixcloud.com/unsafe/600x600/extaudio/${s}`;
export const mixes: Mix[] = [
  { title: "Africa Day Festival — launch event", venue: "Akademia Sztuki Nowoczesnej", date: "2026-05-09", key: "/kidbuttons/kid-buttons-uszy-duszy-africa-day-festival-inauguration-akademia-sztuki-nowoczesnej-09-05-2026/", img: t("a/d/0/c/e894-f162-4e56-a6c1-9dd55fb557a8"), tags: ["Afrobeat", "Soul", "Funk", "World"] },
  { title: "No Pressure — part 4", venue: "U Szewca, Lublin", date: "2026-04-06", key: "/kidbuttons/kid-buttons-uszy-duszy-no-pressure-u-szewca-06-04-2026-lublin-part-4/", img: t("9/f/a/4/98dd-9aa3-41f8-8f18-d74860fed965"), tags: ["Ragga", "Hip Hop", "Funk", "Jazz"] },
  { title: "No Pressure — part 1", venue: "U Szewca, Lublin", date: "2026-04-06", key: "/kidbuttons/kid-buttons-uszy-duszy-no-pressure-u-szewca-06-04-2026-lublin-part-1/", img: t("2/9/d/4/68b5-bf55-4b00-b45d-bbc0ca3cd301"), tags: ["Brasil", "Soul", "Afro", "Disco"] },
  { title: "Wormup vol. 2", venue: "The Optimist, Lublin", date: "2026-02-08", key: "/kidbuttons/kid-buttons-uszy-duszy-wormup-vol-2/", img: t("b/b/0/9/8d87-5e91-4fe7-951f-0b67dcc2952b"), tags: ["Jazz", "Funk", "Downtempo"] },
  { title: "Party With Me (circa 2007–2010)", venue: "Archive", date: "2026-01-11", key: "/kidbuttons/uszy-duszy-dj-buttons-party-with-me-circa-2007-2010/", img: t("5/4/b/5/e388-7918-4e05-9534-6848b0cc1211"), tags: ["Soul", "Funk", "Jazz"] },
  { title: "Wormup", venue: "The Optimist, Lublin", date: "2025-11-29", key: "/kidbuttons/kid-buttons-uszy-duszy-wormup-the-optimist-29-11-2025-lublin/", img: t("7/2/d/8/e050-af3f-42af-a133-178a35435bc4"), tags: ["Jazz", "Soul", "Hip Hop"] },
  { title: "No Pressure", venue: "U Szewca, Lublin", date: "2025-11-09", key: "/kidbuttons/kid-buttons-uszy-duszy-no-pressure-u-szewca-09-10-2025-lublin/", img: t("f/a/0/4/439e-9dec-4799-ae90-35940851add2"), tags: ["Latin Jazz", "Afro-Latin", "Tropical"] },
  { title: "Brave Breaks", venue: "Studio mix", date: "2025-10-26", key: "/kidbuttons/kid-buttons-uszy-duszy-brave-breaks/", img: t("d/3/e/d/5fb7-ebe3-4308-ad20-7409a7de086a"), tags: ["Funk", "Jazz", "Breaks"] },
  { title: "All That Jazz — part 2", venue: "Bałagan, Lublin", date: "2025-04-26", key: "/kidbuttons/kid-buttons-uszy-duszy-all-that-jazz-ba%C5%82agan-26-04-2025-lublin-part-2/", img: t("a/3/3/e/6028-74a9-4cc3-acc5-7159f58fc012"), tags: ["Latin Funk", "Jazz", "Tropical"] },
  { title: "All That Jazz @ One Love 2 Hip Hop Jam", venue: "Bałagan, Lublin", date: "2025-02-15", key: "/kidbuttons/kid-buttons-uszy-duszy-all-that-jazz-one-love-2-hip-hop-jam-balagan-15-02-2025/", img: t("d/8/1/5/cfe3-3350-4f38-964e-e128d830ddec"), tags: ["Hip Hop", "Breaks", "Rap"] },
];

export const clients = [
  "AfterEgo",
  "Akademia Sztuki Nowoczesnej / Africa Day Festival",
  "Alchemia",
  "Ampstrong",
  "Areia Chillout",
  "Bałagan / Browar Zakładowy",
  "Bar Lorca / Brixton Jamm",
  "Bardzo Bardzo",
  "Bleu Note",
  "Bomba",
  "Brave Festival / Puzzle",
  "Bukanyr Boat",
  "Centrum Kultury w Lublinie",
  "Chapeau Rouge",
  "Czech Point",
  "El Junco",
  "Fundacja Sztukmistrze / European Juggling Convention 2023",
  "Hades",
  "Imbir",
  "Jazz Club Hipnoza",
  "Klub Plastyków „Wyspiański”",
  "Krzysztofory",
  "LFA / R18",
  "Luchi",
  "Meskalina",
  "Międzynarodowe Spotkania Teatrów Tańca",
  "Muszla Koncertowa w Lublinie",
  "Muzyka i Świat",
  "Niceup Events",
  "Opium Labirynt",
  "Organza",
  "Palác Akropolis",
  "Piękny Pies",
  "Radiofonia 100.5 FM",
  "Roentgen",
  "Sfinks",
  "Soda-Bar",
  "SPATIF",
  "Strefa 22",
  "Święty Spokój",
  "Teatr NN / Miasto Poezji",
  "The Optimist",
  "Tytonie",
  "U Szewca / Scena Avatary",
  "Wakata",
  "Wirydarz Centrum Kultury",
];

export const folks = [
  { name: "DJ Day", url: "https://www.mixcloud.com/DJDay/" },
  { name: "Robert Luis (Tru Thoughts)", url: "https://www.mixcloud.com/robertluis/" },
  { name: "Kev Beadle", url: "https://www.mixcloud.com/kevbeadle/" },
  { name: "Hà Nội Community Radio", url: "https://www.mixcloud.com/H%C3%A0N%E1%BB%99iCommunityRadio/" },
  { name: "Guido's Lounge Café", url: "https://www.mixcloud.com/Jazzmo/" },
  { name: "Dejan Šobot aka dj loptica", url: "https://www.mixcloud.com/sobot_dejan/" },
  { name: "Sadisco", url: "https://www.mixcloud.com/sadisco/" },
  { name: "Jazzysad Radio Shows", url: "https://www.mixcloud.com/Jazzysad/" },
  { name: "BrotherLuke", url: "https://www.mixcloud.com/brotherluke44/" },
  { name: "Tom Lowe", url: "https://www.mixcloud.com/djtomlowe/" },
  { name: "716lavie", url: "https://www.mixcloud.com/716music/" },
];

export const fmtDate = (d: string) =>
  new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export const meta = (title: string, description: string) => [
  { title },
  { name: "description", content: description },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
];

export const mission =
  "All the warmth and coziness of the sound and the place are necessary for relaxation. People desire to relax, reset, and let go of emotions. They want to experience and feel the catharsis of art—of a carefully, consciously selected set of sounds, tunes, vibrations, and music—in order to feel good. A job in such a space is about spiritual connectivity. You are in the right place and time to deliver this kind of sound goodness. This is the DJ’s joy and service to the community.";

export const genres = "soul / jazz / funk / broken beat / disco / rap / reggae / dub / Latin / Afro / Asian / middle east / all-tropical / and a lot more";

export const featured = [
  "Badboe (Good Groove, DK)", "Daladala Soundz (GER)", "Fisz (PL)", "Macio Moretti (PL)", "Dirty Dubsters (Break Down Rec, IRL)",
  "DJ a Go Go (NED)", "DJ Goldstar (CZ)", "Hugo Mendez (Sofrito, UK)", "Jayl Funk (Bombastic Jam Rec, GER)", "Johnny Pluse (Break-Down Rec, IRL)",
  "Kahuna Kawentzman (DE)", "Lion Of Elvira (ESP)", "Minimatic (FR)", "Pedo Konopp (Analog Africa, GER)", "Quantic (COL/UK)",
  "Rob Swift & Mista Sinista (Ipecac, USA)", "Ross The Boss (Sonic Africa, CZ)", "The Bug + Daddy Freddy + Flowdan (Ninja Tune, UK)",
  "The Skywalkers (NED)", "Tio Shango (GER)", "Tobias Kirmayer (Tramp Records, GER)", "Waaterproof (Marabout Fonk System, FR)",
  "Woima Collective (GE)", "Zenit Incopatibile (HU)",
];
