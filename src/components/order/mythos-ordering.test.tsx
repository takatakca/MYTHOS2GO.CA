import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { OrderSheet } from "@/components/layout/order-sheet";
import { CartPanel } from "@/components/order/cart-panel";
import { ItemSheet } from "@/components/order/item-sheet";
import { getBrand, type BrandId } from "@/config/brands";
import { BrandProvider, useIsPPP, useOrderingChannels } from "@/context/brand";
import { PPPProvider, usePPP } from "@/context/ppp-store";
import { brandItems } from "@/lib/brand/facts";
import { menuRepository } from "@/lib/menu-repository";

vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
  useNavigate: () => () => Promise.resolve(),
}));

const store = vi.hoisted(() => ({ overrides: {} as Record<string, unknown> }));
vi.mock("@/context/ppp-store", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/context/ppp-store")>();
  return { ...actual, usePPP: () => ({ ...actual.usePPP(), ...store.overrides }) };
});

const dishes = brandItems(getBrand("mythos"));

function render(node: ReactNode, brandId: BrandId = "mythos", overrides = {}) {
  store.overrides = overrides;
  return renderToStaticMarkup(
    <BrandProvider brandId={brandId}>
      <PPPProvider>{node}</PPPProvider>
    </BrandProvider>,
  );
}

function Probe() {
  const { lang, tr } = usePPP();
  return (
    <p>
      {String(useIsPPP())} {useOrderingChannels("fr").length} {lang} {tr("popup.welcomeBack")}
    </p>
  );
}

describe("Mythos ordering", () => {
  it("is not PPP: no PPP stores, French first and its own name", () => {
    const html = render(<Probe />);
    expect(html).toContain("false 0 fr ");
    expect(html).not.toContain("PPP");
    expect(render(<Probe />, "ppp")).toMatch(/true 3 en .*PPP/);
  });

  it("opens a phone order sheet without PPP or a delivery app", () => {
    const html = render(<OrderSheet />, "mythos", { orderSheetOpen: true });
    expect(html).toContain('href="tel:+14509994999"');
    expect(html).toContain("6280 Av Somerled");
    expect(html).toContain("5839 Rue Jean-Talon E");
    expect(html).not.toMatch(/\bPPP\b|ubereats|doordash|skipthedishes|checkout/);
  });

  it("ends the cart with a call, never with the closed checkout", () => {
    const dish = dishes[0]!;
    const cart = [
      {
        lineId: "1",
        itemId: dish.id,
        quantity: 2,
        unitPrice: dish.price,
        selections: {},
        instructions: "",
      },
    ];
    const html = render(<CartPanel />, "mythos", { cartOpen: true, cart });
    expect(html).toContain("Appeler pour commander");
    expect(html).toContain("Rien n’est envoyé en ligne");
    expect(html).not.toMatch(/Continuer|\bPPP\b|ubereats|doordash|skipthedishes/);
  });

  it("only suggests Mythos dishes", () => {
    const own = new Set(dishes.map((d) => d.nameFr));
    const html = render(<ItemSheet item={dishes[0]!} onClose={() => {}} onSelectItem={() => {}} />);
    const foreign = menuRepository
      .getRelatedItems(dishes[0]!.id, null, 6)
      .filter((d) => !own.has(d.nameFr));
    for (const d of foreign) expect(html).not.toContain(d.nameFr);
    expect(dishes.slice(1, 7).some((d) => html.includes(d.nameFr))).toBe(true);
  });
});
