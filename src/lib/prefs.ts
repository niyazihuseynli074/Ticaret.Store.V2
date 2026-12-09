import { useSyncExternalStore } from "react";
export type Lang = "az" | "en" | "ru" | "tr";
type P = { lang: Lang; theme: "dark" | "light" };
const def: P = { lang: "az", theme: "dark" };
let st: P = def; let loaded = false;
const subs = new Set<() => void>();
function apply() { document.documentElement.classList.toggle("dark", st.theme === "dark"); document.documentElement.lang = st.lang; }
function load() { if (loaded || typeof window === "undefined") return; loaded = true; try { st = { ...def, ...JSON.parse(localStorage.getItem("te-prefs") || "{}") }; } catch {} apply(); }
function set(p: P) { st = p; localStorage.setItem("te-prefs", JSON.stringify(p)); apply(); subs.forEach((f) => f()); }
const T = {
  home: { az: "Ana Səhifə", en: "Home", ru: "Главная", tr: "Ana Sayfa" },
  about: { az: "Haqqımızda", en: "About", ru: "О нас", tr: "Hakkımızda" },
  products: { az: "Məhsullar", en: "Products", ru: "Товары", tr: "Ürünler" },
  calc: { az: "Kalkulyator", en: "Calculator", ru: "Калькулятор", tr: "Hesaplayıcı" },
  login: { az: "Daxil ol", en: "Sign in", ru: "Войти", tr: "Giriş yap" },
  all: { az: "Hamısı", en: "All", ru: "Все", tr: "Tümü" },
  allProducts: { az: "Bütün məhsullar", en: "All products", ru: "Все товары", tr: "Tüm ürünler" },
  more: { az: "Daha çox göstər", en: "Show more", ru: "Показать ещё", tr: "Daha fazla göster" },
  search: { az: "Məhsul axtar...", en: "Search products...", ru: "Поиск товаров...", tr: "Ürün ara..." },
  results: { az: "Nəticələr", en: "Results", ru: "Результаты", tr: "Sonuçlar" },
  none: { az: "Heç bir məhsul tapılmadı.", en: "No products found.", ru: "Товары не найдены.", tr: "Ürün bulunamadı." },
  heroTitle: { az: "Texnologiyanın ən yaxşısı", en: "The best of technology", ru: "Лучшее из технологий", tr: "Teknolojinin en iyisi" },
  heroText: { az: "Ticaret Electronics-də kompüter, telefon, planşet, klaviatura, kamera və saatlar — sərfəli kredit şərtləri ilə.", en: "Computers, phones, tablets, keyboards, cameras and watches at Ticaret Electronics — with easy credit terms.", ru: "Компьютеры, телефоны, планшеты, клавиатуры, камеры и часы в Ticaret Electronics — на выгодных условиях кредита.", tr: "Ticaret Electronics'te bilgisayar, telefon, tablet, klavye, kamera ve saatler — uygun kredi koşullarıyla." },
  seeProducts: { az: "Məhsullara bax", en: "View products", ru: "Смотреть товары", tr: "Ürünlere bak" },
  credit: { az: "Kredit hesabla", en: "Calculate credit", ru: "Рассчитать кредит", tr: "Kredi hesapla" },
  address: { az: "Azərbaycan, Masallı rayonu, Çaxırlı kəndi", en: "Azerbaijan, Masalli district, Chakhirli village", ru: "Азербайджан, Масаллинский район, село Чахырлы", tr: "Azerbaycan, Masallı ilçesi, Çaxırlı köyü" },
  details: { az: "Ətraflı öyrən", en: "Learn more", ru: "Подробнее", tr: "Daha fazla bilgi" },
  aboutProduct: { az: "Məhsul haqqında", en: "About this product", ru: "О товаре", tr: "Ürün hakkında" },
  addToCart: { az: "Səbətə əlavə et", en: "Add to cart", ru: "В корзину", tr: "Sepete ekle" },
  inCart: { az: "Səbətə əlavə olundu", en: "Added to cart", ru: "Добавлено в корзину", tr: "Sepete eklendi" },
  phone: { az: "Telefon", en: "Phone", ru: "Телефон", tr: "Telefon" },
  price: { az: "Məhsul qiyməti (₼)", en: "Product price (₼)", ru: "Цена товара (₼)", tr: "Ürün fiyatı (₼)" },
  monthsLabel: { az: "Aylıq (ay sayı)", en: "Term (months)", ru: "Срок (месяцев)", tr: "Vade (ay sayısı)" },
  monthUnit: { az: "ay", en: "months", ru: "мес.", tr: "ay" },
  down: { az: "İlkin ödəniş (₼)", en: "Down payment (₼)", ru: "Первоначальный взнос (₼)", tr: "Peşinat (₼)" },
  monthly: { az: "Aylıq ödəniş", en: "Monthly payment", ru: "Ежемесячный платёж", tr: "Aylık ödeme" },
  totalAmount: { az: "Ümumi məbləğ", en: "Total amount", ru: "Общая сумма", tr: "Toplam tutar" },
  aboutText: { az: "Ticaret Electronics müştərilərinə orijinal və zəmanətli elektronika məhsulları təqdim edir. Kompüterlərdən ağıllı saatlara qədər geniş çeşid, sərfəli qiymətlər və rahat kredit imkanları ilə xidmətinizdəyik.", en: "Ticaret Electronics offers customers original, warranted electronics. From computers to smartwatches, we serve you with a wide range, fair prices and easy credit options.", ru: "Ticaret Electronics предлагает клиентам оригинальную электронику с гарантией. От компьютеров до умных часов — широкий выбор, выгодные цены и удобный кредит.", tr: "Ticaret Electronics müşterilerine orijinal ve garantili elektronik ürünler sunar. Bilgisayarlardan akıllı saatlere kadar geniş ürün yelpazesi, uygun fiyatlar ve kolay kredi seçenekleriyle hizmetinizdeyiz." },
  statProducts: { az: "Məhsul", en: "Products", ru: "Товаров", tr: "Ürün" },
  statCats: { az: "Kateqoriya", en: "Categories", ru: "Категорий", tr: "Kategori" },
  statOrig: { az: "Orijinal", en: "Original", ru: "Оригинал", tr: "Orijinal" },
  cart: { az: "Səbət", en: "Cart", ru: "Корзина", tr: "Sepet" },
  cartEmpty: { az: "Səbətiniz boşdur.", en: "Your cart is empty.", ru: "Ваша корзина пуста.", tr: "Sepetiniz boş." },
  total: { az: "Ümumi", en: "Total", ru: "Итого", tr: "Toplam" },
  remove: { az: "Sil", en: "Remove", ru: "Удалить", tr: "Sil" },
  favs: { az: "Favorilər", en: "Favorites", ru: "Избранное", tr: "Favoriler" },
  favEmpty: { az: "Hələ favori məhsul yoxdur.", en: "No favorite products yet.", ru: "Пока нет избранных товаров.", tr: "Henüz favori ürün yok." },
  adminLogin: { az: "Admin girişi", en: "Admin sign in", ru: "Вход для админа", tr: "Yönetici girişi" },
  username: { az: "İstifadəçi adı", en: "Username", ru: "Имя пользователя", tr: "Kullanıcı adı" },
  password: { az: "Şifrə", en: "Password", ru: "Пароль", tr: "Şifre" },
  loginErr: { az: "İstifadəçi adı və ya şifrə yanlışdır", en: "Wrong username or password", ru: "Неверное имя пользователя или пароль", tr: "Kullanıcı adı veya şifre yanlış" },
  logout: { az: "Çıxış", en: "Sign out", ru: "Выйти", tr: "Çıkış" },
  colName: { az: "Ad", en: "Name", ru: "Название", tr: "Ad" },
  colCat: { az: "Kateqoriya", en: "Category", ru: "Категория", tr: "Kategori" },
  colPrice: { az: "Qiymət", en: "Price", ru: "Цена", tr: "Fiyat" },
  notFound: { az: "Məhsul tapılmadı", en: "Product not found", ru: "Товар не найден", tr: "Ürün bulunamadı" },
  backToProducts: { az: "Məhsullara qayıt", en: "Back to products", ru: "Назад к товарам", tr: "Ürünlere dön" },
  specsTitle: { az: "Texniki xüsusiyyətlər", en: "Technical specifications", ru: "Технические характеристики", tr: "Teknik özellikler" },
  ram: { az: "Operativ yaddaş (RAM)", en: "Memory (RAM)", ru: "Оперативная память (RAM)", tr: "RAM" },
  storage: { az: "Daxili yaddaş", en: "Internal storage", ru: "Встроенная память", tr: "Dahili depolama" },
  battery: { az: "Batareya", en: "Battery", ru: "Аккумулятор", tr: "Batarya" },
  screen: { az: "Ekran ölçüsü", en: "Screen size", ru: "Размер экрана", tr: "Ekran boyutu" },
  nfc: { az: "NFC", en: "NFC", ru: "NFC", tr: "NFC" },
  yes: { az: "Var", en: "Yes", ru: "Есть", tr: "Var" },
  no: { az: "Yoxdur", en: "No", ru: "Нет", tr: "Yok" },
} satisfies Record<string, Record<Lang, string>>;
const CAT: Record<string, Record<Lang, [string, string]>> = {
  Telefon: { az: ["Telefon", "Telefonlar"], en: ["Phone", "Phones"], ru: ["Телефон", "Телефоны"], tr: ["Telefon", "Telefonlar"] },
  "Planşet": { az: ["Planşet", "Planşetlər"], en: ["Tablet", "Tablets"], ru: ["Планшет", "Планшеты"], tr: ["Tablet", "Tabletler"] },
  Kompüter: { az: ["Kompüter", "Kompüterlər"], en: ["Computer", "Computers"], ru: ["Компьютер", "Компьютеры"], tr: ["Bilgisayar", "Bilgisayarlar"] },
  Kamera: { az: ["Kamera", "Kameralar"], en: ["Camera", "Cameras"], ru: ["Камера", "Камеры"], tr: ["Kamera", "Kameralar"] },
  Klaviatura: { az: ["Klaviatura", "Klaviaturalar"], en: ["Keyboard", "Keyboards"], ru: ["Клавиатура", "Клавиатуры"], tr: ["Klavye", "Klavyeler"] },
  Saat: { az: ["Saat", "Saatlar"], en: ["Watch", "Watches"], ru: ["Часы", "Часы"], tr: ["Saat", "Saatler"] },
};
export function usePrefs() {
  const p = useSyncExternalStore((f) => { load(); subs.add(f); f(); return () => subs.delete(f); }, () => st, () => def);
  return {
    ...p,
    t: (k: keyof typeof T) => T[k][p.lang],
    cat: (c: string, many = false) => CAT[c]?.[p.lang][many ? 1 : 0] ?? c,
    setLang: (lang: Lang) => set({ ...st, lang }),
    toggleTheme: () => set({ ...st, theme: st.theme === "dark" ? "light" : "dark" }),
  };
}
