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

export type Product = { id: number; name: string; category: string; price: number; image: string };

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
];

export const azn = (n: number) => `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} ₼`;
