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
  ["Franciszek Znamierowski", "Kid Buttons to DJ, który traktuje muzykę jak podróż, i to dosłownie. Jego sety niosą ślady miejsc, w których bywał, oraz efekty długich muzycznych poszukiwań: od tropikalnych rytmów, przez jazz i breaki, po brzmienia, o których istnieniu większość z nas nie miała pojęcia. Widać, że jest muzycznym badaczem, który szuka, odkrywa i dzieli się tym z publicznością z ciekawością i luzem. Cykl imprez „Uszy Duszy” w Zielonym Talerzyku: ludzie tańczą, uśmiechają się i dają się prowadzić w nieoczywiste rejony. Polecam każdemu, kto lubi muzykę, która zaskakuje, ale też naprawdę rusza."],
  ["Jazz, Czyli  Blues", "dobry groove!"],
  ["Zazu (Locking with Zazu)", "Events where he plays are among the best. The music is unconventional and surprising—the kind you wouldn’t just stumble upon on a random playlist. It’s a collection of carefully curated gems, chosen with excellent taste, that perfectly bring any party to life. His setlists are ideal for dancing all night, chilling out, or even just enjoying alongside a cup of coffee."],
  ["Mark-9ten", "Kid Buttons always comes with a bag full of tunes, that keep the dance floor rocking. He provides the grooves, so you provide the moves..."],
  ["Papamango", "great selection & great mixing"],
  ["r_cut_off", "Piotr has an excellent ear for music; he creates an incredible atmosphere during his sets—a perfect blend for both relaxing and dancing. I’m especially a fan of his funk sets! Thanks to him, the turntablist scene in Lublin (and beyond) has a space to thrive right in the heart of the city. It’s always a pleasure when he invites me to these events, and I’d love to invite others to join in—especially if you’re into scratching and into great music!"],
  ["The Funk Lovin' Criminal", "Solidna selekcja i mix, pzdr!"],
  ["Dax Jisco", "An incredibly broad, inspiring, and valuable selection. He is wholeheartedly committed to what he does. He has a cheerful personality that radiates openness and warmth—qualities you can hear in his sets, which he delivers with a sense of humility, yet full of energy."],
  ["DJ Boogie", "Piotr is very nice and friendly person, which is reflected in his sets.\nHe has a vivid musical imagination and deftly navigates between styles. Most often, these are funk, soul, and latin jazz\nLikes to add something of his own—an instrument or some samples.\nAlways a positive groove and vibe."],
  ["Stanisław Warchoł (Chilly Breeze, Lublin Street Band)", "Nietuzinkowa selekcja, w każdym secie zawarta muzyczna podróż i odrębna historia, dużo bujających groovów, egzotycznych rytmów, no i jazzowy sznyt, chce się tańczyć"],
  ["UMB (Vinyl Sombreroz)", "Kid Buttons ogarnia jakościowe selekcje, które bujają ze smakiem. W jego setach zawsze można wyłapać jakieś muzyczne smaczki, których ciężko szukać gdzie indziej. Sam zaraża dobrą energią, potrafi nakręcić ludzi i dobrze czuje klimat imprezy. Znam go zarówno z setów, przy których można się porządnie spocić na parkiecie, jak i tych do posłuchania przy drinku w barze. I jedno, i drugie robi bardzo dobrze!"],
  ["DJ Late (Jazztko)", "Piotrka poznałem mieszkając w Krakowie. Był to dość ciekawy muzycznie okres dla tego miasta. Inna era. Zanim zamieszkaliśmy razem, trafiłem do mitycznej Carycy (RIP) na Wielopolu, gdzie czarował swoją eklektyczną i oryginalną winylową kolekcją okraszając swoje miksy całkiem profesjonalnymi skreczami. Pierwszy raz widziałem dedykowany temu procederowi specjalny instrument DJski zaprojektowany przez legendę - DJa Q-Berta. Kiedy jeszcze nie byłem rozpoznawalny w lokalnym klubowym światku zaprosił mnie do grania kilku imprez. Wierny tradycyjnym technikom, Buttons bardzo szybko zaadoptował się do nowinek technicznych takich jak Serato, Dicery i inne popularne dziś gadżety. Zawsze imponował mi nieograniczaniem się do łączenia końców jednych utworów z początkami drugich w tym samym gatunku. Komponował słuchowiska, tworzył edity, mieliśmy nawet w domu klasyczną bitmaszynę Akai MPC. Szybko razem zaczęliśmy buszować po krakowskich antykwariatach oraz odwiedzać najciekawsze kluby w mieście. Po niezliczonych nocach spędzonych na pokazywaniu sobie nieznanej muzyki (wspomnę tylko, że wciągnął mnie w magię cumbii na dekadę przed powszechną modą na ten styl) podjęliśmy się współtworzenia jedynej w swoim rodzaju audycji Mikstejp na gościnnych falach legendarnej rozgłośni Radiofonia. Jako osoba niezwykle pozytywna i charyzmatyczna ułatwił mi poznanie wielu ciekawych postaci ze \"sceny\". Muszę też dodać, że dzięki ciekawości jego umysłu i otwartości na różne punkty widzenia był też doskonałym partnerem do polemik na tematy zupełnie niemuzyczne. Od dawna obaj nie mieszkamy w Krakowie i choć gram już zupełnie inną muzykę nadal pozostaje dla mnie inspiracją. I jako oryginalny DJ i jako pełen ciepła i uważnej wrażliwości człowiek."],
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
