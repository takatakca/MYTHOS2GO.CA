/**
 * Single customer-facing registry of every external Mythos & Go destination.
 *
 * Canonical business truth (address / phone / brand) lives in
 * `src/config/business.ts`. Nothing here may override it: marketplaces and
 * directories are links, never authority.
 */

export type OrderingProvider = "direct" | "uber_eats" | "doordash" | "skip";
export type SocialProvider = "facebook" | "instagram" | "tiktok" | "x" | "google";

export interface OrderingChannelConfig {
  id: Exclude<OrderingProvider, "direct">;
  name: string;
  /** The restaurant's storefront on that marketplace — where an order is placed. */
  orderingUrl: string;
  /** That marketplace's own help/support destination — never the storefront. */
  supportUrl: string;
  /** Where a placed order can be tracked on that marketplace, if different from supportUrl. */
  trackingUrl: string;
  /** Local brand asset. null renders the branded-text fallback card. */
  logo: string | null;
  labelEn: string;
  labelFr: string;
}

/** Support for existing orders stays available even when a restaurant has no storefront on a platform. */
export const marketplaceSupport = {
  uber_eats: { name: "Uber Eats", supportUrl: "https://help.uber.com/ubereats/restaurants" },
  doordash: { name: "DoorDash", supportUrl: "https://help.doordash.com/en-ca/consumers" },
  skip: { name: "SkipTheDishes", supportUrl: "https://atlas.skipthedishes.com/faq" },
} satisfies Record<Exclude<OrderingProvider, "direct">, { name: string; supportUrl: string }>;

/**
 * Delivery-app storefronts are per brand and per kitchen (`src/config/brands.ts`, shown only when `live`).
 * No marketplace storefront is hard-coded here: Mythos & Go links only the stores that are live today.
 */
export const orderingChannels: OrderingChannelConfig[] = [];

export const externalPresence = {
  ordering: {
    direct: null as string | null,
    uberEats: null as string | null,
    doorDash: null as string | null,
    skip: null as string | null,
  },
  /** No social profile is confirmed for Mythos & Go: nothing is published until the owner supplies it. */
  social: {
    facebook: null as string | null,
    facebookNdg: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
    x: null as string | null,
  },
  discovery: {
    google: null as string | null,
    birdeye: null as string | null,
    restoEnLigne: null as string | null,
  },
  /** Legacy identities of other brands are never carried into the Mythos & Go site. */
  legacy: {} as Record<string, string>,
};

/** Brand social profiles safe to publish in structured data (none confirmed yet). */
export const currentBrandSameAs: string[] = [
  externalPresence.social.facebook,
  externalPresence.social.facebookNdg,
  externalPresence.social.instagram,
  externalPresence.social.tiktok,
  externalPresence.social.x,
].filter((u): u is string => typeof u === "string");
