import { describe, expect, it } from "vitest";
import { discountFor, lineTotal, roundMoney, subtotal, summarize } from "./price-utils";

describe("price-utils", () => {
  it("rounds to two decimals", () => {
    expect(roundMoney(1.005)).toBe(1.01);
  });

  it("returns 0 for invalid lines", () => {
    expect(lineTotal({ name: "a", unitPrice: 5, quantity: 0 })).toBe(0);
    expect(lineTotal({ name: "a", unitPrice: -1, quantity: 2 })).toBe(0);
  });

  it("sums the cart", () => {
    expect(
      subtotal([
        { name: "a", unitPrice: 10, quantity: 2 },
        { name: "b", unitPrice: 5.5, quantity: 1 },
      ]),
    ).toBe(25.5);
  });

  it("applies discount codes", () => {
    expect(discountFor(100, "save10")).toBe(10);
    expect(discountFor(100, "SAVE20")).toBe(20);
    expect(discountFor(30, "FLAT50")).toBe(30);
    expect(discountFor(100, "nope")).toBe(0);
    expect(discountFor(100)).toBe(0);
  });

  it("summarizes with tax", () => {
    expect(summarize([{ name: "a", unitPrice: 100, quantity: 1 }], "SAVE10")).toEqual({
      subtotal: 100,
      discount: 10,
      tax: 16.2,
      total: 106.2,
    });
  });
});
