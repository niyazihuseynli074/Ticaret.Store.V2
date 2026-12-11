import { createFileRoute } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { azn } from "@/data/products";
import { useCatalog } from "@/lib/catalog";
import { useShop } from "@/lib/shop";
import { usePrefs } from "@/lib/prefs";
export const Route = createFileRoute("/sebet")({
  head: () => ({ meta: [
    { title: "Səbət — Ticaret Electronics" },
    { name: "description", content: "Səbətinizdəki məhsullar." },
    { property: "og:title", content: "Səbət — Ticaret Electronics" },
    { property: "og:description", content: "Səbətinizdəki məhsullar." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Page,
});
function Page() {
  const products = useCatalog();
  const { cart, removeCart } = useShop();
  const { t } = usePrefs();
  const items = products.map((p) => ({ p, q: cart.filter((x) => x === p.id).length })).filter((i) => i.q > 0);
  const total = items.reduce((s, i) => s + i.p.price * i.q, 0);
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl font-bold">{t("cart")}</h1>
      {items.length === 0 ? <p className="mt-6 text-muted-foreground">{t("cartEmpty")}</p> : <>
        <div className="mt-8 space-y-3">{items.map(({ p, q }) => (
          <div key={p.id} className="flex items-center gap-4 rounded-xl border border-border bg-card p-3">
            <img src={p.image} alt={p.name} className="h-16 w-20 rounded-md object-contain bg-secondary" />
            <div className="flex-1"><p className="font-semibold">{p.name}</p><p className="text-sm text-muted-foreground">{q} × {azn(p.price)}</p></div>
            <button aria-label={t("remove")} onClick={() => removeCart(p.id)} className="rounded-md p-2 hover:bg-secondary"><Trash2 className="h-4 w-4" /></button>
          </div>))}
        </div>
        <p className="mt-6 text-right text-2xl font-bold">{t("total")}: {azn(total)}</p>
      </>}
    </div>
  );
}
