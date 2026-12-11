import { createFileRoute } from "@tanstack/react-router";
import { useCatalog } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { useShop } from "@/lib/shop";
import { usePrefs } from "@/lib/prefs";
export const Route = createFileRoute("/favoriler")({
  head: () => ({ meta: [
    { title: "Favorilər — Ticaret Electronics" },
    { name: "description", content: "Bəyəndiyiniz məhsullar." },
    { property: "og:title", content: "Favorilər — Ticaret Electronics" },
    { property: "og:description", content: "Bəyəndiyiniz məhsullar." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Page,
});
function Page() {
  const products = useCatalog();
  const { fav } = useShop();
  const { t } = usePrefs();
  const list = products.filter((p) => fav.includes(p.id));
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="font-display text-4xl font-bold">{t("favs")}</h1>
      {list.length === 0 ? <p className="mt-6 text-muted-foreground">{t("favEmpty")}</p> :
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>}
    </div>
  );
}
