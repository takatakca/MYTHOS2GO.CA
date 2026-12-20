import { describe, expect, it } from "vitest";
import { mobileCatalog } from "@/lib/mobile/mobile-api.server";

const catalog = mobileCatalog(
  "https://mythos2go.example.test",
  { onlineOrdering: true, interac: true },
  "mythos",
);

describe("Mythos public mobile catalog", () => {
  it("serves the reviewed Mythos assortment with photos and trilingual copy", () => {
    expect(catalog.items).toHaveLength(12);
    expect(catalog.categories).toHaveLength(7);
    expect(catalog.items.find((item) => item.id === "assiette-gyros")?.price).toBe(15.99);
    expect(catalog.items.some((item) => item.id === "7up")).toBe(false);
    expect(new Set(catalog.items.map((item) => item.image)).size).toBe(12);
    for (const item of [...catalog.items, ...catalog.categories]) {
      for (const lang of ["fr", "en", "es"] as const) {
        expect(item.name[lang]?.trim(), item.id).toBeTruthy();
        expect(item.description[lang]?.trim(), item.id).toBeTruthy();
      }
    }
  });

  it("links to the Mythos storefront and preserves the shared directory listing", () => {
    expect(catalog.brands[0]?.url).toBe("https://mythos.pppmtl.com");
    const shared = mobileCatalog("https://pppmtl.example.test", {
      onlineOrdering: false,
      interac: false,
    });
    const listing = shared.brands.find((brand) => brand.id === "mythos");
    expect(listing?.url).toBe("https://pppmtl.com/marques/mythos");
  });

  it("keeps the Mythos projection read-only even with shared checkout flags enabled", () => {
    expect(catalog.locations).toEqual([
      expect.objectContaining({ kitchen: "ndg", delivery: false, marketplaces: [] }),
    ]);
    expect(catalog.brands.map((brand) => brand.id)).toEqual(["mythos"]);
    expect(catalog.offers).toEqual([]);
    expect(catalog.items.every((item) => !item.orderable)).toBe(true);
    expect(catalog.checkout).toMatchObject({
      onlineOrdering: false,
      card: false,
      interac: false,
      deliveryFeeCents: null,
      deliveryLocationSlugs: [],
      deliveryAreas: [],
    });
  });
});
