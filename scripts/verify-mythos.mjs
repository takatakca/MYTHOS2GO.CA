// Read-only verification. No cookies, secrets, redirects, orders or form submissions.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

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
assert.equal(health.commitSource, "build", "The revision must be embedded at build time");
const catalog = await read("/api/mobile/v1/catalog", "application/json");
assert.deepEqual(
  catalog.brands.map(({ id, url }) => ({ id, url })),
  [{ id: "mythos", url: "https://mythos.pppmtl.com" }],
  "Wrong dedicated Mythos storefront link",
);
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
// Public prices are checked independently of the build's generated inventory.
const expectedPrices = {
  "assiette-gyros": 15.99,
  "assiette-souvlaki-porc": 16.99,
  "assiette-souvlaki-poulet": 16.99,
  "pita-wrap-gyros": 8.49,
  "pita-wrap-souvlaki-porc": 8.99,
  "pita-wrap-souvlaki-poulet": 8.99,
  "trio-12-2-assiettes-deux-brochettes-poulet-ou-porc-2": 39.99,
  "salade-grecque": 12.49,
  "poutine-gyros": 9,
  "pizza-gyros": 11.99,
  "sous-marin-gyros": 9.35,
  "2-fromage-feta": 2.79,
};
assert.deepEqual(
  Object.fromEntries(catalog.items.map((item) => [item.id, item.price])),
  expectedPrices,
  "NDG price or item mismatch",
);
assert.deepEqual(
  catalog.locations.map((l) => l.kitchen),
  ["ndg"],
  "Only NDG has a direct menu",
);
assert.match(catalog.locations[0].address, /6280.*Somerled/);
assert.equal(catalog.locations[0].delivery, false);
const images = new Set(catalog.items.map((item) => item.image));
assert.equal(images.size, 12);
for (const image of images) {
  const url = new URL(image, site);
  assert.equal(url.origin, site.origin, "Unexpected image host");
  assert.ok(!url.username && !url.password && !url.search && !url.hash);
  assert.match(url.pathname, /^\/[^?#]+\.(?:webp|png|jpe?g)$/i);
  const asset = await fetch(url, {
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });
  assert.equal(asset.status, 200, url.pathname);
  assert.match(asset.headers.get("content-type") ?? "", /^image\//i, url.pathname);
  assert.ok((await asset.arrayBuffer()).byteLength > 0, url.pathname);
}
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
  "/locations",
  "/phone-order",
  "/contact",
  "/connect",
  "/help",
  "/support/order",
  "/account",
  "/account/sign-in",
  "/account/sign-up",
  "/account/forgot-password",
  "/around-the-web",
  "/about",
  "/offers",
  "/rewards",
  "/gift-cards",
  "/franchise",
  "/careers",
];
function escapeHtml(value) {
  const escapes = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#x27;" };
  return value.replace(/[&<>"']/g, (character) => escapes[character]);
}

function verifyConfirmedDirectory(body) {
  const { locations } = JSON.parse(
    readFileSync(new URL("../src/data/locations-72.json", import.meta.url), "utf8"),
  );
  assert.equal(locations.length, 72);
  const approved = locations
    .filter(
      (entry) => entry.status === "confirmed" && entry.address && entry.city && entry.postal_code,
    )
    .map((entry) => [
      String(entry.id),
      escapeHtml(entry.name),
      escapeHtml(`${entry.address}, ${entry.city} (${entry.province}) ${entry.postal_code}`),
    ]);
  assert.equal(approved.length, 67);

  const lists = [...body.matchAll(/<ul\b[^>]*\bdata-confirmed-centres=""[^>]*>([\s\S]*?)<\/ul>/g)];
  assert.equal(lists.length, 1, "/locations: expected one approved address directory");
  const [markup, entries] = lists[0];
  const rows = [
    ...entries.matchAll(
      /<li\b[^>]*\bdata-centre-id="(\d+)"[^>]*><h3\b[^>]*>([^<]*)<\/h3><p\b[^>]*>([^<]*)<\/p><\/li>/g,
    ),
  ];
  assert.equal(
    rows.map(([row]) => row).join(""),
    entries,
    "/locations: unverified directory markup",
  );
  assert.deepEqual(
    rows.map(([, id, name, address]) => [id, name, address]),
    approved,
  );
  return body.replace(markup, "");
}

// These pages sell Mythos & Go only. A refreshed copy of the parent site must never bring back
// its brand name, its 16 h–3 h NDG hours, its closed kitchens or a non-canonical telephone.
const parentCopyLeaks = [
  [/\bPPP\b/, "parent brand name"],
  [
    /4:00\s?PM\s*(?:–|-|to)\s*3:00\s?AM|16\s?h\s*(?:–|-|à)\s*3\s?h/i,
    "parent brand's 16 h–3 h hours",
  ],
  [/\bboissons?\b/i, "word « boisson » (the brand says « breuvage »)"],
  [/\(?514\)?[ .-]?\d{3}[ .-]?\d{4}/, "non-canonical 514 telephone"],
];
const parentLocationLeaks = [
  [/3583|Sainte-Catherine|Hochelaga/i, "closed Sainte-Catherine E / Hochelaga kitchen"],
  [/Montr[eé]al-Nord/i, "parent brand's closed origin kitchen"],
];
for (const path of routes) {
  const markup = await read(path, "text/html");
  const body = markup.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  for (const [pattern, label] of parentCopyLeaks) {
    assert.doesNotMatch(body, pattern, `${path}: ${label}`);
  }
  // The approved address directory can contain the same street or neighbourhood
  // names as former kitchens. Only the separately verified list is excluded here.
  const locationCopy = path === "/locations" ? verifyConfirmedDirectory(body) : body;
  for (const [pattern, label] of parentLocationLeaks) {
    assert.doesNotMatch(locationCopy, pattern, `${path}: ${label}`);
  }
  assert.match(body, /<h1[ >]/i, path);
  assert.doesNotMatch(body, /<footer\b[^>]*>(?:(?!<\/footer>)[\s\S])*?<form\b/i, path);
  assert.doesNotMatch(body, />\s*uber_eats\s*</i, path);
  if (path === "/menu") {
    for (const { id } of [...catalog.items, ...catalog.categories]) {
      assert.ok(body.includes('id="' + id + '"'), "/menu: missing " + id);
    }
    assert.doesNotMatch(
      body,
      /href="(?:\/order(?:[/?#"]|$)|\/checkout(?:[/?#"]|$)|https?:\/\/[^"]*(?:clover\.com|ubereats\.com|doordash\.com|skipthedishes\.com))/i,
      "/menu: an order destination was rendered in the read-only menu",
    );
  }
  if (path === "/order") {
    assert.match(body, /href="tel:\+14509994999"/, path);
    assert.match(body, /href="\/menu"/, path);
    assert.doesNotMatch(
      body,
      /<form\b|<input\b|href="(?:\/checkout(?:[/?#"]|$)|https?:\/\/[^"]*(?:clover\.com|ubereats\.com|doordash\.com|skipthedishes\.com))/i,
      "/order: a checkout destination or data entry control was rendered",
    );
  }
  if (path === "/checkout") {
    assert.match(body, /<h1[^>]*>La caisse en ligne est indisponible<\/h1>/, path);
    assert.match(body, /href="tel:\+14509994999"/, path);
    assert.match(body, /href="\/order"/, path);
    assert.match(body, /href="\/menu"/, path);
    assert.match(body, /<meta name="robots" content="noindex"/, path);
    assert.doesNotMatch(
      body,
      /<(?:form|input|textarea|select)\b|href="(?:\/account\/sign-in|https?:\/\/[^"]*(?:clover\.com|interac\.ca))/i,
      "/checkout: a checkout, identity, or payment control was rendered",
    );
  }
  if (path === "/support" || path === "/faq") {
    assert.match(body, /href="tel:\+14509994999"/, path);
    assert.doesNotMatch(
      body,
      /<(?:form|input|textarea)\b|href="(?:\/account\/sign-in|\/support\/order|\/checkout|https?:\/\/[^"]*(?:clover\.com|ubereats\.com|doordash\.com|skipthedishes\.com))/i,
      path + ": an account, lookup or merchant action was rendered",
    );
    if (path === "/support") {
      assert.match(body, /href="\/order"/, path);
      assert.match(body, /href="\/faq"/, path);
    } else {
      assert.match(body, /href="\/locations\/ndg"/, path);
      assert.match(body, /href="\/locations\/saint-leonard"/, path);
      assert.match(body, /href="\/menu"/, path);
    }
  }
  if (path === "/connect") {
    assert.match(body, /<h1[^>]*>Trouver Mythos &amp; Go en ligne<\/h1>/, path);
    assert.match(body, /href="tel:\+14509994999"/, path);
    for (const destination of ["/menu", "/locations", "/contact", "/support"]) {
      assert.ok(body.includes('href="' + destination + '"'), path + ": missing " + destination);
    }
    assert.doesNotMatch(
      body,
      /<(?:iframe|form|input|textarea|select)\b|<a\b[^>]*\bhref="(?:https?:\/\/|mailto:|\/checkout|\/account)/i,
      "/connect: an external profile, checkout, account or input was rendered",
    );
  }
  if (path === "/help") {
    assert.match(body, /<h1[^>]*>Centre d’aide Mythos &amp; Go<\/h1>/, path);
    assert.match(body, /href="tel:\+14509994999"/, path);
    for (const destination of ["/support", "/track", "/menu", "/locations", "/faq"]) {
      assert.ok(body.includes('href="' + destination + '"'), path + ": missing " + destination);
    }
    assert.doesNotMatch(
      body,
      /<(?:iframe|form|input|textarea|select)\b|<a\b[^>]*\bhref="(?:https?:\/\/|mailto:|\/checkout|\/account|\/support\/order)/i,
      "/help: a provider, checkout, account, lookup or data entry control was rendered",
    );
  }
  if (path === "/support/order") {
    assert.match(body, /<h1[^>]*>Aide pour une commande Mythos &amp; Go<\/h1>/, path);
    assert.match(body, /href="tel:\+14509994999"/, path);
    for (const destination of ["/locations", "/track", "/support"]) {
      assert.ok(body.includes('href="' + destination + '"'), path + ": missing " + destination);
    }
    assert.doesNotMatch(
      body,
      /<(?:iframe|form|input|textarea|select)\b|<a\b[^>]*\bhref="(?:https?:\/\/|mailto:|\/checkout|\/account)/i,
      "/support/order: a legacy receipt, provider, checkout, account or input was rendered",
    );
  }
  if (path === "/contact") {
    assert.match(body, /<h1[^>]*>Contacter Mythos &amp; Go<\/h1>/, path);
    assert.equal((body.match(/href="tel:\+14509994999"/g) ?? []).length, 1, path);
    assert.deepEqual(
      [...body.matchAll(/data-mythos-kitchen="([^"]+)"/g)].map(([, id]) => id),
      ["ndg", "st-leonard"],
    );
    const directions = [
      ...body.matchAll(/href="(https:\/\/www\.google\.com\/maps\/dir\/[^"]+)"/g),
    ].map(([, href]) => new URL(href.replaceAll("&amp;", "&")).searchParams.get("destination"));
    assert.deepEqual(directions, [
      "6280 Av Somerled, Montréal, QC H3X 2B6",
      "5839 Rue Jean-Talon E, Montréal, QC H1S 1M4",
    ]);
    for (const destination of ["/locations/ndg", "/locations/saint-leonard", "/menu", "/support"]) {
      assert.ok(body.includes('href="' + destination + '"'), path + ": missing " + destination);
    }
    assert.doesNotMatch(
      body,
      /<(?:iframe|form|input|textarea|select)\b|href="(?:mailto:|\/account|\/checkout|https?:\/\/[^"]*(?:clover\.com|ubereats\.com|doordash\.com|skipthedishes\.com))/i,
      "/contact: a form, account, email or merchant destination was rendered",
    );
  }
  if (path === "/phone-order") {
    assert.match(body, /<h1[^>]*>Commander par téléphone<\/h1>/, path);
    assert.match(body, /href="tel:\+14509994999"/, path);
    assert.match(body, /6280 Av\.? Somerled/, path);
    assert.match(body, /5839 Rue Jean-Talon E/, path);
    assert.deepEqual(
      [...body.matchAll(/data-mythos-kitchen="([^"]+)"/g)].map(([, id]) => id),
      ["ndg", "st-leonard"],
    );
    assert.equal((body.match(/Tous les jours, de 11 h à 23 h/g) ?? []).length, 2);
    assert.match(body, /href="\/menu"/, path);
    assert.match(body, /href="\/support"/, path);
    assert.doesNotMatch(
      body,
      /<(?:form|input|textarea|select)\b|href="(?:\/contact|\/checkout|https?:\/\/[^"]*(?:clover\.com|ubereats\.com|doordash\.com|skipthedishes\.com))/i,
      "/phone-order: a form or merchant destination was rendered",
    );
  }
  if (path === "/track") {
    assert.match(body, /<h1[^>]*>Suivre votre commande<\/h1>/, path);
    assert.match(body, /href="tel:\+14509994999"/, path);
    assert.match(body, /href="\/support"/, path);
    assert.doesNotMatch(
      body,
      /<(?:form|input|textarea|select)\b|href="(?:\/account(?:[/?#"]|$)|\/support\/order|\/checkout|https?:\/\/[^"]*(?:clover\.com|ubereats\.com|doordash\.com|skipthedishes\.com))/i,
      "/track: a receipt lookup or account or merchant action was rendered",
    );
  }
  if (path === "/account") {
    assert.match(body, /<h1[^>]*>Aide pour les comptes Mythos &amp; Go<\/h1>/, path);
    assert.match(body, /<meta name="robots" content="noindex"/, path);
    for (const destination of ["/support/order", "/locations"]) {
      assert.ok(body.includes('href="' + destination + '"'), path + ": missing " + destination);
    }
    assert.doesNotMatch(
      body,
      /<(?:iframe|form|input|textarea|select)\b|<a\b[^>]*\bhref="(?:(?:https?:)?\/\/|mailto:|\/account\/|\/auth\/|\/checkout)/i,
      "/account: a sign-in, provider, checkout or data entry control was rendered",
    );
  }
  if (path.startsWith("/account")) {
    assert.match(body, /href="tel:\+14509994999"/, path);
    assert.doesNotMatch(body, /Accounts open soon|all work right now as a guest/i, path);
  }
  if (path === "/locations") {
    assert.deepEqual(
      [...locationCopy.matchAll(/data-mythos-kitchen="([^"]+)"/g)].map(([, id]) => id),
      ["ndg", "st-leonard"],
    );
    assert.match(locationCopy, /href="\/locations\/ndg"/, path);
    assert.match(locationCopy, /href="\/locations\/saint-leonard"/, path);
    assert.equal((locationCopy.match(/Tous les jours, de 11 h à 23 h/g) ?? []).length, 2);
    assert.doesNotMatch(
      locationCopy,
      /<iframe\b|href="(?:\/checkout|https?:\/\/[^"]*(?:clover\.com|ubereats\.com|doordash\.com|skipthedishes\.com))/i,
      "/locations: unexpected merchant or checkout destination",
    );
  }
  if (path === "/locations/ndg" || path === "/locations/saint-leonard") {
    const ndg = path.endsWith("/ndg");
    assert.match(body, ndg ? /6280 Av\.? Somerled/ : /5839 Rue Jean-Talon E/, path);
    assert.match(body, /Tous les jours, de 11 h à 23 h/, path);
    assert.match(body, /href="tel:\+14509994999"/, path);
    assert.match(body, /href="\/order"/, path);
    assert.match(markup, /"opens":"11:00","closes":"23:00"/, path);
    assert.equal(/href="\/menu"/.test(body), ndg, path + ": the published menu belongs to NDG");
    assert.doesNotMatch(
      body,
      /<iframe\b|href="(?:\/checkout|https?:\/\/[^"]*(?:clover\.com|doordash\.com|skipthedishes\.com))/i,
      path,
    );
    if (ndg) assert.doesNotMatch(body, /ubereats\.com/i, path);
    if (!ndg) {
      const formerParentLocation = await fetch(new URL("/locations/sainte-catherine", site), {
        redirect: "error",
        cache: "no-store",
        signal: AbortSignal.timeout(12000),
      });
      assert.equal(
        formerParentLocation.status,
        404,
        "This former PPP location is not a Mythos kitchen",
      );
    }
  }
  if (path === "/locations/saint-leonard" || path === "/around-the-web") {
    assert.match(body, /href="https:\/\/www\.ubereats\.com\/[^"]*IDyClIHmT96tBOcVimb0tA/, path);
  }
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
    commitSource: health.commitSource,
    renderedPages: routes.length,
    items: catalog.items.length,
    photos: images.size,
    onlineOrderingConfigured: catalog.checkout.onlineOrdering,
    transactionalProof: false,
  }),
);
