import type { Product } from "@/data/products";

export type PhoneSpecs = {
  ramGb: number;
  storageGb: number;
  batteryMah: number;
  screenInches: number;
  nfc: boolean;
  brightnessNits: number;
  refreshRateHz: number;
};

const specs: Record<number, PhoneSpecs> = {
  5: { ramGb: 8, storageGb: 128, batteryMah: 3582, screenInches: 6.3, nfc: true, brightnessNits: 2000, refreshRateHz: 120 },
  6: { ramGb: 12, storageGb: 256, batteryMah: 4000, screenInches: 6.2, nfc: true, brightnessNits: 2600, refreshRateHz: 120 },
  7: { ramGb: 12, storageGb: 256, batteryMah: 5240, screenInches: 6.36, nfc: true, brightnessNits: 4500, refreshRateHz: 120 },
  8: { ramGb: 12, storageGb: 128, batteryMah: 4700, screenInches: 6.3, nfc: true, brightnessNits: 2050, refreshRateHz: 120 },
  21: { ramGb: 8, storageGb: 128, batteryMah: 3561, screenInches: 6.1, nfc: true, brightnessNits: 2000, refreshRateHz: 60 },
  22: { ramGb: 8, storageGb: 128, batteryMah: 5000, screenInches: 6.6, nfc: true, brightnessNits: 1000, refreshRateHz: 120 },
  23: { ramGb: 12, storageGb: 256, batteryMah: 5400, screenInches: 6.82, nfc: true, brightnessNits: 2600, refreshRateHz: 120 },
  24: { ramGb: 12, storageGb: 256, batteryMah: 5450, screenInches: 6.78, nfc: true, brightnessNits: 5000, refreshRateHz: 120 },
  43: { ramGb: 6, storageGb: 128, batteryMah: 3349, screenInches: 6.1, nfc: true, brightnessNits: 1200, refreshRateHz: 60 },
  44: { ramGb: 12, storageGb: 256, batteryMah: 5000, screenInches: 6.8, nfc: true, brightnessNits: 2600, refreshRateHz: 120 },
  45: { ramGb: 8, storageGb: 256, batteryMah: 5100, screenInches: 6.67, nfc: true, brightnessNits: 3000, refreshRateHz: 120 },
  46: { ramGb: 8, storageGb: 128, batteryMah: 5000, screenInches: 6.7, nfc: true, brightnessNits: 1600, refreshRateHz: 120 },
};

// Tablets: peak brightness in nits as published for each model's standard configuration.
const tabletSpecs: Record<number, PhoneSpecs> = {
  9: { ramGb: 8, storageGb: 128, batteryMah: 7606, screenInches: 11, nfc: false, brightnessNits: 500, refreshRateHz: 60 },
  10: { ramGb: 12, storageGb: 256, batteryMah: 8400, screenInches: 11, nfc: true, brightnessNits: 930, refreshRateHz: 120 },
  11: { ramGb: 8, storageGb: 128, batteryMah: 10200, screenInches: 12.7, nfc: false, brightnessNits: 400, refreshRateHz: 60 },
  25: { ramGb: 8, storageGb: 256, batteryMah: 8160, screenInches: 11, nfc: false, brightnessNits: 1600, refreshRateHz: 120 },
  26: { ramGb: 8, storageGb: 128, batteryMah: 8840, screenInches: 11, nfc: false, brightnessNits: 550, refreshRateHz: 144 },
  27: { ramGb: 4, storageGb: 64, batteryMah: 5100, screenInches: 8.7, nfc: false, brightnessNits: 480, refreshRateHz: 60 },
  28: { ramGb: 8, storageGb: 128, batteryMah: 7700, screenInches: 11.5, nfc: false, brightnessNits: 500, refreshRateHz: 120 },
  47: { ramGb: 8, storageGb: 128, batteryMah: 5078, screenInches: 8.3, nfc: false, brightnessNits: 500, refreshRateHz: 60 },
  48: { ramGb: 6, storageGb: 128, batteryMah: 8000, screenInches: 10.9, nfc: true, brightnessNits: 600, refreshRateHz: 90 },
  49: { ramGb: 4, storageGb: 128, batteryMah: 7040, screenInches: 10.95, nfc: false, brightnessNits: 400, refreshRateHz: 90 },
  50: { ramGb: 8, storageGb: 128, batteryMah: 9510, screenInches: 11.61, nfc: false, brightnessNits: 500, refreshRateHz: 144 },
};

export function phoneSpecs(product: Product): PhoneSpecs | undefined {
  if (product.specs) return product.specs;
  if (typeof product.id !== "number") return undefined;
  if (product.category === "Telefon") return specs[product.id];
  if (product.category === "Planşet") return tabletSpecs[product.id];
  return undefined;
}
