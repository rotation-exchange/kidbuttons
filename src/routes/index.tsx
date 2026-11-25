import { createFileRoute, Link } from "@tanstack/react-router";
import { LANDING_IMAGE, meta } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({ meta: meta("Kid Buttons — Uszy Duszy DJ", "Kid Buttons (Uszy Duszy), DJ and musical researcher from Lublin, Poland.") }),
  component: Index,
});

function Index() {
  return (
    <Link to="/home" className="landing block min-h-screen bg-cover bg-center" style={{ backgroundImage: `url(${LANDING_IMAGE})` }}>
      <div className="flex min-h-screen flex-col items-center justify-center bg-overlay text-center">
        <h1 className="font-display text-5xl tracking-[0.5em] text-foreground md:text-8xl">K I D<br />B U T T O N S</h1>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.4em] text-primary">Enter</p>
      </div>
    </Link>
  );
}
