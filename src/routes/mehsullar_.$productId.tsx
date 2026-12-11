import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Heart, Phone, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { azn } from "@/data/products";
import { findProduct, productDescription } from "@/data/product-details";
import { phoneSpecs } from "@/data/phone-specs";
import { usePrefs } from "@/lib/prefs";
import { useShop } from "@/lib/shop";
import { useCatalog, useCatalogLoaded } from "@/lib/catalog";

export const Route = createFileRoute("/mehsullar_/$productId")({
  beforeLoad: ({ params }) => {
    if (/^\d+$/.test(params.productId) && !findProduct(params.productId)) throw notFound();
  },
  head: ({ params }) => {
    const product = findProduct(params.productId);
    const title = product ? `${product.name} — Ticaret Electronics` : "Məhsul tapılmadı — Ticaret Electronics";
    const description = product ? productDescription(product)[0] ?? product.name : "Axtardığınız məhsul kataloqda yoxdur.";
    return { meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(!product ? [{ name: "robots", content: "noindex" }] : []),
    ] };
  },
  component: ProductDetails,
  notFoundComponent: NotFound,
});

function NotFound() {
  const { t } = usePrefs();
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="text-3xl font-bold">{t("notFound")}</h1>
      <Button asChild variant="outline" className="mt-6"><Link to="/mehsullar"><ArrowLeft />{t("backToProducts")}</Link></Button>
    </div>
  );
}

function ProductDetails() {
  const { productId } = Route.useParams();
  const catalog = useCatalog();
  const loaded = useCatalogLoaded();
  const product = catalog.find((p) => String(p.id) === productId);
  const { t, cat, lang } = usePrefs();
  const { fav, cart, addCart, toggleFav } = useShop();
  if (!product) return loaded ? <NotFound /> : <div className="mx-auto max-w-7xl px-4 py-16" />;
  const inCart = cart.includes(product.id);
  const favorite = fav.includes(product.id);
  const specifications = phoneSpecs(product);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <Button asChild variant="ghost" className="mb-6 px-0"><Link to="/mehsullar"><ArrowLeft />{t("products")}</Link></Button>
      <div className="grid items-start gap-8 md:grid-cols-2 md:gap-12">
        <img src={product.image} alt={product.name} width={800} height={600} className="aspect-square w-full rounded-lg bg-secondary object-cover" />
        <div className="min-w-0 md:pt-6">
          {specifications && (
            <section aria-labelledby="phone-specifications" className="mb-6">
              <h2 id="phone-specifications" className="font-display text-xl font-bold">{t("specsTitle")}</h2>
              <dl className="mt-4 flex flex-wrap gap-3">
                {[
                  { label: t("ram"), value: `${specifications.ramGb} GB` },
                  { label: t("storage"), value: `${specifications.storageGb} GB` },
                  { label: t("battery"), value: `${specifications.batteryMah} mAh` },
                  { label: t("screen"), value: `${String(specifications.screenInches).replace(".", lang === "en" ? "." : ",")}″` },
                  { label: t("refreshRate"), value: `${specifications.refreshRateHz} Hz` },
                  { label: t("nfc"), value: t(specifications.nfc ? "yes" : "no") },
                  { label: t("brightness"), value: `${specifications.brightnessNits} nits` },
                ].map((spec) => (
                  <div key={spec.label} className="min-w-32 flex-1 rounded-lg border border-border bg-card px-4 py-3">
                    <dt className="text-xs text-muted-foreground">{spec.label}</dt>
                    <dd className="mt-1 font-semibold">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          <p className="text-sm text-muted-foreground">{cat(product.category)}</p>
          <h1 className="mt-3 break-words font-display text-3xl font-bold sm:text-4xl">{product.name}</h1>
          <p className="mt-6 text-3xl font-bold">{azn(product.price)}</p>
          <p lang={lang} className="mt-6 text-base leading-8 text-muted-foreground">{productDescription(product, lang)[0]}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button onClick={() => addCart(product.id)} className="max-w-full"><ShoppingCart />{inCart ? t("inCart") : t("addToCart")}</Button>
            <Button variant="outline" size="icon" aria-label="Favorilər" aria-pressed={favorite} onClick={() => toggleFav(product.id)}><Heart className={favorite ? "fill-destructive text-destructive" : ""} /></Button>
          </div>
          <Button asChild variant="link" className="mt-4 px-0"><a href="tel:+994513624794"><Phone />+994 51 362 47 94</a></Button>
        </div>
      </div>
      <section className="mt-12 border-t border-border pt-8 sm:mt-16">
        <h2 className="font-display text-2xl font-bold">{t("aboutProduct")}</h2>
        <div lang={lang} className="mt-6 max-w-4xl space-y-6 text-base leading-8 text-muted-foreground">
          {productDescription(product, lang).slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>
    </div>
  );
}