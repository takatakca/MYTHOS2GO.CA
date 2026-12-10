/**
 * Multi-location registry for the Mythos & Go platform.
 *
 * Rules enforced here:
 * - `lifecycleStatus` (store lifecycle) is NOT the same as "open right now".
 *   Live open/closed is only derived when `hours.weekly` is configured.
 * - Every external destination is per-location. Global brand accounts live in
 *   `brandSocial`; a location falls back to them only when it has none.
 * - `null` means "not confirmed yet" and must render as a truthful fallback.
 *   Never invent a phone, hour, price or storefront link.
 */

import { pppBusiness } from "@/config/business";
import { externalPresence } from "@/config/external-presence";
import {
  getBrand,
  hoursText,
  kitchenForBrand,
  liveLinks,
  orderLinkUrl,
  type KitchenId,
} from "@/config/brands";

export type LocationLifecycle = "open" | "coming_soon" | "closed" | "temporarily_closed";

export interface LocationOrdering {
  /** Mythos & Go Direct in-app ordering is available for this store. */
  direct: boolean;
  uberEats: string | null;
  doorDash: string | null;
  skip: string | null;
  tooGoodToGo: string | null;
  clover: string | null;
}

export interface LocationSocial {
  facebook: string | null;
  instagram: string | null;
  tiktok: string | null;
  x: string | null;
}

export interface LocationGoogle {
  listingUrl: string | null;
  reviewsUrl: string | null;
  directionsUrl: string | null;
  embedUrl: string | null;
  rating: number | null;
  reviewCount: number | null;
  lastSyncedAt: string | null;
}

export interface LocationSupport {
  /** Who the customer must contact for an order placed on each channel. */
  directPhone: string | null;
  directPhoneDisplay: string | null;
  email: string | null;
  marketplaceNote: boolean;
}

export interface RestaurantLocation {
  kitchen: KitchenId;
  id: string;
  slug: string;
  displayName: string;
  neighborhood: string;
  address: string;
  city: string;
  province: string;
  postalCode: string | null;
  phone: { display: string; e164: string } | null;
  lifecycleStatus: LocationLifecycle;
  /** Short truthful note when hours are not configured. */
  statusNote: string | null;
  openingHours: Record<string, { opens: string; closes: string }[]> | null;
  specialHours: Array<{ date: string; label: string }> | null;
  google: LocationGoogle;
  social: LocationSocial;
  ordering: LocationOrdering;
  discovery: { birdeye: string | null; restoEnLigne: string | null };
  legacy: Record<string, string>;
  support: LocationSupport;
  /** "verified" = this store's menu/prices have been confirmed for display. */
  menuScope: "verified" | "not-published";
  seo: { titleEn: string; titleFr: string; descriptionEn: string; descriptionFr: string };
  storyEn: string | null;
  storyFr: string | null;
}

/** Accounts that belong to the brand, not to one storefront. */
export const brandSocial = {
  facebook: externalPresence.social.facebook,
  instagram: externalPresence.social.instagram,
  tiktok: externalPresence.social.tiktok,
  x: externalPresence.social.x,
};

function mapsFor(query: string) {
  const q = encodeURIComponent(query);
  return {
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
    embedUrl: `https://www.google.com/maps?q=${q}&output=embed`,
  };
}

const emptyOrdering: LocationOrdering = {
  direct: false,
  uberEats: null,
  doorDash: null,
  skip: null,
  tooGoodToGo: null,
  clover: null,
};

const emptySocial: LocationSocial = { facebook: null, instagram: null, tiktok: null, x: null };

export const NDG_LOCATION_ID = "loc-ndg-somerled";

const brand = getBrand("mythos");

/** The brand's live delivery-app store pages for one kitchen (never an unconfirmed one). */
function liveStore(kitchen: "ndg" | "st-leonard", platform: "ubereats" | "doordash") {
  const link = liveLinks(brand, kitchen).find((l) => l.platform === platform);
  return link ? orderLinkUrl(link, "en") : null;
}

/** Every day 11:00–23:00 (canonical hours for every restaurant; PPP NDG's 16:00–03:00 exception never applies here). */
const DAILY_11_23 = {
  monday: [{ opens: "11:00", closes: "23:00" }],
  tuesday: [{ opens: "11:00", closes: "23:00" }],
  wednesday: [{ opens: "11:00", closes: "23:00" }],
  thursday: [{ opens: "11:00", closes: "23:00" }],
  friday: [{ opens: "11:00", closes: "23:00" }],
  saturday: [{ opens: "11:00", closes: "23:00" }],
  sunday: [{ opens: "11:00", closes: "23:00" }],
};

