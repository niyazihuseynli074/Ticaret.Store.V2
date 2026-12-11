import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { azn, categories } from "@/data/products";
import { reloadCatalog, useCatalog } from "@/lib/catalog";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [
    { title: "Admin — Ticaret Electronics" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: Admin,
});

const field = "mt-1 w-full rounded-lg border border-input bg-background px-4 py-3 outline-hidden focus:border-primary";

function Admin() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) { setIsAdmin(null); return; }
    supabase.rpc("has_role", { _user_id: session.user.id, _role: "admin" }).then(({ data }) => setIsAdmin(!!data));
  }, [session]);

  if (!ready) return <div className="py-20" />;
  if (!session) return <Login />;
  if (isAdmin === null) return <div className="py-20" />;
  if (!isAdmin) return (
    <div className="mx-auto max-w-sm px-4 py-20 text-center">
      <p>Bu hesabın admin icazəsi yoxdur.</p>
      <button onClick={() => supabase.auth.signOut()} className="mt-4 rounded-md border border-border px-4 py-2">Çıxış</button>
    </div>
  );
  return <Panel />;
}

function Login() {
  const { t } = usePrefs();
  const [email, setEmail] = useState(""); const [pw, setPw] = useState("");
  const [msg, setMsg] = useState(""); const [canSignUp, setCanSignUp] = useState(false); const [busy, setBusy] = useState(false);

  async function signIn(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg("");
    const { error } = await supabase.auth.signInWithPassword({ email, password: pw });
    setBusy(false);
    if (error) {
      setMsg(error.message.includes("not confirmed") ? "E-poçtunuzu təsdiqləyin: gələn məktubdakı linkə basın." : "E-poçt və ya şifrə yanlışdır.");
      setCanSignUp(true);
    }
  }
  async function signUp() {
    setBusy(true); setMsg("");
    const { error } = await supabase.auth.signUp({ email, password: pw, options: { emailRedirectTo: `${window.location.origin}/admin` } });
    setBusy(false);
    setMsg(error ? "Hesab yaradılmadı: " + error.message : "Hesab yaradıldı. E-poçtunuza gələn təsdiq linkinə basın, sonra burada daxil olun.");
  }

  return (
    <div className="mx-auto max-w-sm px-4 py-20">
      <h1 className="font-display text-3xl font-bold">{t("adminLogin")}</h1>
      <form onSubmit={signIn} className="mt-8 space-y-4 rounded-xl border border-border bg-card p-6">
        <label className="block text-sm">E-poçt<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={field} /></label>
        <label className="block text-sm">{t("password")}<input type="password" required minLength={6} value={pw} onChange={(e) => setPw(e.target.value)} className={field} /></label>
        {msg && <p className="text-sm text-destructive">{msg}</p>}
        <button disabled={busy} className="w-full rounded-md bg-primary py-3 font-semibold text-primary-foreground disabled:opacity-60">{t("login")}</button>
        {canSignUp && <button type="button" disabled={busy} onClick={signUp} className="w-full rounded-md border border-border py-3 text-sm">İlk dəfədirsə: hesab yarat</button>}
      </form>
    </div>
  );
}

const empty = { name: "", category: categories[0] ?? "Telefon", price: "", description: "", ram: "", storage: "", battery: "", screen: "", hz: "", nits: "", nfc: false };

