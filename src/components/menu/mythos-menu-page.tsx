import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { PPPLogo } from "@/components/brand/ppp-logo";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { MenuImage } from "@/components/menu/menu-item-image";
import { brandKitchen, brandPhone } from "@/config/brands";
import { locationBySlug, NDG_LOCATION_ID } from "@/config/locations";
import { useBrand } from "@/context/brand";
import { usePPP } from "@/context/ppp-store";
import { mythosPublicMenu } from "@/lib/brand/mythos-catalog";
import { localizedDescription, localizedName, normalize } from "@/lib/search";

const { items, categories } = mythosPublicMenu();
const saintLeonardLocation = locationBySlug("saint-leonard");

export function MythosMenuPage() {
  const brand = useBrand();
  const { lang, t, selectedLocationId, setSelectedLocationId } = usePPP();
  const [query, setQuery] = useState("");
  const ndg = brandKitchen(brand, "ndg");
  const saintLeonard = brandKitchen(brand, "st-leonard");
  const phone = brandPhone(brand);
  const isNdg = selectedLocationId === NDG_LOCATION_ID;
  const isSaintLeonard = Boolean(
    saintLeonardLocation && selectedLocationId === saintLeonardLocation.id,
  );
  const term = normalize(query);
  const matching = items.filter((item) =>
    normalize(`${localizedName(item, lang)} ${localizedDescription(item, lang)}`).includes(term),
  );
  const sections = categories.flatMap((category) => {
    const dishes = matching.filter((item) => item.categoryId === category.id);
    return dishes.length ? [{ category, dishes }] : [];
  });
  const price = new Intl.NumberFormat(lang, {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "narrowSymbol",
  });
  const locationLabel = t("Kitchen", "Cuisine", "Cocina");

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <nav
          aria-label={t("Main navigation", "Navigation principale", "Navegación principal")}
          className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3"
        >
          <Link to="/" aria-label={brand.name} className="rounded-sm focus-ppp">
            <PPPLogo withWordmark />
          </Link>
          <LanguageSwitcher />
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
        <h1 className="font-display text-4xl uppercase leading-none sm:text-6xl">
          {t(
            "The full Mythos & Go menu",
            "Le menu Mythos & Go complet",
            "Menú completo de Mythos & Go",
          )}
        </h1>
        <div role="group" aria-label={locationLabel} className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={isNdg}
            className="rounded border border-border px-3 py-2 focus-ppp aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            onClick={() => setSelectedLocationId(NDG_LOCATION_ID)}
          >
            {ndg.labelFr}
          </button>
          {saintLeonardLocation && (
            <button
              type="button"
              aria-pressed={isSaintLeonard}
              className="rounded border border-border px-3 py-2 focus-ppp aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              onClick={() => setSelectedLocationId(saintLeonardLocation.id)}
            >
              {saintLeonard.labelFr}
            </button>
          )}
        </div>
        {isNdg ? (
          <>
            <p className="mt-3 text-sm text-muted-foreground">
              {ndg.street} ·{" "}
              {t("Prices for this kitchen", "Prix de cette cuisine", "Precios de este local")}
            </p>
            <label className="mt-6 block max-w-md text-sm font-semibold">
              {t("Search the menu", "Rechercher dans le menu", "Buscar en el menú")}
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="mt-2 block w-full rounded border border-border bg-background px-3 py-2 focus-ppp"
              />
            </label>
            <nav
              aria-label={t("Menu sections", "Sections du menu", "Secciones del menú")}
              className="mt-4 flex flex-wrap gap-2"
            >
              {sections.map(({ category }) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="rounded border border-border px-3 py-1.5 text-sm focus-ppp"
                >
                  {localizedName(category, lang)}
                </a>
              ))}
            </nav>
            {sections.length === 0 && (
              <p role="status" className="mt-6 text-muted-foreground">
                {t("No dishes found.", "Aucun plat trouvé.", "No se encontraron platos.")}
              </p>
            )}
            {sections.map(({ category, dishes }) => (
              <section key={category.id} id={category.id} className="mt-8 scroll-mt-4">
                <h2 className="font-display text-2xl uppercase sm:text-3xl">
                  {localizedName(category, lang)}
                </h2>
                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {dishes.map((item) => (
                    <li
                      key={item.id}
                      id={item.id}
                      className="flex items-start gap-3 rounded-lg border border-border bg-card p-3"
                    >
                      <MenuImage src={item.image} alt="" variant="list" />
                      <div>
                        <h3 className="font-semibold">{localizedName(item, lang)}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {localizedDescription(item, lang)}
                        </p>
                        {item.price !== null && (
                          <p className="mt-2 font-semibold text-accent">
                            {price.format(item.price)}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </>
        ) : (
          <section className="mt-6 max-w-lg rounded-lg border border-border p-4">
            <h2 className="font-display text-2xl uppercase">
              {isSaintLeonard ? saintLeonard.labelFr : locationLabel}
            </h2>
            {isSaintLeonard && (
              <p className="mt-2 text-sm text-muted-foreground">{saintLeonard.street}</p>
            )}
            <p className="mt-2">
              {t(
                "For this kitchen’s menu and prices, contact the restaurant.",
                "Pour connaître le menu et les prix de cette cuisine, contactez le restaurant.",
                "Para consultar el menú y los precios de este local, contacta con el restaurante.",
              )}
            </p>
            <p className="mt-3">
              <a
                href={`tel:${phone.e164}`}
                className="font-semibold text-accent underline focus-ppp"
              >
                {phone.display}
              </a>
            </p>
          </section>
        )}
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-4 px-4 py-5 text-sm">
          <Link to="/locations" className="underline focus-ppp">
            {t("Our kitchens", "Nos cuisines", "Nuestras cocinas")}
          </Link>
          <a href={`tel:${phone.e164}`} className="underline focus-ppp">
            {phone.display}
          </a>
        </div>
      </footer>
    </div>
  );
}
