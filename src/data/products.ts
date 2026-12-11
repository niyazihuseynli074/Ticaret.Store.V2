import product43 from "@/assets/catalog-product-43.jpg.asset.json";
import product44 from "@/assets/catalog-product-44.jpg.asset.json";
import product45 from "@/assets/catalog-product-45.jpg.asset.json";
import product46 from "@/assets/catalog-product-46.jpg.asset.json";
import product47 from "@/assets/catalog-product-47.jpg.asset.json";
import product48 from "@/assets/catalog-product-48.jpg.asset.json";
import product49 from "@/assets/catalog-product-49.jpg.asset.json";
import product50 from "@/assets/catalog-product-50.jpg.asset.json";
import product51 from "@/assets/catalog-product-51.jpg.asset.json";
import product52 from "@/assets/catalog-product-52.jpg.asset.json";
import product53 from "@/assets/catalog-product-53.jpg.asset.json";
import product54 from "@/assets/catalog-product-54.jpg.asset.json";
import product55 from "@/assets/catalog-product-55.jpg.asset.json";
import product56 from "@/assets/catalog-product-56.jpg.asset.json";
import product57 from "@/assets/catalog-product-57.jpg.asset.json";
import product58 from "@/assets/catalog-product-58.jpg.asset.json";
import product59 from "@/assets/catalog-product-59.jpg.asset.json";
import product60 from "@/assets/catalog-product-60.jpg.asset.json";
import product61 from "@/assets/catalog-product-61.jpg.asset.json";
import product62 from "@/assets/catalog-product-62.jpg.asset.json";
import product63 from "@/assets/catalog-product-63.jpg.asset.json";
import product64 from "@/assets/catalog-product-64.jpg.asset.json";
import product65 from "@/assets/catalog-product-65.jpg.asset.json";
import phone1 from "@/assets/product-phone-1.jpg";
import phone2 from "@/assets/product-phone-2.jpg";
import phone3 from "@/assets/product-phone-3.jpg";
import phone4 from "@/assets/product-phone-4.jpg";
import tablet1 from "@/assets/product-tablet-1.jpg";
import tablet2 from "@/assets/product-tablet-2.jpg";
import tablet3 from "@/assets/product-tablet-3.jpg";
import laptop1 from "@/assets/product-laptop-1.jpg";
import laptop2 from "@/assets/product-laptop-2.jpg";
import laptop3 from "@/assets/product-laptop-3.jpg";
import desktop1 from "@/assets/product-desktop-1.jpg";
import camera1 from "@/assets/product-camera-1.jpg";
import camera2 from "@/assets/product-camera-2.jpg";
import camera3 from "@/assets/product-camera-3.jpg";
import keyboard1 from "@/assets/product-keyboard-1.jpg";
import keyboard2 from "@/assets/product-keyboard-2.jpg";
import keyboard3 from "@/assets/product-keyboard-3.jpg";
import watch1 from "@/assets/product-watch-1.jpg";
import watch2 from "@/assets/product-watch-2.jpg";
import watch3 from "@/assets/product-watch-3.jpg";
import phone5 from "@/assets/product-phone-5.jpg";
import phone6 from "@/assets/product-phone-6.jpg";
import phone7 from "@/assets/product-phone-7.jpg";
import phone8 from "@/assets/product-phone-8.jpg";
import tablet4 from "@/assets/product-tablet-4.jpg";
import tablet5 from "@/assets/product-tablet-5.jpg";
import tablet6 from "@/assets/product-tablet-6.jpg";
import tablet7 from "@/assets/product-tablet-7.jpg";
import laptop4 from "@/assets/product-laptop-4.jpg";
import laptop5 from "@/assets/product-laptop-5.jpg";
import laptop6 from "@/assets/product-laptop-6.jpg";
import desktop2 from "@/assets/product-desktop-2.jpg";
import camera4 from "@/assets/product-camera-4.jpg";
import camera5 from "@/assets/product-camera-5.jpg";
import camera6 from "@/assets/product-camera-6.jpg";
import keyboard4 from "@/assets/product-keyboard-4.jpg";
import keyboard5 from "@/assets/product-keyboard-5.jpg";
import keyboard6 from "@/assets/product-keyboard-6.jpg";
import keyboard7 from "@/assets/product-keyboard-7.jpg";
import watch4 from "@/assets/product-watch-4.jpg";
import watch5 from "@/assets/product-watch-5.jpg";
import watch6 from "@/assets/product-watch-6.jpg";

