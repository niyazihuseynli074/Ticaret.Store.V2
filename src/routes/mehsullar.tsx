import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { categories, products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
export const Route = createFileRoute("/mehsullar")({
  head: () => ({ meta: [
    { title: "Məhsullar — Ticaret Electronics" },
    { name: "description", content: "Bütün məhsullar və axtarış." },
    { property: "og:title", content: "Məhsullar — Ticaret Electronics" },
    { property: "og:description", content: "Bütün məhsullar və axtarış." },
  ] }),
  component: Products,
});
function Products() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Hamısı");
  const list = products.filter((p) => (cat === "Hamısı" || p.category === cat) && (p.name + p.category).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <h1 className="font-display text-4xl font-bold">Məhsullar</h1>
      <div className="relative mt-6">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Məhsul axtar..." className="w-full rounded-lg border border-input bg-card py-3 pl-10 pr-4 outline-none focus:border-primary" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {["Hamısı", ...categories].map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-1.5 text-sm ${cat === c ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>{c}</button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      {list.length === 0 && <p className="mt-10 text-center text-muted-foreground">Heç bir məhsul tapılmadı.</p>}
    </div>
  );
}
