import { azn, type Product } from "@/data/products";
export function ProductCard({ p }: { p: Product }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-glow">
      <img src={p.image} alt={p.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
      <div className="p-4">
        <p className="text-xs uppercase tracking-wider text-primary">{p.category}</p>
        <h3 className="mt-1 font-semibold">{p.name}</h3>
        <p className="mt-2 text-lg font-bold">{azn(p.price)}</p>
      </div>
    </div>
  );
}
