import { Link } from "@tanstack/react-router";
import { Zap } from "lucide-react";
const nav = [
  { to: "/", label: "Ana Səhifə" },
  { to: "/haqqimizda", label: "Haqqımızda" },
  { to: "/mehsullar", label: "Məhsullar" },
  { to: "/kalkulyator", label: "Kalkulyator" },
] as const;
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-primary-foreground"><Zap className="h-5 w-5" /></span>
          <span className="font-display text-xl font-bold">Ticaret <span className="text-primary">Electronics</span></span>
        </Link>
        <nav className="flex flex-wrap gap-1">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground" activeProps={{ className: "rounded-md px-3 py-2 text-sm font-medium bg-secondary text-primary" }}>{n.label}</Link>
          ))}
        </nav>
        <Link to="/admin" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Admin Daxil ol</Link>
      </div>
    </header>
  );
}
export function Footer() {
  return <footer className="mt-20 border-t border-border py-8 text-center text-sm text-muted-foreground">© 2026 Ticaret Electronics</footer>;
}
