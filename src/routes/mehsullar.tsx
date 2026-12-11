import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { categories } from "@/data/products";
import { useCatalog } from "@/lib/catalog";
import { ProductGrid } from "@/components/ProductGrid";
import { usePrefs } from "@/lib/prefs";
export const Route = createFileRoute("/mehsullar")({
  head: () => ({ meta: [
    { title: "Məhsullar — Ticaret Electronics" },
    { name: "description", content: "Telefonlar, planşetlər, kompüterlər, kameralar, klaviaturalar və saatlar." },
    { property: "og:title", content: "Məhsullar — Ticaret Electronics" },
    { property: "og:description", content: "Telefonlar, planşetlər, kompüterlər, kameralar, klaviaturalar və saatlar." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Products,
});
function Products() {
  const products = useCatalog();
  const [q, setQ] = useState("");
  const { t, cat: cl } = usePrefs();
  const [cat, setCat] = useState<string>("Hamısı");
  const searching = q.trim().length > 0;
  const list = searching
    ? products.filter((p) => (p.name + p.category).toLowerCase().includes(q.trim().toLowerCase()))
    : cat === "Hamısı"
      ? products
      : products.filter((p) => p.category === cat);
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <h1 className="font-display text-4xl font-bold">{t("products")}</h1>
      <div className="relative mt-6">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search")} className="w-full rounded-lg border border-input bg-card py-3 pl-10 pr-4 outline-none focus:border-primary" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={() => { setCat("Hamısı"); setQ(""); }} aria-pressed={cat === "Hamısı" && !searching}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${cat === "Hamısı" && !searching ? "bg-primary text-primary-foreground" : "border border-border bg-secondary text-secondary-foreground hover:border-primary/60"}`}>
          {t("all")}
        </button>
        {categories.map((c) => (
          <button key={c} onClick={() => { setCat(c); setQ(""); }} aria-pressed={cat === c && !searching}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${cat === c && !searching ? "bg-primary text-primary-foreground" : "border border-border bg-secondary text-secondary-foreground hover:border-primary/60"}`}>
            {cl(c)}
          </button>
        ))}
      </div>
      <h2 className="mt-10 font-display text-2xl font-bold">{searching ? t("results") : cat === "Hamısı" ? t("allProducts") : cl(cat, true)}</h2>
      <ProductGrid key={cat + q} list={list} />
      {list.length === 0 && <p className="mt-10 text-center text-muted-foreground">{t("none")}</p>}
    </div>
  );
}
