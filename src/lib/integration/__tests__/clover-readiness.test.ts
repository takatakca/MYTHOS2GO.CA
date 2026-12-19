import { afterEach, describe, expect, it, vi } from "vitest";
import { credentialPresence } from "../core/credentials.server";
import {
  cloverCheckoutConfigured,
  cloverMerchantId,
  cloverReadiness,
} from "../providers/clover/config.server";
import {
  createHostedCheckout,
  fetchDefaultTaxRates,
  fetchLiveInventory,
  resetCloverCachesForTests,
} from "../providers/clover/api.server";
import { priceCloverCart } from "../providers/clover/checkout";
import { cloverOrderAdapter } from "../providers/clover/orders";
import { cloverSlotFor, cloverSnapshot } from "@/data/clover/overlay";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  resetCloverCachesForTests();
});

describe("Clover payment safety gate", () => {
  const locationId = "loc-ndg-somerled";

  function credentials() {
    vi.stubEnv("CLOVER_MERCHANT_ID", "merchant-for-test");
    vi.stubEnv("MYTHOS_NDG_CLOVER_MERCHANT_ID", "merchant-for-test");
    vi.stubEnv("CLOVER_ECOMM_PRIVATE_KEY", "checkout-for-test");
    vi.stubEnv("CLOVER_WEBHOOK_SECRET", "webhook-for-test");
  }

  function liveCredentials() {
    credentials();
    vi.stubEnv("CLOVER_ENV", "production");
    vi.stubEnv("DATABASE_URL", "postgres://test:test@db.invalid/test");
    vi.stubEnv("CLOVER_API_TOKEN", "rest-for-test");
  }

  it.each([undefined, "", "another-kitchen", "MERCHANT-FOR-TEST", "merchant-for-test "])(
    "blocks live Clover before any request when the NDG binding is %j",
    async (expected) => {
      liveCredentials();
      vi.stubEnv("MYTHOS_NDG_CLOVER_MERCHANT_ID", expected);
      const network = vi.fn();
      vi.stubGlobal("fetch", network);
      expect(cloverMerchantId()).toBeUndefined();
      expect(cloverCheckoutConfigured(locationId)).toBe(false);
      expect(cloverReadiness(locationId)).toMatchObject({
        merchantIdSet: true,
        ndgMerchantMatched: false,
        checkoutReady: false,
      });
      expect(
        await createHostedCheckout({
          customer: {},
          shoppingCart: { lineItems: [] },
          redirectUrls: { success: "", failure: "", cancel: "" },
        }),
      ).toMatchObject({ ok: false, reason: "not_configured" });
      expect(network).not.toHaveBeenCalled();
      expect(JSON.stringify([credentialPresence(), cloverReadiness(locationId)])).not.toMatch(
        /merchant-for-test|another-kitchen|rest-for-test|checkout-for-test|webhook-for-test/i,
      );
    },
  );

  it("requires an exact, nonblank merchant match for NDG alone", () => {
    liveCredentials();
    expect(cloverCheckoutConfigured(locationId)).toBe(true);
    expect(cloverReadiness(locationId).ndgMerchantMatched).toBe(true);
    expect(cloverCheckoutConfigured("loc-saint-leonard")).toBe(false);
    expect(cloverCheckoutConfigured("PPP-NDG")).toBe(false);
    for (const invalid of [undefined, "", "   ", "merchant-for-test "]) {
      vi.stubEnv("CLOVER_MERCHANT_ID", invalid);
      vi.stubEnv("MYTHOS_NDG_CLOVER_MERCHANT_ID", invalid);
      expect(cloverCheckoutConfigured(locationId)).toBe(false);
    }
  });

  it("does not reuse cached inventory or tax rates across merchant or environment changes", async () => {
    liveCredentials();
    const network = vi.fn(async (url: string) => {
      const elements = url.includes("/tax_rates")
        ? [{ isDefault: true, rate: 500000, name: "GST" }]
        : [];
      return Response.json({ elements });
    });
    vi.stubGlobal("fetch", network);
    const read = () => Promise.all([fetchLiveInventory(), fetchDefaultTaxRates()]);
    expect(await read()).toEqual([expect.any(Object), expect.any(Array)]);
    expect(network).toHaveBeenCalledTimes(4);
    vi.stubEnv("CLOVER_MERCHANT_ID", "another-kitchen");
    expect(await read()).toEqual([null, null]);
    expect(network).toHaveBeenCalledTimes(4);
    vi.stubEnv("MYTHOS_NDG_CLOVER_MERCHANT_ID", "another-kitchen");
    await read();
    expect(network).toHaveBeenCalledTimes(8);
    vi.stubEnv("CLOVER_ENV", "sandbox");
    await read();
    expect(network).toHaveBeenCalledTimes(12);
  });

  it("bypasses the five-minute cache at submission and never returns stale data on failure", async () => {
    liveCredentials();
    const network = vi.fn(async () => Response.json({ elements: [] }));
    vi.stubGlobal("fetch", network);
    expect(await fetchLiveInventory(1000)).not.toBeNull();
    expect(await fetchLiveInventory(1100)).not.toBeNull();
    expect(network).toHaveBeenCalledTimes(3);
    network.mockImplementation(async () => Response.json({}, { status: 503 }));
    expect(await fetchLiveInventory(1200, false)).toBeNull();
    expect(network).toHaveBeenCalledTimes(6);
  });

  it("never starts real production charges with an in-memory order store", () => {
    credentials();
    vi.stubEnv("CLOVER_ENV", "production");
    vi.stubEnv("CLOVER_API_TOKEN", "rest-for-test");
    vi.stubEnv("DATABASE_URL", "");
    for (const nodeEnv of ["production", "development", "test"]) {
      vi.stubEnv("NODE_ENV", nodeEnv);
      expect(cloverCheckoutConfigured(locationId)).toBe(false);
    }
    expect(cloverReadiness(locationId)).toMatchObject({
      durableOrderStore: false,
      checkoutReady: false,
    });
  });

  it("opens production checkout only with the PostgreSQL store and the Clover REST token", () => {
    credentials();
    vi.stubEnv("CLOVER_ENV", "");
    vi.stubEnv("DATABASE_URL", "postgres://ppp_app:pw@db:5432/pppmtl");
    vi.stubEnv("CLOVER_API_TOKEN", "");
    vi.stubEnv("CLOVER_API_KEY", "");
    expect(cloverCheckoutConfigured(locationId)).toBe(false);
    vi.stubEnv("CLOVER_API_TOKEN", "rest-for-test");
    expect(cloverCheckoutConfigured(locationId)).toBe(true);
    expect(cloverReadiness(locationId)).toMatchObject({
      environment: "production",
      durableOrderStore: true,
      checkoutReady: true,
    });
    vi.stubEnv("CLOVER_WEBHOOK_SECRET", "");
    expect(cloverCheckoutConfigured(locationId)).toBe(false);
  });

  it("allows only configured test/sandbox checkout and requires webhook verification", () => {
    credentials();
    vi.stubEnv("MYTHOS_NDG_CLOVER_MERCHANT_ID", undefined);
    vi.stubEnv("DATABASE_URL", "");
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("CLOVER_ENV", "sandbox");
    expect(cloverReadiness(locationId).ndgMerchantMatched).toBeNull();
    expect(cloverCheckoutConfigured(locationId)).toBe(true);
    vi.stubEnv("CLOVER_WEBHOOK_SECRET", "");
    expect(cloverCheckoutConfigured(locationId)).toBe(false);
  });

  it("never quotes a production card checkout using an unverified snapshot", async () => {
    credentials();
    vi.stubEnv("CLOVER_ENV", "production");
    vi.stubEnv("CLOVER_API_TOKEN", "");
    vi.stubEnv("CLOVER_API_KEY", "");
    const result = await cloverOrderAdapter.quoteOrder({
      locationId,
      orderType: "PICKUP",
      lines: [],
      customer: {
        takatakCustomerId: null,
        externalCustomerId: null,
        preferredName: null,
        email: null,
        phone: null,
        phoneVerified: false,
      },
      deliveryAddress: null,
      notes: "",
    });
    expect(result).toMatchObject({ ok: false, code: "provider_error" });
  });

  it("rejects fractional, non-finite and oversized quantities at the Clover price boundary", () => {
    for (const quantity of [0, -1, 1.5, NaN, Infinity, 51]) {
      const result = priceCloverCart(
        [
          {
            siteItemId: "pita-wrap-mixte-shish-taouk-shawarma",
            quantity,
            notes: "",
            selections: {},
          },
        ],
        cloverSnapshot,
        cloverSlotFor,
      );
      expect(result).toMatchObject({ ok: false, code: "menu_changed" });
    }
  });
});
