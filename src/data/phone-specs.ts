import type { Product } from "@/data/products";

export type PhoneSpecs = {
  ramGb: number;
  storageGb: number;
  batteryMah: number;
  screenInches: number;
  nfc: boolean;
  brightnessNits: number;
};

const specs: Record<number, PhoneSpecs> = {
  5: { ramGb: 8, storageGb: 128, batteryMah: 3582, screenInches: 6.3, nfc: true, brightnessNits: 2000 },
  6: { ramGb: 12, storageGb: 256, batteryMah: 4000, screenInches: 6.2, nfc: true, brightnessNits: 2600 },
  7: { ramGb: 12, storageGb: 256, batteryMah: 5240, screenInches: 6.36, nfc: true, brightnessNits: 4500 },
  8: { ramGb: 12, storageGb: 128, batteryMah: 4700, screenInches: 6.3, nfc: true, brightnessNits: 2050 },
  21: { ramGb: 8, storageGb: 128, batteryMah: 3561, screenInches: 6.1, nfc: true, brightnessNits: 2000 },
  22: { ramGb: 8, storageGb: 128, batteryMah: 5000, screenInches: 6.6, nfc: true, brightnessNits: 1000 },
  23: { ramGb: 12, storageGb: 256, batteryMah: 5400, screenInches: 6.82, nfc: true, brightnessNits: 2600 },
  24: { ramGb: 12, storageGb: 256, batteryMah: 5450, screenInches: 6.78, nfc: true, brightnessNits: 5000 },
  43: { ramGb: 6, storageGb: 128, batteryMah: 3349, screenInches: 6.1, nfc: true, brightnessNits: 1200 },
  44: { ramGb: 12, storageGb: 256, batteryMah: 5000, screenInches: 6.8, nfc: true, brightnessNits: 2600 },
  45: { ramGb: 8, storageGb: 256, batteryMah: 5100, screenInches: 6.67, nfc: true, brightnessNits: 3000 },
  46: { ramGb: 8, storageGb: 128, batteryMah: 5000, screenInches: 6.7, nfc: true, brightnessNits: 1600 },
};

// Tablets: peak brightness in nits as published for each model's standard configuration.
const tabletSpecs: Record<number, PhoneSpecs> = {
  9: { ramGb: 8, storageGb: 128, batteryMah: 7606, screenInches: 11, nfc: false, brightnessNits: 500 },
  10: { ramGb: 12, storageGb: 256, batteryMah: 8400, screenInches: 11, nfc: true, brightnessNits: 930 },
  11: { ramGb: 8, storageGb: 128, batteryMah: 10200, screenInches: 12.7, nfc: false, brightnessNits: 400 },
  25: { ramGb: 8, storageGb: 256, batteryMah: 8160, screenInches: 11, nfc: false, brightnessNits: 1600 },
  26: { ramGb: 8, storageGb: 128, batteryMah: 8840, screenInches: 11, nfc: false, brightnessNits: 550 },
  27: { ramGb: 4, storageGb: 64, batteryMah: 5100, screenInches: 8.7, nfc: false, brightnessNits: 480 },
  28: { ramGb: 8, storageGb: 128, batteryMah: 7700, screenInches: 11.5, nfc: false, brightnessNits: 500 },
  47: { ramGb: 8, storageGb: 128, batteryMah: 5078, screenInches: 8.3, nfc: false, brightnessNits: 500 },
  48: { ramGb: 6, storageGb: 128, batteryMah: 8000, screenInches: 10.9, nfc: true, brightnessNits: 600 },
  49: { ramGb: 4, storageGb: 128, batteryMah: 7040, screenInches: 10.95, nfc: false, brightnessNits: 400 },
  50: { ramGb: 8, storageGb: 128, batteryMah: 9510, screenInches: 11.61, nfc: false, brightnessNits: 500 },
};

export function phoneSpecs(product: Product): PhoneSpecs | undefined {
  if (product.category === "Telefon") return specs[product.id];
  if (product.category === "Planşet") return tabletSpecs[product.id];
  return undefined;
}
