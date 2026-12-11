import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { categories } from "@/data/products";
import { useCatalog } from "@/lib/catalog";
import { ProductGrid } from "@/components/ProductGrid";
import { usePrefs } from "@/lib/prefs";
import computer from "@/assets/hero-computer.jpg";
import camera from "@/assets/hero-camera.jpg";
import keyboard from "@/assets/hero-keyboard.jpg";
import tablet from "@/assets/hero-tablet.jpg";
import phone from "@/assets/hero-phone.jpg";
const slides = [computer, camera, keyboard, tablet, phone];
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Ticaret Electronics — Ana Səhifə" },
    { name: "description", content: "Kompüter, telefon, planşet, klaviatura, kamera və saatlar." },
    { property: "og:title", content: "Ticaret Electronics" },
    { property: "og:description", content: "Ən yaxşı elektronika məhsulları bir yerdə." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});
function Index() {
  const products = useCatalog();
  const [i, setI] = useState(0);
  const { t, cat: cl } = usePrefs();
  const [cat, setCat] = useState<string>("Hamısı");
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % slides.length), 4000); return () => clearInterval(t); }, []);
  const list = cat === "Hamısı" ? products : products.filter((p) => p.category === cat);
  return (
    <div>
      <section className="relative overflow-hidden">
        {slides.map((s, k) => (
          <img key={s} src={s} alt="" width={1600} height={800} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`} />
        ))}
        <div className="absolute inset-0 bg-hero-overlay/60" />
        <div className="relative mx-auto max-w-7xl px-4 py-28 text-hero-foreground">
          <h1 className="text-4xl font-bold md:text-6xl">{t("heroTitle")}</h1>
          <p className="mt-4 max-w-xl text-lg text-hero-foreground/90">{t("heroText")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/mehsullar" className="rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground">{t("seeProducts")}</Link>
            <Link to="/kalkulyator" className="rounded-md border border-hero-border px-6 py-3 font-semibold">{t("credit")}</Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pt-14">
        <h2 className="font-display text-3xl font-bold">{t("products")}</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          <button onClick={() => setCat("Hamısı")} aria-pressed={cat === "Hamısı"}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${cat === "Hamısı" ? "bg-primary text-primary-foreground" : "border border-border bg-secondary text-secondary-foreground hover:border-primary/60"}`}>
            {t("all")}
          </button>
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${cat === c ? "bg-primary text-primary-foreground" : "border border-border bg-secondary text-secondary-foreground hover:border-primary/60"}`}>
              {cl(c)}
            </button>
          ))}
        </div>
        <h3 className="mt-10 font-display text-2xl font-bold">{cat === "Hamısı" ? t("allProducts") : cl(cat, true)}</h3>
        <ProductGrid key={cat} list={list} />
      </section>
    </div>
  );
}
