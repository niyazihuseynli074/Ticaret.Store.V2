import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/haqqimizda")({
  head: () => ({ meta: [
    { title: "Haqqımızda — Ticaret Electronics" },
    { name: "description", content: "Ticaret Electronics haqqında məlumat." },
    { property: "og:title", content: "Haqqımızda — Ticaret Electronics" },
    { property: "og:description", content: "Ticaret Electronics haqqında məlumat." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (
    <div className="mx-auto max-w-3xl px-4 py-20">
      <h1 className="font-display text-4xl font-bold">Haqqımızda</h1>
      <p className="mt-6 text-lg text-muted-foreground">Ticaret Electronics müştərilərinə orijinal və zəmanətli elektronika məhsulları təqdim edir. Kompüterlərdən ağıllı saatlara qədər geniş çeşid, sərfəli qiymətlər və rahat kredit imkanları ilə xidmətinizdəyik.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[["20+", "Məhsul"], ["6", "Kateqoriya"], ["100%", "Orijinal"]].map(([a, b]) => (
          <div key={b} className="rounded-xl border border-border bg-card p-6 text-center"><p className="text-3xl font-bold text-foreground">{a}</p><p className="text-muted-foreground">{b}</p></div>
        ))}
      </div>
    </div>
  ),
});
