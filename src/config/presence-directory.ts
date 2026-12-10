/**
 * Editorial directory of every place Mythos & Go can be found online.
 *
 * Strictly derived from `external-presence.ts` and `locations.ts` — no URL,
 * rating or review text is invented here. No legacy identity is carried
 * over from any other brand.
 */

import { externalPresence } from "@/config/external-presence";
import { pppBusiness } from "@/config/business";
import { NDG_LOCATION_ID, restaurantLocations } from "@/config/locations";

export type PresenceCategory = "social" | "review" | "directory" | "ordering" | "legacy";
export type PresenceStatus = "active" | "legacy" | "unverified";
export type PresenceIconKey =
  | "facebook"
  | "instagram"
  | "tiktok"
  | "x"
  | "google"
  | "yelp"
  | "tripadvisor"
  | "birdeye"
  | "resto-en-ligne"
  | "trustindex"
  | "too-good-to-go"
  | "order-online"
  | "setmore"
  | "linktree"
  | "uber-eats"
  | "doordash"
  | "skip";

export interface PresenceRecord {
  id: string;
  name: string;
  category: PresenceCategory;
  url: string | null;
  /** "brand" or a `RestaurantLocation.id`. */
  locationScope: "brand" | string;
  status: PresenceStatus;
  blurbEn: string;
  blurbFr: string;
  blurbEs?: string;
  iconKey: PresenceIconKey;
}

const saintLeonard = restaurantLocations.find((l) => l.kitchen === "st-leonard");
const ndg = restaurantLocations.find((l) => l.id === NDG_LOCATION_ID)!;

