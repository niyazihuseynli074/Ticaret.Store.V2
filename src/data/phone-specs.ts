import type { Product } from "@/data/products";

export type PhoneSpecs = {
  ramGb: number;
  storageGb: number;
  batteryMah: number;
  screenInches: number;
  nfc: boolean;
};

const specs: Record<number, PhoneSpecs> = {
  5: { ramGb: 8, storageGb: 128, batteryMah: 3582, screenInches: 6.3, nfc: true },
  6: { ramGb: 12, storageGb: 256, batteryMah: 4000, screenInches: 6.2, nfc: true },
  7: { ramGb: 12, storageGb: 256, batteryMah: 5240, screenInches: 6.36, nfc: true },
  8: { ramGb: 12, storageGb: 128, batteryMah: 4700, screenInches: 6.3, nfc: true },
  21: { ramGb: 8, storageGb: 128, batteryMah: 3561, screenInches: 6.1, nfc: true },
  22: { ramGb: 8, storageGb: 128, batteryMah: 5000, screenInches: 6.6, nfc: true },
  23: { ramGb: 12, storageGb: 256, batteryMah: 5400, screenInches: 6.82, nfc: true },
  24: { ramGb: 12, storageGb: 256, batteryMah: 5450, screenInches: 6.78, nfc: true },
  43: { ramGb: 6, storageGb: 128, batteryMah: 3349, screenInches: 6.1, nfc: true },
  44: { ramGb: 12, storageGb: 256, batteryMah: 5000, screenInches: 6.8, nfc: true },
  45: { ramGb: 8, storageGb: 256, batteryMah: 5100, screenInches: 6.67, nfc: true },
  46: { ramGb: 8, storageGb: 128, batteryMah: 5000, screenInches: 6.7, nfc: true },
};

export function phoneSpecs(product: Product): PhoneSpecs | undefined {
  return product.category === "Telefon" ? specs[product.id] : undefined;
}
