import { Link } from "@tanstack/react-router";
import { Heart, MapPin, Menu, Moon, Phone, ShoppingCart, Sun, X } from "lucide-react";
import { useShop } from "@/lib/shop";
import { usePrefs, type Lang } from "@/lib/prefs";
import logoAsset from "@/assets/te-logo.png.asset.json";
import { useState } from "react";
const nav = [
  { to: "/", k: "home" },
  { to: "/haqqimizda", k: "about" },
  { to: "/mehsullar", k: "products" },
  { to: "/kalkulyator", k: "calc" },
] as const;
const langs: { v: Lang; l: string }[] = [{ v: "az", l: "AZ" }, { v: "en", l: "ENG" }, { v: "ru", l: "RU" }, { v: "tr", l: "TR" }];
export function Header() {
  const [open, setOpen] = useState(false);
  const { fav, cart } = useShop();
  const { t, lang, setLang, theme, toggleTheme } = usePrefs();
  const badge = (n: number) => n > 0 ? <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-destructive px-1 text-xs font-bold text-destructive-foreground">{n}</span> : null;
  const linkCls = "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground";
  const active = { className: "rounded-md px-3 py-2 text-sm font-medium bg-secondary/70 text-foreground" };
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/40 backdrop-blur-md">
      <div className="mx-auto flex min-h-24 max-w-7xl items-center justify-between gap-2 px-4 py-5">
        <Link to="/" className="flex min-w-0 items-center gap-2">
          <img src={logoAsset.url} alt="Ticaret Electronics" className="h-10 w-auto shrink-0" />
          <span className="hidden font-display text-xl font-bold sm:inline">Ticaret Electronics</span>
        </Link>
        <nav className="hidden gap-1 lg:flex">
          {nav.map((n) => <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className={linkCls} activeProps={active}>{t(n.k)}</Link>)}
        </nav>
        <div className="flex items-center gap-1">
          <select aria-label="Dil" value={lang} onChange={(e) => setLang(e.target.value as Lang)} className="rounded-md border border-border bg-background/60 px-2 py-1.5 text-sm">
            {langs.map((l) => <option key={l.v} value={l.v}>{l.l}</option>)}
          </select>
          <button aria-label="Rejim" onClick={toggleTheme} className="rounded-md p-2 hover:bg-secondary">{theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}</button>
          <Link to="/favoriler" aria-label="Favorilər" className="relative rounded-md p-2 hover:bg-secondary"><Heart className="h-5 w-5" />{badge(fav.length)}</Link>
          <Link to="/sebet" aria-label="Səbət" className="relative rounded-md p-2 hover:bg-secondary"><ShoppingCart className="h-5 w-5" />{badge(cart.length)}</Link>
          <Link to="/admin" className="ml-1 hidden rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 lg:inline-block">{t("login")}</Link>
          <button aria-label="Menyu" onClick={() => setOpen(!open)} className="rounded-md border border-border p-2 lg:hidden">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-border bg-background/95 px-4 py-3 lg:hidden">
          {nav.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }} className={linkCls} activeProps={active}>{t(n.k)}</Link>)}
          <Link to="/admin" onClick={() => setOpen(false)} className="mt-2 rounded-md bg-primary px-4 py-2 text-center text-sm font-semibold text-primary-foreground">{t("login")}</Link>
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  const { t } = usePrefs();
  return (
    <footer className="mt-20 border-t border-border py-10 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 text-center">
        <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" />{t("address")}</p>
        <a href="tel:+994513624794" className="flex items-center gap-2 hover:text-foreground"><Phone className="h-4 w-4 text-primary" />{t("phone")}: +994 51 362 47 94</a>
        <p>© 2026 Ticaret Electronics</p>
      </div>
    </footer>
  );
}
