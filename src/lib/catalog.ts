import { useEffect, useSyncExternalStore } from "react";
import { supabase } from "@/integrations/supabase/client";
import { products as staticProducts, type Product } from "@/data/products";
import type { Database } from "@/integrations/supabase/types";

type Row = Database["public"]["Tables"]["store_products"]["Row"];

export function rowToProduct(r: Row): Product {
  const hasSpecs = r.ram_gb != null || r.battery_mah != null || r.screen_inches != null;
  return {
    id: r.id,
    name: r.name,
    category: r.category,
    price: Number(r.price),
    image: r.image_url,
    description: r.description ?? undefined,
    specs: hasSpecs && (r.category === "Telefon" || r.category === "Planşet") ? {
      ramGb: r.ram_gb ?? 0, storageGb: r.storage_gb ?? 0, batteryMah: r.battery_mah ?? 0,
      screenInches: Number(r.screen_inches ?? 0), nfc: !!r.nfc,
      brightnessNits: r.brightness_nits ?? 0, refreshRateHz: r.refresh_hz ?? 0,
    } : undefined,
  };
}

let added: Product[] = [];
let loaded = false;
let loading: Promise<void> | null = null;
const subs = new Set<() => void>();
let snapshot: Product[] = staticProducts;

export async function reloadCatalog() {
  const { data } = await supabase.from("store_products").select("*").order("created_at", { ascending: false });
  added = (data ?? []).map(rowToProduct);
  loaded = true;
  snapshot = [...added, ...staticProducts];
  subs.forEach((f) => f());
}

export function useCatalog() {
  useEffect(() => { if (!loading) loading = reloadCatalog(); }, []);
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => snapshot, () => staticProducts);
}

export function useCatalogLoaded() {
  useCatalog();
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => loaded, () => false);
}
