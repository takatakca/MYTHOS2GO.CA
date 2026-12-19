import foodPizza from "@/assets/food-pizza.jpg";
import foodChicken from "@/assets/food-chicken.jpg";
import foodPoutine from "@/assets/food-poutine.jpg";
import foodPita from "@/assets/food-pita.jpg";
import foodBurger from "@/assets/food-burger.jpg";
import foodDessert from "@/assets/food-dessert.jpg";
import comboPita from "@/assets/combo-pita.jpg";
import comboBurger from "@/assets/combo-burger.jpg";
import menuRotisserie from "@/assets/menu-rotisserie.jpg";

import { mythosCategory, mythosDish } from "@/data/mythos-menu";
import { pppBusiness } from "@/config/business";
import { brandDishIds, DEFAULT_BRAND_ID, getBrand } from "@/config/brands";
import { cloverItemMap } from "@/config/clover-item-map";
import { externalPresence } from "@/config/external-presence";
import { generatedCategories, generatedItems } from "@/data/catalog.generated";
import { mostOrderedItemIds } from "@/data/collections.generated";
import { withClover } from "@/data/clover/overlay";
import type { ModifierChoice, ModifierGroup } from "@/data/catalog-types";

export type { ModifierChoice, ModifierGroup };

export type { Lang } from "@/i18n/types";
export type OrderMode = "pickup" | "delivery";

export interface MenuCategory {
  id: string;
  slug: string;
  nameEn: string;
  nameFr: string;
  /** Optional Spanish name. Absent = the English name is shown. */
  nameEs?: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  aliasesEn: string[];
  aliasesFr: string[];
  /** Optional Spanish search aliases; trilingual synonyms also come from food-terms. */
  aliasesEs?: string[];
  image: string;
  sortOrder: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  nameEn: string;
  nameFr: string;
  /** Optional Spanish name. Absent = the English name is shown. */
  nameEs?: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  aliasesEn: string[];
  aliasesFr: string[];
  /** Optional Spanish search aliases; trilingual synonyms also come from food-terms. */
  aliasesEs?: string[];
  image: string;
  /** CAD. null when pricing is configured per location and not confirmed here. */
  price: number | null;
  /** Struck-through reference price when a configured promo is active. */
  compareAtPrice?: number | null;
  isAvailable: boolean;
  badges: Array<"popular" | "new" | "deal">;
  locationIds: string[];
  /** Clover's option groups for this item (min / max and option prices from Clover). */
  modifierGroups?: ModifierGroup[];
  /**
   * The Clover inventory item behind this site slot (`src/config/clover-item-map.ts`); null when the slot has
   * none, and then the item cannot be ordered online.
   */
  cloverItemId?: string | null;
}

export interface Offer {
  id: string;
  titleEn: string;
  titleFr: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  image: string;
  price: number | null;
  compareAtPrice?: number | null;
  locationIds: string[];
  modes: OrderMode[];
  startsAt: string | null;
  endsAt: string | null;
}

export interface Location {
  id: string;
  slug: string;
  name: string;
  address: string;
  city: string;
  province: string;
  postalCode: string | null;
  phone: string | null;
  /** null when hours are not confirmed for this location. */
  hours: string | null;
  services: string[];
  channels: Array<{ id: string; label: string; kind: "direct" | "marketplace" | "surplus" }>;
  status: "open" | "coming-soon";
  /**
   * Customer handoff destinations. Every value is per-location and configurable;
   * `null` means "not configured yet" and the UI hides the shortcut.
   */
  links: {
    directPickupUrl: string | null;
    directDeliveryUrl: string | null;
    uberEatsUrl: string | null;
    doorDashUrl: string | null;
    skipUrl: string | null;
    tooGoodToGoUrl: string | null;
    phoneOrderNumber: string | null;
  };
}

const NDG = "loc-ndg-somerled";

const allCategories: MenuCategory[] = generatedCategories.map((c) => ({ ...c }));

/**
 * 175 published NDG items across 17 categories, generated from the restaurant's
 * live ordering menu. Facts (names, prices, promos, option groups) are real;
 * customer-facing wording is Mythos & Go's own.
 */
const popularSet = new Set(mostOrderedItemIds);

/**
 * Every site item carries its Clover item's real price, options, photo and availability (`withClover`); the
 * names, categories and placement stay the site's own.
 */
/** The whole shared Clover catalog (sister brands read their dishes from here). */
export const catalogItems: MenuItem[] = generatedItems.map((generated) => {
  const i = withClover(generated);
  return {
    ...i,
    badges: [
      ...(popularSet.has(i.id) ? (["popular"] as const) : []),
      ...(i.compareAtPrice ? (["deal"] as const) : []),
    ] as MenuItem["badges"],
    locationIds: [NDG],
  };
});

/**
 * What THIS site sells: only the dishes of the home brand (Mythos & Go), picked through the owner's Clover ids
 * (src/config/brands.ts). The catalog is shared; the storefront is not.
 */
const siteIdByClover = new Map(cloverItemMap.map((slot) => [slot.clover, slot.site]));
const homeSiteIds = new Set(
  brandDishIds(getBrand(DEFAULT_BRAND_ID))
    .map((cloverId) => siteIdByClover.get(cloverId))
    .filter((id): id is string => Boolean(id)),
);
export const menuItems: MenuItem[] = catalogItems
  .filter((i) => homeSiteIds.has(i.id))
  .map(mythosDish);
export const categories: MenuCategory[] = allCategories.flatMap((c) => {
  const first = menuItems.find((item) => item.categoryId === c.id);
  return first ? [mythosCategory(c, first)] : [];
});

/** No Mythos & Go promotion is confirmed in the canonical data: none is shown (never invented). */
export const offers: Offer[] = [];

export const locations: Location[] = [
  {
    id: NDG,
    slug: "notre-dame-de-grace",
    name: `Mythos & Go ${pppBusiness.shortLocationName}`,
    address: pppBusiness.address.line1,
    city: pppBusiness.address.city,
    province: pppBusiness.address.province,
    postalCode: pppBusiness.address.postalCode,
    phone: pppBusiness.phone.display,
    hours: null,
    services: pppBusiness.serviceOptions.map((service) => service.en),
    channels: [
      { id: "direct", label: "Mythos & Go Direct", kind: "direct" },
      ...(externalPresence.ordering.uberEats
        ? [{ id: "ubereats", label: "Uber Eats", kind: "marketplace" as const }]
        : []),
      ...(externalPresence.ordering.doorDash
        ? [{ id: "doordash", label: "DoorDash", kind: "marketplace" as const }]
        : []),
    ],
    status: "open",
    links: {
      directPickupUrl: null,
      directDeliveryUrl: null,
      uberEatsUrl: externalPresence.ordering.uberEats,
      doorDashUrl: externalPresence.ordering.doorDash,
      skipUrl: externalPresence.ordering.skip,
      /** No confirmed NDG Too Good To Go listing — the MTL-Nord one is legacy. */
      tooGoodToGoUrl: null,
      phoneOrderNumber: pppBusiness.phone.e164,
    },
  },
];

export function categoryById(id: string) {
  return categories.find((c) => c.id === id);
}

export function itemsInCategory(categoryId: string) {
  return menuItems.filter((i) => i.categoryId === categoryId);
}
