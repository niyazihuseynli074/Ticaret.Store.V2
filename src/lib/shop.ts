type Id = number | string;
import { useSyncExternalStore } from "react";
type State = { fav: Id[]; cart: Id[] };
let state: State = { fav: [], cart: [] };
let loaded = false;
const subs = new Set<() => void>();
function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try { state = { fav: [], cart: [], ...JSON.parse(localStorage.getItem("te-shop") || "{}") }; } catch {}
}
function set(s: State) { state = s; localStorage.setItem("te-shop", JSON.stringify(s)); subs.forEach((f) => f()); }
const empty: State = { fav: [], cart: [] };
export function useShop() {
  const s = useSyncExternalStore((f) => { load(); subs.add(f); f(); return () => subs.delete(f); }, () => state, () => empty);
  return {
    ...s,
    toggleFav: (id: Id) => set({ ...state, fav: state.fav.includes(id) ? state.fav.filter((x) => x !== id) : [...state.fav, id] }),
    addCart: (id: Id) => set({ ...state, cart: [...state.cart, id] }),
    removeCart: (id: Id) => { const i = state.cart.indexOf(id); if (i >= 0) set({ ...state, cart: state.cart.filter((_, j) => j !== i) }); },
  };
}
