import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { meta, mission, genres, featured } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: meta("About Kid Buttons — Uszy Duszy", "Mission and biography of Kid Buttons: DJ since the early 90s, record digger, musical researcher and traveller.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="About">
      <div className="mx-auto max-w-3xl space-y-14 text-sm leading-loose">
        <section className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Mission</h2>
          <p className="italic">{mission}</p>
        </section>
        <section className="space-y-5">
          <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Bio</h2>
          <p><strong>Kid Buttons</strong> started as a DJ at primary school and summer camp discotheques in the early 90s. From then on he collected records and cassettes, searching flea markets and second-hand shops for original sound, back when the DJ scene and record availability in Poland were very different from today.</p>
          <p>Disco, funk, jazz, hip hop, soul, reggae, world music and electronica always filled the vinyl crate of <strong>DJ 2funky</strong> — the name he used until 2004. Kid Buttons likes to travel, dig and do musical research, finding the original groove independent of genre, always with a special focus on broken rhythm and a danceable pulse.</p>
          <p>Playing Polish clubs since 1999 and resident at many Kraków venues (where he lived until 2012), he has gigged in clubs in London, Madrid, Prague, Lima, Mexico City and Lushoto, and was resident DJ at <strong>Bleu Note</strong> in Dublin.</p>
          <p>He co-created DJ/musician projects like <em>Uszy Duszy, Vinyl Sombreroz, Sambasim, Moving Cultures, Soulfood, Jazzpanorama, Mikrokru, Estropical</em> and <em>Homenaje del Cajon</em>, cooperated with musicians, performed at festivals (Festival Revolucion Mexico 2005, Music and World Festival Kraków 2009, Czech Point Vesin 2010, 7xGospel Festival Kraków 2010, Slot Fest Kraków 2010, Funk Masters Prague 2011) and jammed at jazz sessions scratching.</p>
          <p>From 2009 to 2013 he mixed live on Kraków's <strong>Radiofonia 100.5 FM</strong> in his <em>Mikstejp</em> show, and presented record finds on the <em>Jazzpanorama</em> show.</p>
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
