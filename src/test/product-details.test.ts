import { describe, expect, it } from "vitest";
import { findProduct } from "@/data/product-details";
import { products } from "@/data/products";

describe("Product detail selection", () => {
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