export const presenceDirectory: PresenceRecord[] = [
  // ---------------------------------------------------------------- social
  {
    id: "social-facebook-brand",
    name: "Facebook",
    category: "social",
    url: externalPresence.social.facebook,
    locationScope: "brand",
    status: "active",
    blurbEn: "Mythos & Go's main Facebook page — announcements, promos and kitchen updates.",
    blurbFr:
      "La page Facebook principale de Mythos & Go — annonces, promos et nouvelles de la cuisine.",
    iconKey: "facebook",
  },
  {
    id: "social-facebook-ndg",
    name: "Facebook — NDG",
    category: "social",
    url: externalPresence.social.facebookNdg,
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "The Facebook page for the Notre-Dame-de-Grâce kitchen.",
    blurbFr: "La page Facebook de la cuisine de Notre-Dame-de-Grâce.",
    iconKey: "facebook",
  },
  {
    id: "social-instagram",
    name: "Instagram",
    category: "social",
    url: externalPresence.social.instagram,
    locationScope: "brand",
    status: "active",
    blurbEn: "Food photos, drops and behind-the-counter moments from Mythos & Go.",
    blurbFr: "Photos de plats, nouveautés et coulisses du comptoir Mythos & Go.",
    iconKey: "instagram",
  },
  {
    id: "social-tiktok",
    name: "TikTok",
    category: "social",
    url: externalPresence.social.tiktok,
    locationScope: "brand",
    status: "active",
    blurbEn:
      "Short clips from the Mythos & Go kitchen — historically posted under the Montréal-Nord handle.",
    blurbFr:
      "Courtes vidéos de la cuisine Mythos & Go — publiées historiquement sous le compte Montréal-Nord.",
    iconKey: "tiktok",
  },
  {
    id: "social-x",
    name: "X",
    category: "social",
    url: externalPresence.social.x,
    locationScope: "brand",
    status: "active",
    blurbEn: "Quick updates on X — historically the Montréal-Nord handle.",
    blurbFr: "Mises à jour rapides sur X — historiquement le compte Montréal-Nord.",
    iconKey: "x",
  },
  // --------------------------------------------------------------- reviews
  {
    id: "review-google",
    name: "Google",
    category: "review",
    url: pppBusiness.google.listingUrl,
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "Read and leave a Google review for the NDG location — Mythos & Go's primary listing.",
    blurbFr:
      "Lisez et laissez un avis Google pour l'emplacement NDG — la fiche principale de Mythos & Go.",
    iconKey: "google",
  },
  {
    id: "review-birdeye",
    name: "Birdeye",
    category: "review",
    url: externalPresence.discovery.birdeye,
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "An aggregated review profile for the NDG location.",
    blurbFr: "Un profil d'avis agrégés pour l'emplacement NDG.",
    iconKey: "birdeye",
  },
  // ------------------------------------------------------------ directory
  {
    id: "directory-resto-en-ligne",
    name: "RestoEnLigne",
    category: "directory",
    url: externalPresence.discovery.restoEnLigne,
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "Mythos & Go's directory entry on RestoEnLigne for the NDG location.",
    blurbFr: "La fiche de Mythos & Go sur RestoEnLigne pour l'emplacement NDG.",
    iconKey: "resto-en-ligne",
  },
  // Storefronts are specific to a kitchen, never a group-wide ordering link.
  ...(saintLeonard?.ordering.uberEats
    ? [
        {
          id: "ordering-uber-eats-saint-leonard",
          name: "Uber Eats",
          category: "ordering",
          url: saintLeonard.ordering.uberEats,
          locationScope: saintLeonard.id,
          status: "active",
          blurbEn: "Check the menu and availability at 5839 Rue Jean-Talon E in Saint-Léonard.",
          blurbFr:
            "Vérifiez le menu et la disponibilité au 5839, rue Jean-Talon Est à Saint-Léonard.",
          blurbEs: "Consulta el menú y la disponibilidad en 5839 Rue Jean-Talon E, Saint-Léonard.",
          iconKey: "uber-eats",
        } satisfies PresenceRecord,
      ]
    : []),
  {
    id: "ordering-uber-eats",
    name: "Uber Eats",
    category: "ordering",
    url: externalPresence.ordering.uberEats,
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "Order Mythos & Go NDG for delivery or pickup through Uber Eats.",
    blurbFr: "Commandez Mythos & Go NDG en livraison ou cueillette sur Uber Eats.",
    iconKey: "uber-eats",
  },
  {
    id: "ordering-doordash",
    name: "DoorDash",
    category: "ordering",
    url: externalPresence.ordering.doorDash,
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "Order Mythos & Go NDG for delivery or pickup through DoorDash.",
    blurbFr: "Commandez Mythos & Go NDG en livraison ou cueillette sur DoorDash.",
    iconKey: "doordash",
  },
  {
    id: "ordering-skip",
    name: "SkipTheDishes",
    category: "ordering",
    url: externalPresence.ordering.skip,
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "Order Mythos & Go NDG for delivery or pickup through Skip.",
    blurbFr: "Commandez Mythos & Go NDG en livraison ou cueillette sur Skip.",
    iconKey: "skip",
  },
];

export function presenceByCategory(category: PresenceCategory) {
  return presenceDirectory.filter((p) => p.category === category);
}

export function activePresence() {
  return presenceDirectory.filter((p) => p.status !== "legacy");
}

export function legacyPresence() {
  return presenceDirectory.filter((p) => p.status === "legacy");
}

/** Records that are current AND actually have a destination to send people to. */
export function livePresence(category?: PresenceCategory) {
  return presenceDirectory.filter(
    (p) => p.status !== "legacy" && !!p.url && (!category || p.category === category),
  );
}

/** Factual counts for the page header — derived, never hardcoded. */
export function presenceCounts() {
  const live = livePresence();
  return {
    total: live.length,
    social: live.filter((p) => p.category === "social").length,
    ordering: live.filter((p) => p.category === "ordering").length,
    reviews: live.filter((p) => p.category === "review" || p.category === "directory").length,
  };
}

/** Short, human location context for a record ("NDG", "Montréal-Nord"…). */
export function presenceLocationLabel(record: PresenceRecord): string | null {
  if (record.locationScope === "brand") return null;
  return restaurantLocations.find((l) => l.id === record.locationScope)?.neighborhood ?? null;
}

export { ndg };
