import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { links, mixes } from "@/lib/site";

const nav = [
  ["/home", "Home"], ["/about", "About"], ["/news", "News"], ["/shows", "Shows"],
  ["/media", "Media"], ["/clients", "Clients"], ["/folks", "Folks"], ["/contact", "Contact"],
] as const;

// Header photos per page (replace with Instagram photos when supplied)
const headerImages: Record<string, string> = Object.fromEntries(
  nav.map(([to], i) => [to, mixes[i % mixes.length]!.img.replace("600x600", "1600x1600")]),
);

export function SiteLayout({ title, children }: { title: string; children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const img = headerImages[path] ?? headerImages["/home"];
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 pt-16 pb-10">
        <Link to="/" className="text-lg font-semibold uppercase tracking-[0.6em]">Kid Buttons</Link>
        <nav className="flex flex-wrap justify-center gap-x-7 gap-y-2 text-[11px] uppercase tracking-[0.25em]">
          {nav.map(([to, label]) => (
            <Link key={to} to={to} className="nav-link" activeProps={{ className: "nav-link active" }}>{label}</Link>
          ))}
        </nav>
      </header>
      <div className="mx-auto max-w-5xl px-6">
        <div className="h-56 w-full bg-cover bg-center grayscale-[30%] md:h-72" style={{ backgroundImage: `url(${img})` }} role="img" aria-label={title} />
      </div>
      <main className="mx-auto max-w-5xl px-6 pt-16 pb-32">
        <h1 className="mb-14 text-center text-xs uppercase tracking-[0.5em] text-muted-foreground">{title}</h1>
        {children}
      </main>
      <footer className="border-t border-border py-12 text-center text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        <div className="flex flex-wrap justify-center gap-6">
          <a href={links.mixcloud} target="_blank" rel="noreferrer" className="nav-link">Mixcloud</a>
          <a href={links.soundcloud} target="_blank" rel="noreferrer" className="nav-link">Soundcloud</a>
          <a href={links.instagram} target="_blank" rel="noreferrer" className="nav-link">Instagram</a>
          <a href={links.facebook} target="_blank" rel="noreferrer" className="nav-link">Facebook</a>
        </div>
        <p className="mt-5">Kid Buttons · Uszy Duszy · Lublin, Poland</p>
      </footer>
    </div>
  );
}

export function MixPlayer({ feed }: { feed: string }) {
  return (
    <iframe
      title="Mixcloud player"
      className="w-full"
      height="60"
      src={`https://www.mixcloud.com/widget/iframe/?hide_cover=1&mini=1&light=1&hide_artwork=1&feed=${encodeURIComponent(decodeURIComponent(feed))}`}
      allow="autoplay"
    />
  );
}
