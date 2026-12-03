import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { azn } from "@/data/products";
export const Route = createFileRoute("/kalkulyator")({
  head: () => ({ meta: [
    { title: "Kredit Kalkulyatoru — Ticaret Electronics" },
    { name: "description", content: "Aylıq ödənişi hesablayın." },
    { property: "og:title", content: "Kredit Kalkulyatoru — Ticaret Electronics" },
    { property: "og:description", content: "Aylıq ödənişi hesablayın." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Calc,
});
const field = "mt-1 w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-primary";
function Calc() {
  const [price, setPrice] = useState(1000);
  const [months, setMonths] = useState(12);
  const [down, setDown] = useState(0);
  const rest = Math.max(price - down, 0);
  const monthly = months > 0 ? rest / months : 0;
  return (
    <div className="mx-auto max-w-lg px-4 py-14">
      <h1 className="font-display text-4xl font-bold">Kalkulyator</h1>
      <div className="mt-8 space-y-5 rounded-xl border border-border bg-card p-6">
        <label className="block text-sm">Məhsul qiyməti (₼)<input type="number" min={0} value={price} onChange={(e) => setPrice(+e.target.value)} className={field} /></label>
        <label className="block text-sm">Aylıq (ay sayı)
          <select value={months} onChange={(e) => setMonths(+e.target.value)} className={field}>{[3, 6, 9, 12, 18, 24].map((m) => <option key={m} value={m}>{m} ay</option>)}</select>
        </label>
        <label className="block text-sm">İlkin ödəniş (₼)<input type="number" min={0} value={down} onChange={(e) => setDown(+e.target.value)} className={field} /></label>
        <div className="rounded-lg bg-secondary p-4">
          <p className="text-sm text-muted-foreground">Aylıq ödəniş</p><p className="text-2xl font-bold text-foreground">{azn(monthly)}</p>
        </div>
        <div className="rounded-lg bg-secondary p-4">
          <p className="text-sm text-muted-foreground">Ümumi məbləğ</p><p className="text-2xl font-bold">{azn(price)}</p>
        </div>
      </div>
    </div>
  );
}
