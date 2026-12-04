import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/data/products";
import { usePrefs } from "@/lib/prefs";
export const Route = createFileRoute("/haqqimizda")({
  head: () => ({ meta: [
    { title: "Haqqımızda — Ticaret Electronics" },
    { name: "description", content: "Ticaret Electronics haqqında məlumat." },
    { property: "og:title", content: "Haqqımızda — Ticaret Electronics" },
    { property: "og:description", content: "Ticaret Electronics haqqında məlumat." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: About,
});
function About() {
  const { t } = usePrefs();
  return (
    <div className="mx-auto max-w-3xl px-4 py-20">
      <h1 className="font-display text-4xl font-bold">{t("about")}</h1>
      <p className="mt-6 text-lg text-muted-foreground">{t("aboutText")}</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[[`${products.length}`, t("statProducts")], ["6", t("statCats")], ["100%", t("statOrig")]].map(([a, b]) => (
          <div key={b} className="rounded-xl border border-border bg-card p-6 text-center"><p className="text-3xl font-bold text-foreground">{a}</p><p className="text-muted-foreground">{b}</p></div>
        ))}
      </div>
    </div>
  );
}
