import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, MainPhoto } from "@/components/SiteLayout";
import heroImg from "@/assets/about_photo_trimmed.jpg.asset.json";
import { meta, mission, genres, featured } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: meta("About Kid Buttons — Uszy Duszy", "Mission and biography of Kid Buttons: DJ since the early 90s, record digger, musical researcher and traveller.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="About" hero={<MainPhoto src={heroImg.url} alt="Kid Buttons playing for a crowded room" />}>
      <div className="mx-auto max-w-3xl space-y-14 text-sm leading-loose">
        <section className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Mission</h2>
          <p className="italic">{mission}</p>
        </section>
        <section className="space-y-5">
          <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Bio</h2>
          <p>My journey behind the decks started in the early '90s, playing cassettes at primary school and summer camp discos. Performing as DJ 2funky until 2004, I spent years traveling and digging deep into music. While I’ve gone through phases of specializing in specific genres—from disco, deep funk, and garage to Brazilian d'n'b, trip-hop, jazz, and world music—my true style is eclectic and unexpected. I enjoy listening to and playing new releases.</p>
          <p>Since 1999, I’ve been playing clubs and festivals across Poland, holding down residencies primarily in Kraków, Poznań, and Lublin, alongside international residencies and gigs in London, Dublin, Madrid, Prague, Lima, Mexico City, and Lushoto. From 2009 to 2013, I also shared my record finds and live mixes on Kraków’s Radiofonia 100.5 FM through my shows <em>Mikstejp</em> and <em>Jazzpanorama</em>.</p>
          <p>Since 2000, I’ve co-created a range of DJ and musician projects, including <em>Uszy Duszy</em>, <em>Vinyl Sombreroz</em>, <em>Sambasim</em>, <em>Moving Cultures</em>, <em>Soulfood</em>, <em>Jazzpanorama</em>, <em>Mikrokru</em>, <em>Estropical</em>, <em>Homenaje del Cajon</em>, <em>Stir It Up</em>, <em>All That Jazz</em> and I currently host the scratch session series <em>DJ Day: Keep the Culture Alive</em>. I also work closely with cultural centers, curating the vibe for events like the International Meetings of Dance Theatres, the European Juggling Convention, City of Poetry, and Multicultural Lublin at Centrum Kultury, as well as playing aftershows for legends like Old Breakout, the Jan Ptaszyn Wróblewski Quartet, and Polski Piach.</p>
        </section>
        <section className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Genres</h2>
          <p>{genres}</p>
        </section>
        <section className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Shared the decks with</h2>
          <p className="text-xs text-muted-foreground">{featured.join(" · ")}</p>
        </section>
      </div>
    </SiteLayout>
  );
}
