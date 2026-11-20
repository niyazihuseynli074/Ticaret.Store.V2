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
];

export const azn = (n: number) => `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} ₼`;
