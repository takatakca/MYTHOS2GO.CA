import { restaurantLocations } from "@/config/locations";

// Direct delivery requires a fee, a service area and a kitchen approved for Mythos.
// Marketplace availability is separate. Do not inherit another restaurant's terms.
// An empty allowlist disables delivery. Never advertise zero as a free delivery offer.
export const DELIVERY_FEE_CENTS: number = 0;
export const DELIVERY_LOCATION_SLUGS: string[] = [];
export const DELIVERY_FSAS: string[] = [];

export function websiteDeliveryAt(locationId: string | null | undefined): boolean {
  const store = restaurantLocations.find((l) => l.id === locationId);
  return Boolean(
    store &&
    store.lifecycleStatus === "open" &&
    store.ordering.direct &&
    DELIVERY_FSAS.length &&
    DELIVERY_LOCATION_SLUGS.includes(store.slug),
  );
}

/** Mythos & Go NDG, 6280 Av. Somerled — OpenStreetMap node 4368685572 (nominatim.openstreetmap.org, 2026-10-31). */
export const RESTAURANT_COORDS = { lat: 45.47059, lng: -73.63531 };

/** Canadian postal code anywhere in a text ("h3x2b6", "H3X 2B6"), normalised "H3X 2B6", or null. */
export function postalCodeOf(text: string | null | undefined): string | null {
  const m = /\b([ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z])\s?(\d[ABCEGHJ-NPRSTV-Z]\d)\b/i.exec(
    text ?? "",
  );
  return m ? `${m[1]} ${m[2]}`.toUpperCase() : null;
}

export function deliversTo(postalCode: string | null): boolean {
  return Boolean(postalCode && DELIVERY_FSAS.includes(postalCode.slice(0, 3).toUpperCase()));
}

/** Straight-line distance (haversine), km. */
export function distanceKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/** The one-line address the kitchen ticket, the courier and Clover read. */
export function deliveryAddressLine(a: {
  street: string;
  unit?: string;
  city?: string;
  postalCode: string;
  instructions?: string;
}): string {
  const where = [
    a.street.trim(),
    a.unit?.trim() ? `App. ${a.unit.trim()}` : "",
    `${(a.city ?? "").trim() || "Montréal"}, QC ${postalCodeOf(a.postalCode) ?? a.postalCode.trim()}`,
  ]
    .filter(Boolean)
    .join(", ");
  const note = a.instructions?.trim();
  return (note ? `${where} — ${note}` : where).slice(0, 300);
}
