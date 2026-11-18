export type Product = { id: number; name: string; category: string; price: number; image: string };
const img = (tag: string, n: number) => `https://loremflickr.com/600/450/${tag}?lock=${n}`;
export const categories = ["Kompüter", "Telefon", "Tablet", "Klaviatura", "Kamera", "Saat"];
export const products: Product[] = [
  { id: 1, name: "MacBook Pro 14", category: "Kompüter", price: 4299, image: img("laptop", 11) },
  { id: 2, name: "Dell XPS 15", category: "Kompüter", price: 3599, image: img("laptop", 23) },
  { id: 3, name: "HP Pavilion Desktop", category: "Kompüter", price: 1899, image: img("computer", 37) },
  { id: 4, name: "Lenovo ThinkPad X1", category: "Kompüter", price: 3199, image: img("notebook,computer", 45) },
  { id: 5, name: "iPhone 16 Pro", category: "Telefon", price: 2799, image: img("iphone", 52) },
  { id: 6, name: "Samsung Galaxy S25", category: "Telefon", price: 2399, image: img("smartphone", 64) },
  { id: 7, name: "Xiaomi 15", category: "Telefon", price: 1499, image: img("mobilephone", 71) },
  { id: 8, name: "Google Pixel 9", category: "Telefon", price: 1899, image: img("phone", 88) },
  { id: 9, name: "iPad Air", category: "Tablet", price: 1599, image: img("ipad", 93) },
  { id: 10, name: "Samsung Galaxy Tab S10", category: "Tablet", price: 1799, image: img("tablet", 104) },
  { id: 11, name: "Lenovo Tab P12", category: "Tablet", price: 799, image: img("tablet,computer", 117) },
  { id: 12, name: "Logitech MX Keys", category: "Klaviatura", price: 249, image: img("keyboard", 125) },
  { id: 13, name: "Razer BlackWidow V4", category: "Klaviatura", price: 389, image: img("mechanicalkeyboard", 131) },
  { id: 14, name: "Keychron K2", category: "Klaviatura", price: 199, image: img("keyboard,typing", 149) },
  { id: 15, name: "Canon EOS R6", category: "Kamera", price: 5299, image: img("camera", 152) },
  { id: 16, name: "Sony Alpha A7 IV", category: "Kamera", price: 4899, image: img("dslr", 168) },
  { id: 17, name: "GoPro Hero 13", category: "Kamera", price: 899, image: img("photocamera", 173) },
  { id: 18, name: "Apple Watch Series 10", category: "Saat", price: 999, image: img("smartwatch", 181) },
  { id: 19, name: "Samsung Galaxy Watch 7", category: "Saat", price: 649, image: img("watch", 194) },
  { id: 20, name: "Garmin Fenix 8", category: "Saat", price: 1999, image: img("wristwatch", 207) },
];
export const azn = (n: number) => `${n.toLocaleString("az-AZ", { maximumFractionDigits: 2 })} ₼`;
