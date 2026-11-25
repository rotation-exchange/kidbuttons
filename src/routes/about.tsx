import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { meta } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: meta("About Kid Buttons — Uszy Duszy", "Biography of Kid Buttons, Lublin-based DJ, Estropical member and Radiofonia 100,5 FM host.") }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout title="About">
      <div className="prose-site max-w-3xl space-y-6 text-lg leading-relaxed">
        <p><strong>Kid Buttons</strong> (Uszy Duszy) is a DJ, musical researcher and traveller based in Lublin, Poland.</p>
        <p>He is one of the <strong><em>Estropical</em></strong> collective and hosts the <strong><em>Mikstejp</em></strong> show on <strong>Radiofonia 100,5 FM</strong>.</p>
        <p>Resident DJ at Kraków&apos;s <strong><em>Strefa 22</em></strong>, Dublin&apos;s <strong><em>Bleu Note</em></strong>, Poznań&apos;s <strong><em>Meskalina</em></strong> and Lublin&apos;s <strong><em>Święty Spokój</em></strong>.</p>
        <p>He has been mixing tropical music on the local scene, on the radio and abroad since the 90s — organic soul, jazz, funk and folk, alongside electronica: dub, broken beat, disco and more. Crazy eclectic.</p>
        <p>Today you can catch him at Lublin nights like <em>No Pressure</em> at U Szewca, <em>Wormup</em> at The Optimist and <em>All That Jazz</em> at Bałagan.</p>
      </div>
    </SiteLayout>
  );
}
