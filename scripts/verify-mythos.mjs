// Read-only verification. No cookies, secrets, redirects, orders or form submissions.
// Clone pppmtl exact (Matt 2026-12-14) sauf marque Mythos & Go + locations-72:
// canonical phone 450-999-4999, delivery 5.00 $, menu v3 shared.
import assert from "node:assert/strict";

const [, , address, expected] = process.argv;
assert.match(expected ?? "", /^[a-f0-9]{40}$/, "Supply the full deployed Git commit.");
const site = new URL(address);
assert.ok(
  site.protocol === "https:" ||
    (site.protocol === "http:" && ["localhost", "127.0.0.1"].includes(site.hostname)),
);
assert.equal(site.href, site.origin + "/", "Use a bare origin without credentials or query.");

async function read(path, type) {
  const result = await fetch(new URL(path, site), {
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });
  assert.equal(result.status, 200, path);
  assert.ok(result.headers.get("content-type")?.includes(type), path);
  return type === "application/json" ? result.json() : result.text();
}

const health = await read("/healthz", "application/json");
assert.equal(health.service, "mythos2go");
assert.equal(health.status, "ok");
assert.equal(health.commit, expected, "Wrong release on this host");
assert.equal(health.commitSource, "build", "The revision must be embedded at build time");
const catalog = await read("/api/mobile/v1/catalog", "application/json");
assert.equal(catalog.phone.e164, "+14509994999");
assert.equal(catalog.brands[0]?.id, "mythos", "Default brand first");
assert.ok(catalog.items.length >= 100, "Shared menu v3 items");
assert.ok(catalog.categories.length >= 5, "Shared menu v3 categories");
assert.equal(catalog.checkout.deliveryFeeCents, 500, "Delivery 5.00 $");
assert.deepEqual(catalog.checkout.deliveryLocationSlugs, ["ndg"]);
assert.ok(catalog.kitchens.some((k) => k.id === "ndg"));
assert.ok(catalog.locations.some((l) => /6280.*Somerled/.test(l.address)));
const routes = [
  "/",
  "/menu",
  "/order",
  "/checkout",
  "/locations",
  "/support",
  "/faq",
  "/track",
  "/help",
  "/about",
  "/offers",
  "/franchise",
  "/careers",
];
for (const path of routes) {
  const markup = await read(path, "text/html");
  assert.match(markup, /Mythos &amp; Go|Mythos & Go/i, path);
  assert.doesNotMatch(
    markup,
    /Something went wrong|Cannot read properties of (undefined|null)/i,
    path,
  );
}
const locations = await read("/locations", "text/html");
assert.match(locations, /Centre Eaton/, "locations-72 shown");
console.log(
  JSON.stringify({ origin: site.origin, commit: expected, items: catalog.items.length, pages: routes.length }),
);
