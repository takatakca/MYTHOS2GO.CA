import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { locationById, NDG_LOCATION_ID, orderLocationId } from "@/config/locations";
import type { Lang } from "@/data/menu";
import { SignedOutHero } from "../signed-out-hero";

const view = vi.hoisted(() => ({ lang: "fr" as Lang, id: "", cart: [] as string[] }));

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({
    ...view,
    locationId: orderLocationId(view.id),
    t: (en: string, fr: string, es: string) => ({ en, fr, es })[view.lang],
  }),
  useSelectedRestaurantLocation: () => locationById(view.id),
}));

it.each([
  ["fr", "Mon compte", "Voir le menu", "Voir les options de la cuisine"],
  ["en", "My account", "View the menu", "View kitchen options"],
  ["es", "Mi cuenta", "Ver el menú", "Ver opciones del restaurante"],
] as const)(
  "provides guest navigation for the selected kitchen in %s",
  (lang, heading, menu, options) => {
    const render = () => renderToStaticMarkup(<SignedOutHero accountsAvailable={false} />);
    view.lang = lang;
    view.id = NDG_LOCATION_ID;
    view.cart = [];
    const ndg = render();
    for (const text of [heading, menu, "tel:+14509994999", 'href="/menu"', "Somerled"]) {
      expect(ndg).toContain(text);
    }
    expect(ndg).not.toMatch(/<form|<input|href="\/(account|checkout|gift-cards|order)/);
    view.cart = ["salade-grecque"];
    expect(render()).toContain('href="/checkout"');
    view.id = "loc-saint-leonard";
    const saintLeonard = render();
    for (const text of [heading, options, "tel:+14509994999", "5839 Rue Jean-Talon E"]) {
      expect(saintLeonard).toContain(text);
    }
    expect(saintLeonard).not.toMatch(/Somerled|href="\/checkout"/);
  },
);
