import { describe, expect, it } from "vitest";
import { CARRY } from "@/lib/store";

describe("what we carry", () => {
  it("lists the eight sections shoppers can find", () => {
    expect(CARRY.items.map((c) => c.title)).toEqual([
      "Specialty Meats",
      "Frozen Seafood",
      "Frozen Foods",
      "BBQ & Cookout Supplies",
      "Kitchen Supplies",
      "Cleaning Products",
      "Health & Personal Care",
      "Beer & Wine",
    ]);
  });

  it("specialty meats are goat, rabbit, frog legs and oxtail", () => {
    const meats = CARRY.items.find((c) => c.title === "Specialty Meats");
    expect(meats?.text).toBe("Goat meat, rabbit, frog legs and oxtail.");
  });

  it("beer and wine is marked 21+ with valid ID", () => {
    const beer = CARRY.items.find((c) => c.title === "Beer & Wine");
    expect(beer?.text).toContain("must be 21+ with valid ID");
  });

  it("shows no prices", () => {
    expect(JSON.stringify(CARRY)).not.toMatch(/\$\d/);
  });
});