import type { PhoneSpecs } from "@/data/phone-specs";

export type Product = { id: number | string; name: string; category: string; price: number; image: string; description?: string | undefined; specs?: PhoneSpecs | undefined };

export const categories = ["Telefon", "Planşet", "Kompüter", "Kamera", "Klaviatura", "Saat"];
export const defaultCategory = "Telefon";

export const plural: Record<string, string> = {
  Telefon: "Telefonlar",
  "Planşet": "Planşetlər",
  Kompüter: "Kompüterlər",
  Kamera: "Kameralar",
  Klaviatura: "Klaviaturalar",
  Saat: "Saatlar",
};

export const products: Product[] = [
  { id: 5, name: "iPhone 16 Pro", category: "Telefon", price: 2799, image: phone1 },
  { id: 6, name: "Samsung Galaxy S25", category: "Telefon", price: 2399, image: phone2 },
  { id: 7, name: "Xiaomi 15", category: "Telefon", price: 1499, image: phone3 },
  { id: 8, name: "Google Pixel 9", category: "Telefon", price: 1899, image: phone4 },

  { id: 9, name: "iPad Air", category: "Planşet", price: 1599, image: tablet1 },
  { id: 10, name: "Samsung Galaxy Tab S10", category: "Planşet", price: 1799, image: tablet2 },
  { id: 11, name: "Lenovo Tab P12", category: "Planşet", price: 799, image: tablet3 },

  { id: 1, name: "MacBook Pro 14", category: "Kompüter", price: 4299, image: laptop1 },
  { id: 2, name: "Dell XPS 15", category: "Kompüter", price: 3599, image: laptop2 },
  { id: 3, name: "HP Pavilion Desktop", category: "Kompüter", price: 1899, image: desktop1 },
  { id: 4, name: "Lenovo ThinkPad X1", category: "Kompüter", price: 3199, image: laptop3 },

  { id: 15, name: "Canon EOS R6", category: "Kamera", price: 5299, image: camera1 },
  { id: 16, name: "Sony Alpha A7 IV", category: "Kamera", price: 4899, image: camera2 },
  { id: 17, name: "GoPro Hero 13", category: "Kamera", price: 899, image: camera3 },

  { id: 12, name: "Logitech MX Keys", category: "Klaviatura", price: 249, image: keyboard1 },
  { id: 13, name: "Razer BlackWidow V4", category: "Klaviatura", price: 389, image: keyboard2 },
  { id: 14, name: "Keychron K2", category: "Klaviatura", price: 199, image: keyboard3 },

  { id: 18, name: "Apple Watch Series 10", category: "Saat", price: 999, image: watch1 },
  { id: 19, name: "Samsung Galaxy Watch 7", category: "Saat", price: 649, image: watch2 },
  { id: 20, name: "Garmin Fenix 8", category: "Saat", price: 1999, image: watch3 },

  { id: 21, name: "iPhone 16", category: "Telefon", price: 2199, image: phone5 },
  { id: 22, name: "Samsung Galaxy A55", category: "Telefon", price: 899, image: phone6 },
  { id: 23, name: "OnePlus 12", category: "Telefon", price: 1699, image: phone7 },
  { id: 24, name: "Honor Magic 6", category: "Telefon", price: 1599, image: phone8 },

  { id: 25, name: "iPad Pro 11", category: "Planşet", price: 2499, image: tablet4 },
  { id: 26, name: "Xiaomi Pad 6", category: "Planşet", price: 699, image: tablet5 },
  { id: 27, name: "Samsung Galaxy Tab A9", category: "Planşet", price: 449, image: tablet6 },
  { id: 28, name: "Huawei MatePad 11.5", category: "Planşet", price: 849, image: tablet7 },

  { id: 29, name: "Asus ROG Strix G16", category: "Kompüter", price: 3899, image: laptop4 },
  { id: 30, name: "Apple MacBook Air 13", category: "Kompüter", price: 2699, image: laptop5 },
  { id: 31, name: "Apple iMac 24", category: "Kompüter", price: 3399, image: desktop2 },
  { id: 32, name: "Acer Aspire 5", category: "Kompüter", price: 1399, image: laptop6 },

  { id: 33, name: "Nikon Z6 III", category: "Kamera", price: 5599, image: camera4 },
  { id: 34, name: "Fujifilm X-T5", category: "Kamera", price: 3799, image: camera5 },
  { id: 35, name: "DJI Osmo Pocket 3", category: "Kamera", price: 1199, image: camera6 },

  { id: 36, name: "SteelSeries Apex Pro", category: "Klaviatura", price: 449, image: keyboard4 },
  { id: 37, name: "Apple Magic Keyboard", category: "Klaviatura", price: 279, image: keyboard5 },
  { id: 38, name: "Keychron K6", category: "Klaviatura", price: 229, image: keyboard6 },
  { id: 39, name: "Logitech Ergo K860", category: "Klaviatura", price: 329, image: keyboard7 },

  { id: 40, name: "Huawei Watch GT 4", category: "Saat", price: 549, image: watch4 },
  { id: 41, name: "Apple Watch SE", category: "Saat", price: 649, image: watch5 },
  { id: 42, name: "Amazfit T-Rex 3", category: "Saat", price: 599, image: watch6 },
  { id: 43, name: "iPhone 15", category: "Telefon", price: 1699, image: product43.url },
  { id: 44, name: "Samsung Galaxy S24 Ultra", category: "Telefon", price: 2499, image: product44.url },
  { id: 45, name: "Xiaomi Redmi Note 13 Pro", category: "Telefon", price: 649, image: product45.url },
  { id: 46, name: "Nothing Phone 2a", category: "Telefon", price: 799, image: product46.url },
  { id: 47, name: "iPad mini", category: "Planşet", price: 1199, image: product47.url },
  { id: 48, name: "Samsung Galaxy Tab S9 FE", category: "Planşet", price: 999, image: product48.url },
  { id: 49, name: "Lenovo Tab M11", category: "Planşet", price: 399, image: product49.url },
  { id: 50, name: "OnePlus Pad", category: "Planşet", price: 899, image: product50.url },
  { id: 51, name: "HP Envy x360", category: "Kompüter", price: 2199, image: product51.url },
  { id: 52, name: "Dell Inspiron 15", category: "Kompüter", price: 1499, image: product52.url },
  { id: 53, name: "Asus Zenbook 14", category: "Kompüter", price: 2299, image: product53.url },
  { id: 54, name: "MSI Katana 15", category: "Kompüter", price: 2799, image: product54.url },
  { id: 55, name: "Canon EOS R8", category: "Kamera", price: 3299, image: product55.url },
  { id: 56, name: "Sony ZV-E10", category: "Kamera", price: 1599, image: product56.url },
  { id: 57, name: "Panasonic Lumix S5 II", category: "Kamera", price: 3999, image: product57.url },
  { id: 58, name: "Logitech G Pro X", category: "Klaviatura", price: 299, image: product58.url },
  { id: 59, name: "Corsair K70", category: "Klaviatura", price: 349, image: product59.url },
  { id: 60, name: "Razer Huntsman Mini", category: "Klaviatura", price: 229, image: product60.url },
  { id: 61, name: "Royal Kludge RK84", category: "Klaviatura", price: 149, image: product61.url },
  { id: 62, name: "Samsung Galaxy Watch6", category: "Saat", price: 499, image: product62.url },
  { id: 63, name: "Garmin Venu 3", category: "Saat", price: 1099, image: product63.url },
  { id: 64, name: "Amazfit Balance", category: "Saat", price: 449, image: product64.url },
  { id: 65, name: "Xiaomi Watch S3", category: "Saat", price: 299, image: product65.url },
];

export const azn = (n: number) => `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} ₼`;
