import { ArrowUpRight, Heart, ShoppingCart } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { azn, type Product } from "@/data/products";
import { useShop } from "@/lib/shop";
import { usePrefs } from "@/lib/prefs";
export function ProductCard({ p }: { p: Product }) {
  const { fav, cart, toggleFav, addCart } = useShop();
  const { cat, t } = usePrefs();
  const isFav = fav.includes(p.id);
  const inCart = cart.includes(p.id);
  const btn = "grid h-9 w-9 place-items-center rounded-full border border-border bg-background/80 backdrop-blur transition hover:scale-110";
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-glow">
      <div className="absolute right-3 top-3 z-10 flex gap-2">
        <button aria-label="Favorilərə əlavə et" onClick={() => toggleFav(p.id)} className={btn}>
          <Heart className={`h-4 w-4 ${isFav ? "fill-destructive text-destructive" : ""}`} />
        </button>
        <button aria-label="Səbətə əlavə et" onClick={() => addCart(p.id)} className={btn}>
          <ShoppingCart className={`h-4 w-4 ${inCart ? "text-primary" : ""}`} />
        </button>
      </div>
      <img src={p.image} alt={p.name} loading="lazy" decoding="async" width={800} height={600}
        className="aspect-square w-full bg-secondary object-contain p-3" />
      <div className="p-3 sm:p-4">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{cat(p.category)}</p>
        <h3 className="mt-1 text-sm font-semibold sm:text-base">{p.name}</h3>
        <p className="mt-2 text-lg font-bold">{azn(p.price)}</p>
        <Button asChild variant="outline" className="mt-4 w-full gap-1 px-2 text-xs sm:text-sm">
          <Link to="/mehsullar/$productId" params={{ productId: String(p.id) }}>{t("details")}<ArrowUpRight /></Link>
        </Button>
      </div>
    </div>
  );
}
