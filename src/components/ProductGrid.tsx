import { useState } from "react";
import type { Product } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { usePrefs } from "@/lib/prefs";
export const STEP = 4;
export function ProductGrid({ list }: { list: Product[] }) {
  const { t } = usePrefs();
  const [n, setN] = useState(8);
  return (
    <>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">{list.slice(0, n).map((p) => <ProductCard key={p.id} p={p} />)}</div>
      {n < list.length && (
        <div className="mt-8 text-center">
          <button onClick={() => setN(n + STEP)} className="rounded-md border border-primary px-6 py-3 font-semibold text-primary hover:bg-primary hover:text-primary-foreground">{t("more")}</button>
        </div>
      )}
    </>
  );
}
