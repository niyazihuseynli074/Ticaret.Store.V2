import { useState } from "react";
import { azn, type Product } from "@/data/products";
export function ProductCard({ p }: { p: Product }) {
  const [src, setSrc] = useState(p.image);
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-glow">
      <img src={src} alt={p.name} loading="eager" decoding="async" width={600} height={450}
        onError={() => setSrc(`https://picsum.photos/seed/ticaret${p.id}/600/450`)}
        className="aspect-[4/3] w-full bg-secondary object-cover" />
      <div className="p-4">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{p.category}</p>
        <h3 className="mt-1 font-semibold">{p.name}</h3>
        <p className="mt-2 text-lg font-bold">{azn(p.price)}</p>
      </div>
    </div>
  );
}
