import { createFileRoute, Link } from "@tanstack/react-router";

import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { OrderSheet } from "@/components/layout/order-sheet";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";

import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";
import { canOrder, locationHours } from "@/config/locations";

import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/connect")({
  head: () => ({
    meta: [
      { title: "Find Mythos & Go Online | Montréal" },
      {
        name: "description",
        content:
          "Find the Mythos & Go menu, phone number and directions to our kitchens in Notre-Dame-de-Grâce and Saint-Léonard.",
      },
      { property: "og:title", content: "Find Mythos & Go Online" },
      {
        property: "og:description",
        content: "Find hours, directions and ordering options for both Mythos & Go kitchens.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/connect") },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/connect") }],
  }),
  component: ConnectPage,
});

function ConnectPage() {
  const { t, lang, openLocationSheet } = usePPP();
  const kitchen = useSelectedRestaurantLocation();
  const link =
    "inline-flex items-center justify-center border border-border px-4 py-3 font-bold hover:border-primary focus-ppp";
  return (
    <div className="min-h-dvh bg-background pb-20 lg:pb-0">
      <PPPHeader />
      <main className="mx-auto max-w-3xl px-4 pt-24 lg:pt-28">
        <h1 className="font-display text-4xl uppercase leading-none sm:text-6xl">
          {t("Find Mythos & Go", "Trouver Mythos & Go", "Encuentra Mythos & Go")}
        </h1>
        <section className="my-6 border border-border bg-card p-5 sm:p-8">
          <h2 className="font-display text-3xl uppercase">{kitchen.neighborhood}</h2>
          <address className="mt-3 not-italic">
            {kitchen.address}, {kitchen.city}, {kitchen.province} {kitchen.postalCode}
          </address>
          <p className="mt-2">{locationHours(kitchen, lang)}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {kitchen.phone && (
              <a className={link} href={`tel:${kitchen.phone.e164}`}>
                {t("Call", "Appeler", "Llamar")} {kitchen.phone.display}
              </a>
            )}
            {kitchen.google.directionsUrl && (
              <a
                className={link}
                href={kitchen.google.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("Get directions", "Itinéraire", "Cómo llegar")}
              </a>
            )}
            {canOrder(kitchen) && (
              <Link className={link} to="/menu">
                {t("View menu", "Voir le menu", "Ver el menú")}
              </Link>
            )}
            {kitchen.ordering.uberEats && (
              <a
                className={link}
                href={kitchen.ordering.uberEats}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("View on Uber Eats", "Voir sur Uber Eats", "Ver en Uber Eats")}
              </a>
            )}
            <button type="button" onClick={openLocationSheet} className={link}>
              {t("Change kitchen", "Changer de cuisine", "Cambiar de local")}
            </button>
          </div>
        </section>
        <Link to="/around-the-web" className="inline-block py-3 underline focus-ppp">
          {t("Delivery apps", "Applications de livraison", "Aplicaciones de entrega")}
        </Link>
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
