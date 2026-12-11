import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cloverSnapshot, siteModifierGroups } from "@/data/clover/overlay";
import { chosenOptions, defaultSelections } from "@/lib/modifiers";
import type { UniversalOrderDraft } from "../core/contracts";
import {
  createHostedCheckout,
  fetchDefaultTaxRates,
  fetchLiveInventory,
} from "../providers/clover/api.server";
import { cloverOrderSubmitAdapter, priceForInterac } from "../providers/clover/orders";

vi.mock("../providers/clover/api.server", () => ({
  createHostedCheckout: vi.fn(),
  fetchLiveInventory: vi.fn(),
  fetchDefaultTaxRates: vi.fn(),
}));

const pita = "R06FJ1J754K70";
const trio = "3QY9F5VJ8QFNP";
const upgrade = "petite-frite-pepsi";

function draft(): UniversalOrderDraft {
  const groups = siteModifierGroups(pita);
  const selections = {
    ...defaultSelections(groups),
    "7N9HSSY8CMG0P": "pita",
    EQ6FJA7SN0N7E: "sauce-a-lail",
    [trio]: upgrade,
  };
  const modifiers = chosenOptions(groups, selections).flatMap(({ group, choices }) =>
    choices.map((choice) => ({
      groupId: group.id,
      choiceId: choice.id,
      externalChoiceId: null,
      priceDelta: Math.round((choice.priceDelta ?? 0) * 100),
    })),
  );
  return {
    locationId: "loc-ndg-somerled",
    orderType: "PICKUP",
    notes: "",
    deliveryAddress: null,
    customer: {
      takatakCustomerId: null,
      externalCustomerId: null,
      preferredName: null,
      email: null,
      phone: null,
      phoneVerified: false,
    },
    lines: [
      {
        productId: "pita-wrap-gyros",
        externalProductId: pita,
        quantity: 2,
        unitPrice: 849,
        modifiers,
        notes: "",
      },
    ],
  };
}

function card(order: UniversalOrderDraft) {
  return cloverOrderSubmitAdapter.createOrder(order, order.locationId, "test-only", {
    orderId: "test-only",
  });
}

describe("Mythos NDG price agreement before requesting money", () => {
  beforeEach(() => {
    vi.stubEnv("CLOVER_ENV", "production");
    vi.stubEnv("CLOVER_MERCHANT_ID", "test-only");
    vi.stubEnv("MYTHOS_NDG_CLOVER_MERCHANT_ID", "test-only");
    vi.stubEnv("CLOVER_ECOMM_PRIVATE_KEY", "test-only");
    vi.stubEnv("CLOVER_WEBHOOK_SECRET", "test-only");
    vi.stubEnv("CLOVER_API_TOKEN", "test-only");
    vi.stubEnv("CLOVER_TAX_RATES", "");
    vi.stubEnv("DATABASE_URL", "postgres://test:test@db.invalid/test");
    vi.stubGlobal(
      "fetch",
      vi.fn(() => {
        throw new Error("Network disabled");
      }),
    );
    vi.mocked(fetchLiveInventory).mockResolvedValue(cloverSnapshot);
    vi.mocked(fetchDefaultTaxRates).mockResolvedValue(null);
    vi.mocked(createHostedCheckout).mockResolvedValue({
      ok: true,
      href: "https://test.invalid",
      checkoutSessionId: "test-only",
      expiresAt: null,
    });
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.resetAllMocks();
  });

  async function refuse(order: UniversalOrderDraft) {
    const error = { ok: false, error: { code: "menu_changed" } };
    expect(await card(order)).toMatchObject(error);
    expect(await priceForInterac(order, "test-only")).toMatchObject(error);
    expect(fetchLiveInventory).toHaveBeenCalledTimes(2);
    expect(fetchLiveInventory).toHaveBeenCalledWith(expect.any(Number), false);
    expect(fetchDefaultTaxRates).not.toHaveBeenCalled();
    expect(createHostedCheckout).not.toHaveBeenCalled();
    expect(fetch).not.toHaveBeenCalled();
  }

  it.each([
    [1, 0],
    [0, 1],
    [1, -1],
    [-1, 0],
  ])("rejects a base change of %i and extra change of %i cent(s)", async (base, extra) => {
    const current = structuredClone(cloverSnapshot);
    current.items.find((i) => i.id === pita)!.price += base;
    current.modifierGroups
      .find((g) => g.id === trio)!
      .modifiers.find((m) => m.slug === upgrade)!.price += extra;
    vi.mocked(fetchLiveInventory).mockResolvedValue(current);
    await refuse(draft());
  });

  it("rejects a missing group, including an upgrade no longer offered by Clover", async () => {
    const current = structuredClone(cloverSnapshot);
    current.modifierGroups = current.modifierGroups.filter((g) => g.id !== trio);
    vi.mocked(fetchLiveInventory).mockResolvedValue(current);
    await refuse(draft());
  });

  it("checks each line even if price changes cancel across two lines", async () => {
    const order = draft();
    order.lines.push(structuredClone(order.lines[0]!));
    order.lines[0]!.unitPrice = 848;
    order.lines[1]!.unitPrice = 850;
    await refuse(order);
  });

  it("accepts unchanged prices with reordered options, and agrees on 26.98 CAD before tax", async () => {
    const order = draft();
    order.lines[0]!.modifiers.reverse();
    const expected = { ok: true, data: { subtotal: 2698 } };
    expect(await card(order)).toMatchObject(expected);
    expect(await priceForInterac(order, "test-only")).toMatchObject(expected);
    expect(createHostedCheckout).toHaveBeenCalledTimes(1);
    expect(vi.mocked(createHostedCheckout).mock.calls[0]?.[0].shoppingCart.lineItems).toMatchObject(
      [{ price: 1349, unitQty: 2 }],
    );
    expect(fetch).not.toHaveBeenCalled();
  });
});
