import { describe, expect, it } from "vitest";
import { AISLES, BULK, CARRY, SALE, SPICES } from "@/lib/store";

describe("copy style", () => {
  it("every description starts with a capital letter", () => {
    for (const a of AISLES) {
      expect(a.text).toMatch(/^[A-Z]/);
      expect(a.tag).toMatch(/^[A-Z]/);
    }
    for (const c of CARRY.items) {
      expect(c.text).toMatch(/^[A-Z]/);
    }
    for (const g of SPICES.groups) {
      expect(g.tag).toMatch(/^[A-Z]/);
    }
    expect(BULK.meat).toMatch(/^[A-Z]/);
  });

  it("states the deal price only in the sale data", () => {
    expect(SALE.price).toBe("$19.99");
    expect(JSON.stringify({ AISLES, BULK, CARRY, SPICES })).not.toContain("$19.99");
  });
});
