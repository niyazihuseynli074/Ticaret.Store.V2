import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { azn, products } from "@/data/products";
import { usePrefs } from "@/lib/prefs";
export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [
    { title: "Admin Daxil ol — Ticaret Electronics" },
    { name: "description", content: "Admin paneli girişi." },
    { property: "og:title", content: "Admin — Ticaret Electronics" },
    { property: "og:description", content: "Admin paneli girişi." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Admin,
});
const field = "mt-1 w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-primary";
function Admin() {
  const { t, cat } = usePrefs();
  const [u, setU] = useState(""); const [p, setP] = useState("");
  const [ok, setOk] = useState(false); const [err, setErr] = useState("");
  if (ok) return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <div className="flex items-center justify-between"><h1 className="font-display text-3xl font-bold">Admin Panel</h1><button onClick={() => setOk(false)} className="rounded-md border border-border px-4 py-2">{t("logout")}</button></div>
      <table className="mt-8 w-full overflow-hidden rounded-xl border border-border bg-card text-left text-sm">
        <thead className="bg-secondary"><tr><th className="p-3">#</th><th className="p-3">{t("colName")}</th><th className="p-3">{t("colCat")}</th><th className="p-3">{t("colPrice")}</th></tr></thead>
        <tbody>{products.map((x) => <tr key={x.id} className="border-t border-border"><td className="p-3">{x.id}</td><td className="p-3">{x.name}</td><td className="p-3">{cat(x.category)}</td><td className="p-3">{azn(x.price)}</td></tr>)}</tbody>
      </table>
    </div>
  );
  return (
    <div className="mx-auto max-w-sm px-4 py-20">
      <h1 className="font-display text-3xl font-bold">{t("adminLogin")}</h1>
      <form onSubmit={(e) => { e.preventDefault(); if (u === "admin" && p === "admin123") setOk(true); else setErr(t("loginErr")); }} className="mt-8 space-y-4 rounded-xl border border-border bg-card p-6">
        <label className="block text-sm">{t("username")}<input value={u} onChange={(e) => setU(e.target.value)} className={field} /></label>
        <label className="block text-sm">{t("password")}<input type="password" value={p} onChange={(e) => setP(e.target.value)} className={field} /></label>
        {err && <p className="text-sm text-destructive">{err}</p>}
        <button className="w-full rounded-md bg-primary py-3 font-semibold text-primary-foreground">{t("login")}</button>
      </form>
    </div>
  );
}
