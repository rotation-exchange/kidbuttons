import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { links } from "@/lib/site";

const nav = [
  ["/home", "Home"], ["/about", "About"], ["/news", "News"], ["/shows", "Shows"],
  ["/media", "Media"], ["/clients", "Clients"], ["/folks", "Folks"], ["/contact", "Contact"],
] as const;

export function SiteLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 pt-10 pb-6">
        <Link to="/" className="font-display text-4xl tracking-[0.5em] md:text-6xl">K I D B U T T O N S</Link>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.25em]">
          {nav.map(([to, label]) => (
            <Link key={to} to={to} className="nav-link" activeProps={{ className: "nav-link active" }}>{label}</Link>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-6 pb-24">
        <h1 className="mb-10 border-b border-border pb-4 font-display text-3xl uppercase tracking-[0.3em] text-primary">{title}</h1>
        {children}
      </main>
      <footer className="border-t border-border py-8 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <div className="flex flex-wrap justify-center gap-6">
          <a href={links.mixcloud} target="_blank" rel="noreferrer" className="nav-link">Mixcloud</a>
          <a href={links.soundcloud} target="_blank" rel="noreferrer" className="nav-link">Soundcloud</a>
          <a href={links.instagram} target="_blank" rel="noreferrer" className="nav-link">Instagram</a>
          <a href={links.facebook} target="_blank" rel="noreferrer" className="nav-link">Facebook</a>
        </div>
        <p className="mt-4">Kid Buttons · Uszy Duszy · Lublin, Poland</p>
      </footer>
    </div>
  );
}

export function MixPlayer({ feed }: { feed: string }) {
  return (
    <iframe
      title="Mixcloud player"
      className="w-full"
      height="120"
      src={`https://www.mixcloud.com/widget/iframe/?hide_cover=1&light=0&feed=${encodeURIComponent("https://www.mixcloud.com" + decodeURIComponent(feed))}`}
      allow="autoplay"
    />
  );
}
