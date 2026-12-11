import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, Info } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";
import { locationHours } from "@/config/locations";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/phone-order")({
  head: () => ({
    meta: [
      { title: "Order by phone | Mythos & Go" },
      {
        name: "description",
        content:
          "Call your Mythos & Go location directly to place an order. Find the phone number and what to have ready.",
      },
      { property: "og:title", content: "Order by phone" },
      {
        property: "og:description",
        content: "Everything you need before calling Mythos & Go to place an order.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/phone-order") }],
  }),
  component: PhoneOrderPage,
});

function PhoneOrderPage() {
  const { t, lang } = usePPP();
  const location = useSelectedRestaurantLocation();
  const hasPhone = Boolean(location.phone);

  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="border-b border-border bg-card/40">
          <div className="mx-auto max-w-[70rem] px-3 py-6 sm:px-6 sm:py-12">
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Call to order", "Commander par téléphone", "Llame para pedir")}
            </p>
            <h1 className="mt-1 font-display text-4xl uppercase leading-none sm:text-7xl">
              {t("Order by phone", "Commander par téléphone", "Pedidos por teléfono")}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              {t(
                `Mention ${location.neighborhood} when you call to confirm availability.`,
                `Précisez le quartier de ${location.neighborhood} lors de votre appel pour vérifier la disponibilité.`,
                `Al llamar, indique el local de ${location.neighborhood} para consultar la disponibilidad.`,
              )}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-[70rem] px-3 py-6 sm:px-6 lg:py-12">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div className="border border-border p-5">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                {location.neighborhood}
              </p>
              <h2 className="mt-1 font-display text-2xl uppercase leading-none">
                {location.displayName}
              </h2>

              {hasPhone ? (
                <a
                  href={`tel:${location.phone!.e164}`}
                  className="press-tap mt-5 inline-flex items-center gap-3 bg-primary px-6 py-4 font-display text-2xl uppercase leading-none text-primary-foreground focus-ppp"
                  style={{ boxShadow: "var(--shadow-glow)" }}
                >
                  <Phone className="h-6 w-6" />
                  {location.phone!.display}
                </a>
              ) : (
                <div className="mt-5 border border-border bg-card/50 p-4 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2 font-display text-sm uppercase leading-none text-foreground">
                    <Info className="h-4 w-4 text-primary" />
                    {t(
                      "Phone number not published yet",
                      "Numéro non publié pour le moment",
                      "Número de teléfono no publicado",
                    )}
                  </p>
                  <p className="mt-2">
                    {t(
                      "This location's phone number hasn't been confirmed for the site yet. Choose another location for its phone number or directions.",
                      "Le numéro de téléphone de cet emplacement n'a pas encore été confirmé pour le site. Choisissez un autre emplacement pour obtenir ses coordonnées.",
                      "Elija otro local para ver su teléfono o las indicaciones para llegar.",
                    )}
                  </p>
                  <Link
                    to="/locations"
                    className="mt-3 inline-block font-display text-sm uppercase leading-none text-accent hover:underline"
                  >
                    {t(
                      "Browse all locations",
                      "Voir tous les emplacements",
                      "Ver todos los locales",
                    )}
                  </Link>
                </div>
              )}

              <p className="mt-4 text-sm text-muted-foreground">{locationHours(location, lang)}</p>

              <div className="mt-6">
                <p className="font-display text-sm uppercase leading-none text-foreground">
                  {t("What to have ready", "Ce qu'il faut avoir sous la main", "Qué tener a mano")}
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                  <li>
                    •{" "}
                    {t(
                      "Confirm the pickup address and time. Ask if delivery is available in your area.",
                      "Confirmez l’adresse et l’heure de cueillette. Demandez si la livraison est offerte dans votre secteur.",
                      "Confirme la dirección y la hora de recogida. Pregunte si hay entrega en su zona.",
                    )}
                  </li>
                  <li>
                    •{" "}
                    {t(
                      "Items, sizes and any modifications",
                      "Articles, formats et modifications",
                      "Platos, tamaños y cambios",
                    )}
                  </li>
                  <li>
                    •{" "}
                    {t(
                      "A callback number in case the order needs confirming",
                      "Un numéro de rappel au cas où la commande doive être confirmée",
                      "Un número de teléfono por si es necesario confirmar su pedido",
                    )}
                  </li>
                  <li>
                    •{" "}
                    {t(
                      "Ask about payment methods and the total before confirming.",
                      "Vérifiez les modes de paiement et le total avant de confirmer.",
                      "Consulte los métodos de pago y el total antes de confirmar.",
                    )}
                  </li>
                </ul>
              </div>
            </div>

            <div className="border border-border p-5">
              <h2 className="font-display text-xl uppercase leading-none">
                {location.neighborhood}
              </h2>
              <p className="mt-3 text-sm">
                {location.address}, {location.city}
              </p>
              {location.menuScope === "verified" ? (
                <Link
                  to="/menu"
                  className="mt-4 inline-block font-display text-sm uppercase text-accent hover:underline focus-ppp"
                >
                  {t(
                    "View dishes and prices",
                    "Voir les plats et les prix",
                    "Ver platos y precios",
                  )}
                </Link>
              ) : (
                <>
                  <p className="mt-3 text-sm">
                    {t(
                      "Call the kitchen for today's menu and prices.",
                      "Appelez la cuisine pour connaître le menu et les prix du jour.",
                      "Llame al local para consultar el menú y los precios de hoy.",
                    )}
                  </p>
                  {location.ordering.uberEats && (
                    <a
                      href={location.ordering.uberEats}
                      className="mt-4 inline-block text-accent underline focus-ppp"
                    >
                      {t(
                        "View Uber Eats listing",
                        "Voir la fiche Uber Eats",
                        "Ver el local en Uber Eats",
                      )}
                    </a>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
