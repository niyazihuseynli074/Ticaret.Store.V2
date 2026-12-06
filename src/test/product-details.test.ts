import { describe, expect, it } from "vitest";
import { findProduct } from "@/data/product-details";
import { products } from "@/data/products";

describe("Product detail selection", () => {
  it("adds 23 new products to the existing 42-item catalog", () => {
    expect(products).toHaveLength(65);
    const additions = products.filter((product) => product.id >= 43);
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
});