export const restaurantLocations: RestaurantLocation[] = [
  {
    id: NDG_LOCATION_ID,
    kitchen: "ndg",
    slug: "ndg",
    displayName: "Mythos & Go — Notre-Dame-de-Grâce",
    neighborhood: "Notre-Dame-de-Grâce",
    address: pppBusiness.address.line1,
    city: pppBusiness.address.city,
    province: pppBusiness.address.province,
    postalCode: pppBusiness.address.postalCode,
    phone: { display: pppBusiness.phone.display, e164: pppBusiness.phone.e164 },
    lifecycleStatus: "open",
    statusNote: null,
    openingHours: DAILY_11_23,
    specialHours: null,
    google: {
      listingUrl: pppBusiness.google.listingUrl,
      reviewsUrl: pppBusiness.google.reviewsUrl,
      directionsUrl: pppBusiness.google.directionsUrl,
      embedUrl: pppBusiness.google.embedUrl,
      rating: pppBusiness.googleProfile.rating,
      reviewCount: pppBusiness.googleProfile.reviewCount,
      lastSyncedAt: pppBusiness.googleProfile.lastSyncedAt,
    },
    social: emptySocial,
    ordering: {
      direct: true,
      uberEats: liveStore("ndg", "ubereats"),
      doorDash: liveStore("ndg", "doordash"),
      skip: null,
      tooGoodToGo: null,
      clover: null,
    },
    discovery: { birdeye: null, restoEnLigne: null },
    legacy: {},
    support: {
      directPhone: pppBusiness.phone.e164,
      directPhoneDisplay: pppBusiness.phone.display,
      email: null,
      marketplaceNote: true,
    },
    menuScope: "verified",
    seo: {
      titleEn: "Mythos & Go NDG — 6280 Av. Somerled, Montréal",
      titleFr: "Mythos & Go NDG — 6280 av. Somerled, Montréal",
      descriptionEn:
        "Order Greek street food — gyros, souvlaki, skewers and Greek salad — for pickup from Mythos & Go in Notre-Dame-de-Grâce.",
      descriptionFr:
        "Commandez de la cuisine de rue grecque — gyros, souvlaki, brochettes et salade grecque — pour emporter chez Mythos & Go à Notre-Dame-de-Grâce.",
    },
    storyEn: null,
    storyFr: null,
  },
  {
    id: "loc-saint-leonard",
    kitchen: "st-leonard",
    slug: "saint-leonard",
    displayName: "Mythos & Go — Saint-Léonard",
    neighborhood: "Saint-Léonard",
    address: "5839 Rue Jean-Talon E",
    city: "Montréal",
    province: "QC",
    postalCode: "H1S 1M4",
    phone: { display: pppBusiness.phone.display, e164: pppBusiness.phone.e164 },
    lifecycleStatus: "open",
    statusNote: null,
    openingHours: DAILY_11_23,
    specialHours: null,
    google: {
      listingUrl: null,
      reviewsUrl: null,
      ...mapsFor("Mythos & Go, 5839 Rue Jean-Talon E, Montréal, QC H1S 1M4"),
      rating: null,
      reviewCount: null,
      lastSyncedAt: null,
    },
    social: emptySocial,
    ordering: {
      ...emptyOrdering,
      uberEats: liveStore("st-leonard", "ubereats"),
      doorDash: liveStore("st-leonard", "doordash"),
    },
    discovery: { birdeye: null, restoEnLigne: null },
    legacy: {},
    support: {
      directPhone: pppBusiness.phone.e164,
      directPhoneDisplay: pppBusiness.phone.display,
      email: null,
      marketplaceNote: true,
    },
    menuScope: "not-published",
    seo: {
      titleEn: "Mythos & Go Saint-Léonard — 5839 Rue Jean-Talon E, Montréal",
      titleFr: "Mythos & Go Saint-Léonard — 5839 rue Jean-Talon E, Montréal",
      descriptionEn:
        "Find Mythos & Go at 5839 Rue Jean-Talon E in Saint-Léonard. See opening hours, directions, and the local Uber Eats listing.",
      descriptionFr:
        "Retrouvez Mythos & Go au 5839, rue Jean-Talon Est à Saint-Léonard. Consultez les heures, l’itinéraire et la fiche Uber Eats de cette cuisine.",
    },
    storyEn: null,
    storyFr: null,
  },
];

export function locationHours(loc: RestaurantLocation, lang: "en" | "fr" | "es") {
  return loc.statusNote ?? hoursText(kitchenForBrand(brand, loc.kitchen), lang);
}

export const openLocations = restaurantLocations.filter((l) => l.lifecycleStatus === "open");
export const comingSoonLocations = restaurantLocations.filter(
  (l) => l.lifecycleStatus === "coming_soon",
);
export const pastLocations = restaurantLocations.filter(
  (l) => l.lifecycleStatus === "closed" || l.lifecycleStatus === "temporarily_closed",
);

export function locationBySlug(slug: string) {
  return restaurantLocations.find((l) => l.slug === slug);
}

export function locationById(id: string) {
  return restaurantLocations.find((l) => l.id === id);
}

/** Only OPEN stores with Mythos & Go Direct enabled can start an in-app order. */
export function canOrder(loc: RestaurantLocation) {
  return loc.lifecycleStatus === "open" && loc.ordering.direct && loc.menuScope === "verified";
}

/** A browse-only kitchen must never inherit the previously selected kitchen's cart target. */
export function orderLocationId(selectedId: string | null | undefined): string | null {
  const store = selectedId ? locationById(selectedId) : undefined;
  return store && canOrder(store) ? store.id : null;
}

export function locationSocial(loc: RestaurantLocation) {
  return {
    facebook: loc.social.facebook ?? brandSocial.facebook,
    instagram: loc.social.instagram ?? brandSocial.instagram,
    tiktok: loc.social.tiktok ?? brandSocial.tiktok,
    x: loc.social.x ?? brandSocial.x,
  };
}

export const defaultLocation = restaurantLocations[0]!;
