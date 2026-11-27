import { createFileRoute, Link } from "@tanstack/react-router";
import { LANDING_IMAGE, meta } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({ meta: meta("Kid Buttons — Uszy Duszy DJ", "Kid Buttons (Uszy Duszy), DJ and musical researcher from Lublin, Poland.") }),
  component: Index,
});

function Index() {
  return (
    <Link to="/home" className="landing relative flex min-h-screen items-center justify-center bg-background">
      <img src={LANDING_IMAGE} alt="Kid Buttons" className="block h-auto max-h-screen w-full object-contain" />
      <div className="absolute inset-0 flex flex-col items-center justify-end bg-overlay pb-16 text-center">
        <h1 className="text-xl font-semibold uppercase tracking-[0.6em] text-foreground md:text-2xl">Kid Buttons</h1>
        <p className="mt-4 text-[10px] uppercase tracking-[0.5em] text-foreground">Enter</p>
      </div>
    </Link>
  );
}