function Panel() {
  const { cat } = usePrefs();
  const all = useCatalog();
  const mine = all.filter((p) => typeof p.id === "string");
  const [f, setF] = useState(empty);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState("");
  const specsOn = f.category === "Telefon" || f.category === "Planşet";
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const num = (v: string) => (v.trim() === "" ? null : Number(v.replace(",", ".")));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!file) { setMsg("Şəkil seçin."); return; }
    setBusy(true); setMsg("");
    try {
      const path = `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9.]/g, "_")}`;
      const up = await supabase.storage.from("product-images").upload(path, file, { contentType: file.type });
      if (up.error) throw up.error;
      const signed = await supabase.storage.from("product-images").createSignedUrl(path, 60 * 60 * 24 * 365 * 20);
      if (signed.error) throw signed.error;
      const { error } = await supabase.from("store_products").insert({
        name: f.name.trim(), category: f.category, price: Number(f.price), image_url: signed.data.signedUrl,
        description: f.description.trim() || null,
        ...(specsOn ? { ram_gb: num(f.ram), storage_gb: num(f.storage), battery_mah: num(f.battery), screen_inches: num(f.screen), refresh_hz: num(f.hz), brightness_nits: num(f.nits), nfc: f.nfc } : {}),
      });
      if (error) throw error;
      await reloadCatalog();
      setF(empty); setFile(null); (e.target as HTMLFormElement).reset();
      setMsg("Məhsul əlavə olundu və saytda görünür.");
    } catch (err) {
      setMsg("Xəta: " + (err instanceof Error ? err.message : "yadda saxlanmadı"));
    } finally { setBusy(false); }
  }

  async function remove(id: string) {
    if (!confirm("Bu məhsul silinsin?")) return;
    await supabase.from("store_products").delete().eq("id", id);
    await reloadCatalog();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-bold">Admin Panel</h1>
        <button onClick={() => supabase.auth.signOut()} className="rounded-md border border-border px-4 py-2">Çıxış</button>
      </div>

      <form onSubmit={save} className="mt-8 grid gap-4 rounded-xl border border-border bg-card p-6 sm:grid-cols-2">
        <h2 className="text-xl font-bold sm:col-span-2">Yeni məhsul əlavə et</h2>
        <label className="block text-sm">Ad<input required value={f.name} onChange={set("name")} className={field} /></label>
        <label className="block text-sm">Kateqoriya
          <select value={f.category} onChange={set("category")} className={field}>{categories.map((c) => <option key={c} value={c}>{cat(c)}</option>)}</select>
        </label>
        <label className="block text-sm">Qiymət (₼)<input required type="number" min={0} step="0.01" value={f.price} onChange={set("price")} className={field} /></label>
        <label className="block text-sm">Şəkil<input required type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className={field} /></label>
        <label className="block text-sm sm:col-span-2">Təsvir<textarea rows={4} value={f.description} onChange={set("description")} className={field} /></label>
        {specsOn && (
          <fieldset className="grid gap-4 sm:col-span-2 sm:grid-cols-3">
            <legend className="mb-2 font-semibold">Texniki xüsusiyyətlər</legend>
            <label className="block text-sm">RAM (GB)<input type="number" value={f.ram} onChange={set("ram")} className={field} /></label>
            <label className="block text-sm">Yaddaş (GB)<input type="number" value={f.storage} onChange={set("storage")} className={field} /></label>
            <label className="block text-sm">Batareya (mAh)<input type="number" value={f.battery} onChange={set("battery")} className={field} /></label>
            <label className="block text-sm">Ekran (düym)<input inputMode="decimal" value={f.screen} onChange={set("screen")} className={field} /></label>
            <label className="block text-sm">Ekran tezliyi (Hz)<input type="number" value={f.hz} onChange={set("hz")} className={field} /></label>
            <label className="block text-sm">Parlaqlıq (nits)<input type="number" value={f.nits} onChange={set("nits")} className={field} /></label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.nfc} onChange={(e) => setF({ ...f, nfc: e.target.checked })} />NFC var</label>
          </fieldset>
        )}
        {msg && <p className="text-sm sm:col-span-2">{msg}</p>}
        <button disabled={busy} className="rounded-md bg-primary py-3 font-semibold text-primary-foreground disabled:opacity-60 sm:col-span-2">{busy ? "Yüklənir..." : "Əlavə et"}</button>
      </form>

      <h2 className="mt-10 text-xl font-bold">Əlavə etdiyiniz məhsullar ({mine.length})</h2>
      <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full text-left text-sm">
          <tbody>
            {mine.map((p) => (
              <tr key={p.id} className="border-t border-border first:border-t-0">
                <td className="p-3"><img src={p.image} alt="" className="h-12 w-12 rounded object-cover" /></td>
                <td className="p-3">{p.name}</td><td className="p-3">{cat(p.category)}</td><td className="p-3">{azn(p.price)}</td>
                <td className="p-3 text-right"><button aria-label="Sil" onClick={() => remove(String(p.id))} className="rounded-md p-2 hover:bg-secondary"><Trash2 className="h-4 w-4" /></button></td>
              </tr>
            ))}
            {mine.length === 0 && <tr><td className="p-4 text-muted-foreground">Hələ məhsul əlavə edilməyib.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
