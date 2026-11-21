import { Link } from "@tanstack/react-router";
import { Heart, Menu, ShoppingCart, X } from "lucide-react";
import { useShop } from "@/lib/shop";
import logoAsset from "@/assets/te-logo.png.asset.json";
import { useState } from "react";
const nav = [
  { to: "/", label: "Ana Səhifə" },
  { to: "/haqqimizda", label: "Haqqımızda" },
  { to: "/mehsullar", label: "Məhsullar" },
  { to: "/kalkulyator", label: "Kalkulyator" },
] as const;
export function Header() {
  const [open, setOpen] = useState(false);
  const { fav, cart } = useShop();
  const badge = (n: number) => n > 0 ? <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-destructive px-1 text-xs font-bold text-destructive-foreground">{n}</span> : null;
  const linkCls = "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground";
  const active = { className: "rounded-md px-3 py-2 text-sm font-medium bg-secondary text-foreground" };
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logoAsset.url} alt="Ticaret Electronics loqosu" className="h-10 w-auto shrink-0" />
          <span className="font-display text-xl font-bold">Ticaret Electronics</span>
        </Link>
        <nav className="hidden gap-1 md:flex">
          {nav.map((n) => <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className={linkCls} activeProps={active}>{n.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
        <Link to="/favoriler" aria-label="Favorilər" className="relative rounded-md p-2 hover:bg-secondary"><Heart className="h-5 w-5" />{badge(fav.length)}</Link>
        <Link to="/sebet" aria-label="Səbət" className="relative rounded-md p-2 hover:bg-secondary"><ShoppingCart className="h-5 w-5" />{badge(cart.length)}</Link>
        <Link to="/admin" className="hidden rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 md:inline-block">Daxil ol</Link>
        <button aria-label="Menyu" onClick={() => setOpen(!open)} className="rounded-md border border-border p-2 md:hidden">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-4 py-3 md:hidden">
          {nav.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }} className={linkCls} activeProps={active}>{n.label}</Link>)}
          <Link to="/admin" onClick={() => setOpen(false)} className="mt-2 rounded-md bg-primary px-4 py-2 text-center text-sm font-semibold text-primary-foreground">Daxil ol</Link>
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  return <footer className="mt-20 border-t border-border py-8 text-center text-sm text-muted-foreground">© 2026 Ticaret Electronics</footer>;
}
