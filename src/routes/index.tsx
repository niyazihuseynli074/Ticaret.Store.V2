import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { categories, products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import computer from "@/assets/hero-computer.jpg";
import camera from "@/assets/hero-camera.jpg";
import keyboard from "@/assets/hero-keyboard.jpg";
import tablet from "@/assets/hero-tablet.jpg";
import phone from "@/assets/hero-phone.jpg";
const slides = [computer, camera, keyboard, tablet, phone];
const plural: Record<string, string> = { Kompüter: "Kompüterlər", Telefon: "Telefonlar", Tablet: "Planşetlər", Klaviatura: "Klaviaturalar", Kamera: "Kameralar", Saat: "Saatlar" };
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Ticaret Electronics — Ana Səhifə" },
    { name: "description", content: "Kompüter, telefon, planşet, klaviatura, kamera və saatlar." },
    { property: "og:title", content: "Ticaret Electronics" },
    { property: "og:description", content: "Ən yaxşı elektronika məhsulları bir yerdə." },
  ] }),
  component: Index,
});
function Index() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % slides.length), 4000); return () => clearInterval(t); }, []);
  return (
    <div>
      <section className="relative overflow-hidden">
        {slides.map((s, k) => (
          <img key={s} src={s} alt="" width={1600} height={800} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`} />
        ))}
        <div className="absolute inset-0 bg-background/60" />
        <div className="relative mx-auto max-w-7xl px-4 py-28">
          <h1 className="text-4xl font-bold md:text-6xl">Texnologiyanın ən yaxşısı</h1>
          <p className="mt-4 max-w-xl text-lg text-foreground/80">Ticaret Electronics-də kompüter, telefon, planşet, klaviatura, kamera və saatlar — sərfəli kredit şərtləri ilə.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/mehsullar" className="rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground">Məhsullara bax</Link>
            <Link to="/kalkulyator" className="rounded-md border border-border px-6 py-3 font-semibold">Kredit hesabla</Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pt-14">
        <h2 className="font-display text-3xl font-bold">Məhsullar</h2>
        {categories.map((c) => (
          <div key={c} className="pt-10">
            <h3 className="mb-6 text-xl font-bold">{plural[c] ?? c}</h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.filter((p) => p.category === c).map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
