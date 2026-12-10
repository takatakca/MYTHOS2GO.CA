import { describe, expect, it } from "vitest";
import { canOrder, locationById, NDG_LOCATION_ID, orderLocationId } from "@/config/locations";
import { websiteDeliveryAt } from "@/config/delivery";

describe("Mythos storefront and direct ordering", () => {
  it("never falls back to NDG when Saint-Léonard is selected", () => {
    const east = locationById("loc-saint-leonard")!;
    expect(east.lifecycleStatus).toBe("open");
    expect(east.ordering.uberEats).toContain("IDyClIHmT96tBOcVimb0tA");
    expect(orderLocationId(NDG_LOCATION_ID)).toBe(NDG_LOCATION_ID);
    expect(orderLocationId(east.id)).toBeNull();
    expect(canOrder({ ...east, ordering: { ...east.ordering, direct: true } })).toBe(false);
    expect(orderLocationId("unknown")).toBeNull();
    expect(orderLocationId(null)).toBeNull();
  });

  it("does not offer website delivery from either kitchen", () => {
    expect(websiteDeliveryAt(NDG_LOCATION_ID)).toBe(false);
    expect(websiteDeliveryAt("loc-saint-leonard")).toBe(false);
  });
});
