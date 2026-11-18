import { createFileRoute, Link } from "@tanstack/react-router";
import { categories, products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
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
  return (
    <div>
      <section className="bg-hero">
        <div className="mx-auto max-w-7xl px-4 py-24">
          <h1 className="font-display text-5xl font-bold md:text-6xl">Texnologiyanın <span className="text-primary">ən yaxşısı</span></h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">Ticaret Electronics-də kompüter, telefon, planşet, klaviatura, kamera və saatlar — sərfəli kredit şərtləri ilə.</p>
          <div className="mt-8 flex gap-3">
            <Link to="/mehsullar" className="rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground">Məhsullara bax</Link>
            <Link to="/kalkulyator" className="rounded-md border border-border px-6 py-3 font-semibold">Kredit hesabla</Link>
          </div>
        </div>
      </section>
      {categories.map((c) => (
        <section key={c} className="mx-auto max-w-7xl px-4 pt-14">
          <h2 className="mb-6 font-display text-2xl font-bold">{c}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.filter((p) => p.category === c).map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
