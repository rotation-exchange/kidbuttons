import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, MainPhoto } from "@/components/SiteLayout";
import heroImg from "@/assets/folks_photo_trimmed.jpg.asset.json";
import { meta } from "@/lib/site";

export const Route = createFileRoute("/folks")({
  head: () => ({ meta: meta("Folks — Kid Buttons", "What DJs and selectors say about Kid Buttons.") }),
  component: Page,
});

const recommendations = [
  ["DJ Mysterons", "Kid Buttons has a funky soul and an exceptional music tasty! He is a true music lover and a vinyl record digger. If you are looking for a party or an event when you can listen to music curated by love  and not the typical commercial hits playing everywhere else, don't look any further. Kid Buttons specialises in Funk, Soul, Disco, Jazz up to Caribbean, Latin and World Music sounds and he will make you dance and vibe with his musical selections."],
  ["Jazz, Czyli  Blues", "dobry groove!"],
  ["Mark-9ten", "Kid Buttons always comes with a bag full of tunes, that keep the dance floor rocking. He provides the grooves, so you provide the moves..."],
  ["Papamango", "great selection & great mixing"],
  ["r_cut_off", "Piotr has an excellent ear for music; he creates an incredible atmosphere during his sets—a perfect blend for both relaxing and dancing. I’m especially a fan of his funk sets! Thanks to him, the turntablist scene in Lublin (and beyond) has a space to thrive right in the heart of the city. It’s always a pleasure when he invites me to these events, and I’d love to invite others to join in—especially if you’re into scratching and into great music!"],
  ["The Funk Lovin' Criminal", "Solidna selekcja i mix, pzdr!"],
  ["Dax Jisco", "An incredibly broad, inspiring, and valuable selection. He is wholeheartedly committed to what he does. He has a cheerful personality that radiates openness and warmth—qualities you can hear in his sets, which he delivers with a sense of humility, yet full of energy."],
  ["DJ Boogie", "Piotr is very nice and friendly person, which is reflected in his sets.\nHe has a vivid musical imagination and deftly navigates between styles. Most often, these are funk, soul, and latin jazz\nLikes to add something of his own—an instrument or some samples.\nAlways a positive groove and vibe."],
  ["Stanisław Warchoł (Chilly Breeze, Lublin Street Band)", "Nietuzinkowa selekcja, w każdym secie zawarta muzyczna podróż i odrębna historia, dużo bujających groovów, egzotycznych rytmów, no i jazzowy sznyt, chce się tańczyć"],
  ["UMB (Vinyl Sombreroz)", "Kid Buttons ogarnia jakościowe selekcje, które bujają ze smakiem. W jego setach zawsze można wyłapać jakieś muzyczne smaczki, których ciężko szukać gdzie indziej. Sam zaraża dobrą energią, potrafi nakręcić ludzi i dobrze czuje klimat imprezy. Znam go zarówno z setów, przy których można się porządnie spocić na parkiecie, jak i tych do posłuchania przy drinku w barze. I jedno, i drugie robi bardzo dobrze!"],
] as const;

function Page() {
  return (
    <SiteLayout title="Folks" hero={<MainPhoto src={heroImg.url} alt="Dancers at a Kid Buttons party" />}>
      <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed">
        {recommendations.map(([name, text]) => (
          <p key={name} className="whitespace-pre-line"><strong className="font-semibold">{name}</strong> - {text}</p>
        ))}
      </div>
    </SiteLayout>
  );
}
