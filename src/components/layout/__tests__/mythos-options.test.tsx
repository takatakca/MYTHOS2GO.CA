import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { locationById, NDG_LOCATION_ID, orderLocationId } from "@/config/locations";
import { OrderSheet } from "@/components/layout/order-sheet";
import { LocationSheet } from "@/components/layout/location-sheet";
import { KitchenOptions } from "@/components/menu/kitchen-options";
import { CartPanel } from "@/components/order/cart-panel";
import { menuItems, type Lang, type OrderMode } from "@/data/menu";

const view = vi.hoisted(() => ({
  lang: "fr" as Lang,
  id: "",
  mode: "pickup" as OrderMode,
  cart: [] as Array<{
    lineId: string;
    itemId: string;
    quantity: number;
    unitPrice: number;
    instructions: string;
    selections: Record<string, string>;
  }>,
}));

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
  useNavigate: () => vi.fn(),
}));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({
    ...view,
    locationId: orderLocationId(view.id),
    cartOpen: true,
    orderSheetOpen: true,
    locationSheetOpen: true,
    t: (en: string, fr: string, es?: string) =>
      view.lang === "fr" ? fr : view.lang === "es" ? (es ?? en) : en,
  }),
  useSelectedRestaurantLocation: () => locationById(view.id),
  useSelectedLocation: () => null,
}));

describe.each([
  ["fr", "Salade grecque", "Petite", "Vérifier la commande", "Cet emplacement est fermé"],
  ["en", "Greek salad", "Small", "Review order", "This location is closed"],
  ["es", "Ensalada griega", "Pequeña", "Revisar el pedido", "Este local está cerrado"],
] as const)("Mythos ordering in %s", (lang, saladName, sizeName, review, closed) => {
  it("keeps the NDG cart separate from the open Saint-Léonard kitchen", () => {
    view.lang = lang;
    view.mode = "pickup";
    view.id = "loc-saint-leonard";
    const selector = renderToStaticMarkup(<LocationSheet />);
    expect(selector).toContain("Saint-Léonard");
    expect(selector).not.toContain(closed);
    for (const content of [
      renderToStaticMarkup(<KitchenOptions />),
      renderToStaticMarkup(<OrderSheet />),
    ]) {
      expect(content).toContain("tel:+14509994999");
      expect(content).toContain("5839 Rue Jean-Talon E");
      expect(content).toContain("IDyClIHmT96tBOcVimb0tA");
      expect(content).not.toContain('href="/order"');
    }
    view.id = NDG_LOCATION_ID;
    expect(renderToStaticMarkup(<OrderSheet />)).toContain('href="/order"');
    view.mode = "delivery";
    const delivery = renderToStaticMarkup(<OrderSheet />);
    expect(delivery).toContain("tel:+14509994999");
    expect(delivery).not.toMatch(
      /<input|href="\/order"|uber[eE]ats|doordash|skipthedishes|\$5\.00/i,
    );
  });

  it("renders the selected size and two-salad subtotal in the cart", () => {
    view.lang = lang;
    view.id = NDG_LOCATION_ID;
    view.mode = "pickup";
    const salad = menuItems.find((i) => i.id === "salade-grecque")!;
    const size = salad.modifierGroups!.find((g) => g.choices.some((c) => c.id === "petite"))!;
    view.cart = [
      {
        itemId: salad.id,
        lineId: "a",
        quantity: 2,
        unitPrice: salad.price!,
        instructions: "",
        selections: { [size.id]: "petite" },
      },
    ];
    const html = renderToStaticMarkup(<CartPanel />);
    for (const value of [saladName, sizeName, review, "$24.98"]) expect(html).toContain(value);
  });
});
