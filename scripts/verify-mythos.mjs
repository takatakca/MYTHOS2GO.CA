// Read-only verification. No cookies, secrets, redirects, orders or form submissions.
import assert from "node:assert/strict";

const [, , address, expected] = process.argv;
assert.match(expected ?? "", /^[a-f0-9]{40}$/, "Supply the full deployed Git commit.");
const site = new URL(address);
assert.ok(
  site.protocol === "https:" ||
    (site.protocol === "http:" && ["localhost", "127.0.0.1"].includes(site.hostname)),
);
assert.equal(
  site.href,
  site.origin + "/",
  "Use a bare origin without credentials or query parameters.",
);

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
const catalog = await read("/api/mobile/v1/catalog", "application/json");
assert.deepEqual(catalog.kitchens.map((k) => k.id).sort(), ["ndg", "st-leonard"]);
for (const kitchen of catalog.kitchens) {
  assert.deepEqual(kitchen.hours, { opens: "11:00", closes: "23:00" });
}
assert.equal(catalog.items.length, 12);
assert.equal(catalog.categories.length, 7);
for (const record of [...catalog.items, ...catalog.categories]) {
  for (const lang of ["fr", "en", "es"]) {
    assert.ok(record.name[lang]?.trim() && record.description[lang]?.trim(), record.id);
  }
}
assert.equal(catalog.items.find((item) => item.id === "salade-grecque")?.price, 12.49);
assert.equal(catalog.checkout.deliveryFeeCents, null);
assert.deepEqual(catalog.checkout.deliveryLocationSlugs, []);
assert.deepEqual(catalog.checkout.deliveryAreas, []);
const routes = [
  "/",
  "/menu",
  "/order",
  "/checkout",
  "/locations/ndg",
  "/locations/saint-leonard",
  "/support",
  "/faq",
  "/track",
];
for (const path of routes) {
  const markup = await read(path, "text/html");
  assert.match(markup, /<h1[ >]/i, path);
  assert.match(markup, /Mythos &amp; Go/i, path);
  assert.doesNotMatch(
    markup,
    /Something went wrong|Cannot read properties of (undefined|null)/i,
    path,
  );
}
console.log(
  JSON.stringify({
    origin: site.origin,
    commit: expected,
    renderedPages: routes.length,
    items: catalog.items.length,
    onlineOrderingConfigured: catalog.checkout.onlineOrdering,
    transactionalProof: false,
  }),
);
