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

const langs: { v: Lang; l: string }[] = [
  { v: "az", l: "AZ" },
  { v: "en", l: "ENG" },
  { v: "ru", l: "RU" },
  { v: "tr", l: "TR" },
  { v: "de", l: "DE" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { fav, cart } = useShop();
  const { t, lang, setLang, theme, toggleTheme } = usePrefs();

  const badge = (n: number) => n > 0 ? (
    <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-destructive px-1 text-xs font-bold text-destructive-foreground">{n}</span>
  ) : null;

  const linkCls = "border-b-2 border-transparent px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground lg:px-3";
  const active = { className: "border-b-2 border-action px-2 py-2 text-sm font-medium text-foreground lg:px-3" };
  const rowCls = "flex w-full items-center justify-between border-b-2 border-transparent px-4 py-3 text-base font-medium text-muted-foreground hover:bg-secondary/60 hover:text-foreground";

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/40 backdrop-blur-md">
      <div className="mx-auto flex min-h-24 max-w-7xl items-center justify-between gap-2 px-4 py-5">
        <Link to="/" className="flex min-w-0 items-center gap-2">
          <img src={logoAsset.url} alt="Ticaret Electronics" className="h-10 w-auto shrink-0" />
          <span className="hidden font-display text-xl font-bold lg:inline">Ticaret Electronics</span>
        </Link>

        <nav className="hidden gap-0.5 md:flex lg:gap-1">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className={linkCls} activeProps={active}>{t(n.k)}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <select aria-label="Dil" value={lang} onChange={(e) => setLang(e.target.value as Lang)} className="rounded-md border border-border bg-background/60 px-2 py-1.5 text-sm">
            {langs.map((l) => <option key={l.v} value={l.v}>{l.l}</option>)}
          </select>
          <button aria-label="Rejim" onClick={toggleTheme} className="rounded-md p-2 hover:bg-secondary">
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <Link to="/favoriler" aria-label="Favorilər" className="relative rounded-md p-2 hover:bg-secondary">
            <Heart className="h-5 w-5" />{badge(fav.length)}
          </Link>
          <Link to="/sebet" aria-label="Səbət" className="relative rounded-md p-2 hover:bg-secondary">
            <ShoppingCart className="h-5 w-5" />{badge(cart.length)}
          </Link>
          <Link to="/admin" className="ml-1 hidden rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 md:inline-block lg:px-4">{t("login")}</Link>
          <button
            aria-label="Menyu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="rounded-md border border-border p-2 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="min-h-0 overflow-hidden">
          <nav className={`border-t border-border bg-background/95 backdrop-blur-md transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`}>
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-2 py-3">
              {nav.map((n, i) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: true }}
                  className={rowCls}
                  activeProps={{ className: "flex w-full items-center justify-between border-b-2 border-action px-4 py-3 text-base font-medium text-foreground" }}
                  style={{
                    transform: open ? "translateY(0)" : "translateY(-10px)",
                    opacity: open ? 1 : 0,
                    transition: `transform 300ms ease-out ${open ? 60 + i * 45 : 0}ms, opacity 220ms ease-out ${open ? 60 + i * 45 : 0}ms`,
                  }}
                >
                  <span>{t(n.k)}</span>
                  <span className="text-xs text-muted-foreground">{i + 1}</span>
                </Link>
              ))}
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="mt-2 flex w-full items-center justify-center rounded-md bg-primary px-4 py-3 text-center text-base font-semibold text-primary-foreground"
                style={{
                  transform: open ? "translateY(0)" : "translateY(-10px)",
                  opacity: open ? 1 : 0,
                  transition: `transform 300ms ease-out ${open ? 240 : 0}ms, opacity 220ms ease-out ${open ? 240 : 0}ms`,
                }}
              >
                {t("login")}
              </Link>
            </div>
          </nav>
        </div>
      </div>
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
