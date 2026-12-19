import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const header = readFileSync(new URL("../ppp-header.tsx", import.meta.url), "utf8");
const footer = readFileSync(new URL("../ppp-footer.tsx", import.meta.url), "utf8");
const rewardsPage = readFileSync(new URL("../../../routes/rewards.tsx", import.meta.url), "utf8");
const rewardsHome = readFileSync(new URL("../../home/rewards.tsx", import.meta.url), "utf8");
const promoTicker = readFileSync(
  new URL("../../marketing/promo-ticker.tsx", import.meta.url),
  "utf8",
);

describe("PPP Deals and Rewards public navigation", () => {
  it("routes both desktop and mobile Deals links to the existing /offers page", () => {
    expect(header.match(/navigation\.deals", href: "\/offers"/g)).toHaveLength(2);
    expect(header).not.toContain('href: "#deals"');
  });

  it("routes both Rewards links and the footer to the public rewards page", () => {
    expect(header.match(/navigation\.rewards", href: "\/rewards"/g)).toHaveLength(2);
    expect(footer).toContain('{ key: "navigation.rewards", to: "/rewards" }');
    expect(rewardsPage).toContain('createFileRoute("/rewards")');
  });

  it("does not claim inactive points or invite a broken registration flow", () => {
    expect(rewardsPage).toContain("Points are not being earned or tracked yet");
    expect(rewardsHome).toContain("Points are not being earned or tracked yet");
    expect(rewardsHome).not.toContain('href="#account"');
    expect(promoTicker).not.toContain("Points on every direct order");
  });
});

it("keeps the inactive subscription form out of the public footer", () => {
  expect(footer).not.toMatch(/<form\b|type="email"|S'abonner|Subscribe/);
  expect(footer).toContain('to="/phone-order"');
  expect(footer).toContain('to: "/offers"');
});

it("only sends customers to a published marketplace for the correct kitchen", async () => {
  const { livePresence } = await import("@/config/presence-directory");
  const { restaurantLocations } = await import("@/config/locations");
  const local = restaurantLocations.find((loc) => loc.kitchen === "st-leonard")!;
  expect(local.ordering.uberEats).toMatch(/^https:\/\/www\.ubereats\.com\//);
  expect(livePresence("ordering")).toMatchObject([
    { name: "Uber Eats", locationScope: local.id, url: local.ordering.uberEats },
  ]);
});
