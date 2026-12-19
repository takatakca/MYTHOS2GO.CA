import type { LocationLifecycle, RestaurantLocation } from "@/config/locations";

export type StoryStatus = "past" | "present" | "next" | "paused";

export interface StoryMilestone {
  id: string;
  status: StoryStatus;
  place: { en: string; fr: string };
  note: { en: string; fr: string; es: string };
}

const storyPlaces = [
  { id: "loc-ndg-somerled", place: { en: "NDG", fr: "NDG" } },
  { id: "loc-saint-leonard", place: { en: "Saint-Léonard", fr: "Saint-Léonard" } },
] as const;

const lifecycleCopy: Record<
  LocationLifecycle,
  { status: StoryStatus; note: StoryMilestone["note"] }
> = {
  open: { status: "present", note: { en: "Open now", fr: "Ouvert", es: "Abierto" } },
  temporarily_closed: {
    status: "paused",
    note: { en: "Temporarily closed", fr: "Fermé temporairement", es: "Cerrado temporalmente" },
  },
  closed: { status: "past", note: { en: "Closed", fr: "Fermé", es: "Cerrado" } },
  coming_soon: { status: "next", note: { en: "Coming soon", fr: "Bientôt", es: "Próximamente" } },
};

/**
 * The franchise story is historical, but its operational labels must always
 * agree with the single source of truth for store lifecycle status.
 */
export function buildStoryTimeline(
  locations: readonly Pick<RestaurantLocation, "id" | "lifecycleStatus">[],
): StoryMilestone[] {
  return storyPlaces.map(({ id, place }) => {
    const location = locations.find((entry) => entry.id === id);
    if (!location) throw new Error(`Missing Mythos & Go story location: ${id}`);

    const current = lifecycleCopy[location.lifecycleStatus];
    const note = current.note;

    return { id, status: current.status, place, note };
  });
}
