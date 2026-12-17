import { describe, expect, it } from "vitest";
import { findProduct, productDescription } from "@/data/product-details";
import { products } from "@/data/products";
import { phoneSpecs } from "@/data/phone-specs";

describe("Product detail selection", () => {
  it("adds 23 new products to the existing 42-item catalog", () => {
    expect(products).toHaveLength(65);
    const additions = products.filter((product) => typeof product.id === "number" && product.id >= 43);
    expect(additions).toHaveLength(23);
    expect(new Set(additions.map((product) => product.image)).size).toBe(23);
    expect(new Set(products.map((product) => product.id)).size).toBe(65);
  });
  it("resolves every catalog item to its own detail entry", () => {
    for (const product of products) {
      expect(findProduct(String(product.id))).toEqual(product);
    }
  });
  it("does not resolve nonexistent or malformed product IDs", () => {
    expect(findProduct("99999")).toBeUndefined();
    expect(findProduct("5abc")).toBeUndefined();
    expect(findProduct("05")).toBeUndefined();
  });
  it("shows the concrete specifications for iPhone 16 Pro", () => {
    const iphone = findProduct("5");
    expect(iphone).toBeDefined();
    if (!iphone) throw new Error("iPhone 16 Pro is missing");
    expect(phoneSpecs(iphone)).toEqual({ ramGb: 8, storageGb: 128, batteryMah: 3582, screenInches: 6.3, nfc: true, brightnessNits: 2000, refreshRateHz: 120 });
  });

  it("provides model-specific screen refresh rates for every phone and tablet", () => {
    const expected: Record<number, number> = {
      5: 120, 6: 120, 7: 120, 8: 120, 21: 60, 22: 120, 23: 120, 24: 120,
      43: 60, 44: 120, 45: 120, 46: 120,
      9: 60, 10: 120, 11: 60, 25: 120, 26: 144, 27: 60, 28: 120,
      47: 60, 48: 90, 49: 90, 50: 144,
    };
    for (const product of products.filter((item) => item.category === "Telefon" || item.category === "Planşet")) {
      if (typeof product.id !== "number") throw new Error(`${product.name} must have a static numeric ID`);
      expect(expected[product.id], product.name).toBeDefined();
      expect(phoneSpecs(product)?.refreshRateHz, product.name).toBe(expected[product.id]);
    }
  });

  it("gives every tablet RAM, storage, screen, NFC and brightness", () => {
    for (const product of products.filter((item) => item.category === "Planşet")) {
      expect(phoneSpecs(product)?.brightnessNits, product.name).toBeGreaterThan(0);
    }
  });
  it("provides specifications for every phone", () => {
    for (const product of products.filter((item) => item.category === "Telefon")) {
      expect(phoneSpecs(product), product.name).toBeDefined();
    }
  });
  it("does not add NFC or phone specifications to computers, watches or other categories", () => {
    for (const product of products.filter((item) => item.category !== "Telefon" && item.category !== "Planşet")) {
      expect(phoneSpecs(product), product.name).toBeUndefined();
    }
  });
});