import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { links } from "@/lib/site";
import party from "@/assets/party.jpg.asset.json";
import logo from "@/assets/uszyduszy_sticker_cut.png.asset.json";
import tag from "@/assets/kidbuttons_tag.png.asset.json";

const navLeft = [["/home", "Home"], ["/about", "About"], ["/news", "News"], ["/shows", "Shows"]] as const;
const navRight = [["/media", "Media"], ["/clients", "Clients"], ["/folks", "Folks"], ["/contact", "Contact"]] as const;

// Each subpage gets its own warm tint taken from the party photo
const pageBg: Record<string, string> = {
  "/home": "var(--bg-cream)", "/about": "var(--bg-sand)", "/news": "var(--bg-blush)", "/shows": "var(--bg-amber)",
  "/media": "var(--bg-stone)", "/clients": "var(--bg-rose)", "/folks": "var(--bg-wood)", "/contact": "var(--bg-linen)",
};

function NavItem({ to, label }: { to: string; label: string }) {
  return <Link to={to} className="nav-link" activeProps={{ className: "nav-link active" }}>{label}</Link>;
}

export function SiteLayout({ title, children, hero }: { title: string; children: ReactNode; hero?: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen text-foreground" style={{ backgroundColor: pageBg[path] ?? "var(--background)" }}>
      <header className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 pt-12 pb-10">
        <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[11px] uppercase tracking-[0.25em]">
          {navLeft.map(([to, l]) => <NavItem key={to} to={to} label={l} />)}
          <Link to="/" aria-label="Kid Buttons" className="sticker mx-2 block h-24 w-24">
            <img src={logo.url} alt="Uszy Duszy sticker" className="h-full w-full object-contain" />
          </Link>
          {navRight.map(([to, l]) => <NavItem key={to} to={to} label={l} />)}
        </nav>
      </header>
      <div className="mx-auto max-w-5xl px-6">
        {hero ?? <MainPhoto src={party.url} alt="Kid Buttons at the turntables" />}
      </div>
      <main className="mx-auto max-w-5xl px-6 pt-16 pb-32">
        <h1 className="mb-14 text-center text-xs uppercase tracking-[0.5em] text-muted-foreground">{title}</h1>
        {children}
        <img src={tag.url} alt="Kid Buttons tag" className="mx-auto mt-32 block h-48 w-auto mix-blend-multiply" />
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

export function MainPhoto({ src, alt }: { src: string; alt: string }) {
  return <img src={src} alt={alt} className="block h-auto w-full" />;
}

export function MixPlayer({ feed }: { feed: string }) {
  return (
    <iframe
      title="Mixcloud player"
      className="block w-full"
      height="120"
      src={`https://www.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=${encodeURIComponent(decodeURIComponent(feed))}`}
      allow="autoplay"
    />
  );
}

export function SocialStickers() {
  const items = [["Mixcloud", links.mixcloud, "MC"], ["Instagram", links.instagram, "IG"], ["Facebook", links.facebook, "FB"]] as const;
  return (
    <div className="flex justify-center gap-6">
      {items.map(([label, href, short]) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
          className="sticker flex h-14 w-14 items-center justify-center rounded-full border-2 border-foreground bg-card text-[10px] font-semibold tracking-[0.15em] transition-colors hover:bg-primary hover:text-primary-foreground">
          {short}
        </a>
      ))}
    </div>
  );
}
