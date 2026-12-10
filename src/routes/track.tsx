import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, Phone } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { OrderLookup } from "@/components/support/order-lookup";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";
import { trackExternalOrder, trackProviderSelected } from "@/lib/analytics";
import { marketplaceSupport } from "@/config/external-presence";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track your order | Mythos & Go" },
      {
        name: "description",
        content:
          "Find out where to track a Mythos & Go order — Mythos & Go Direct, phone orders, Uber Eats, DoorDash or Skip the Dishes.",
      },
      { property: "og:title", content: "Track your Mythos & Go order" },
      {
        property: "og:description",
        content: "Pick the way you ordered to find the right place to check its status.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/track") }],
  }),
  component: TrackPage,
});

type Provider = "ppp_direct" | "phone" | "uber_eats" | "doordash" | "skip" | null;

function TrackPage() {
  const { t } = usePPP();
  const location = useSelectedRestaurantLocation();
  const [provider, setProvider] = useState<Provider>(null);
  function choose(p: Exclude<Provider, null>) {
    setProvider(p);
    trackProviderSelected(p);
  }
  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="border-b border-border bg-card/40">
          <div className="mx-auto max-w-[70rem] px-3 py-6 sm:px-6 sm:py-12">
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Order status", "État de la commande", "Estado del pedido")}
            </p>
            <h1 className="mt-1 font-display text-4xl uppercase leading-none sm:text-7xl">
              {t("Track your order", "Suivre votre commande", "Seguir su pedido")}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              {t(
                "Tell us how you ordered and we'll point you to the right place to check its status.",
                "Dites-nous comment vous avez commandé et nous vous dirigerons au bon endroit pour vérifier son état.",
                "Indique cómo hizo el pedido para saber dónde consultar su estado.",
              )}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-[70rem] px-3 py-6 sm:px-6 lg:py-12">
          <p className="mb-3 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-muted-foreground">
            {t("How did you order?", "Comment avez-vous commandé?", "¿Cómo hizo el pedido?")}
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {(
              [
                { key: "ppp_direct", en: "Mythos & Go Direct", fr: "Mythos & Go Direct" },
                { key: "phone", en: "Phone", fr: "Téléphone" },
                { key: "uber_eats", en: "Uber Eats", fr: "Uber Eats" },
                { key: "doordash", en: "DoorDash", fr: "DoorDash" },
                { key: "skip", en: "Skip", fr: "Skip" },
              ] as const
            ).map((p) => (
              <button
                key={p.key}
                type="button"
                aria-pressed={provider === p.key}
                onClick={() => choose(p.key)}
                className={`press-tap border px-3 py-3 text-center font-display text-sm uppercase leading-none focus-ppp ${
                  provider === p.key
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {t(p.en, p.fr, p.key === "phone" ? "Teléfono" : p.en)}
              </button>
            ))}
          </div>

          {provider === "ppp_direct" && (
            <div className="mt-8 border border-border p-5">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t(
                  "Mythos & Go Direct receipt",
                  "Reçu Mythos & Go Direct",
                  "Recibo de Mythos & Go Direct",
                )}
              </h2>
              <OrderLookup />
              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  to="/menu"
                  className="press-tap inline-flex items-center border border-border px-4 py-2.5 font-display text-sm uppercase leading-none hover:border-primary focus-ppp"
                >
                  {t("Browse the menu", "Voir le menu", "Ver el menú")}
                </Link>
                {location.phone && (
                  <a
                    href={`tel:${location.phone.e164}`}
                    className="press-tap inline-flex items-center gap-2 border border-border px-4 py-2.5 font-display text-sm focus-ppp"
                  >
                    <Phone aria-hidden="true" className="h-4 w-4" />
                    {location.phone.display}
                  </a>
                )}
              </div>
            </div>
          )}

          {provider === "phone" && (
            <div className="mt-8 border border-border p-5">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t(
                  "Check a phone order",
                  "Consulter une commande téléphonique",
                  "Consultar un pedido telefónico",
                )}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                {t(
                  "Call the kitchen where you placed your order. Have your order number ready.",
                  "Appelez la cuisine où vous avez passé votre commande et ayez votre numéro de commande sous la main.",
                  "Llame al local donde hizo el pedido y tenga a mano el número de pedido.",
                )}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  to="/phone-order"
                  className="press-tap inline-flex items-center gap-2 border border-border px-4 py-2.5 font-display text-sm uppercase leading-none hover:border-primary focus-ppp"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  {t(
                    "Phone ordering info",
                    "Infos pour commander par téléphone",
                    "Cómo pedir por teléfono",
                  )}
                </Link>
                {location.phone && (
                  <a
                    href={`tel:${location.phone.e164}`}
                    className="press-tap inline-flex items-center gap-2 border border-border px-4 py-2.5 font-display text-sm focus-ppp"
                  >
                    <Phone aria-hidden="true" className="h-4 w-4" />
                    {location.phone.display}
                  </a>
                )}
              </div>
            </div>
          )}

          {(provider === "uber_eats" || provider === "doordash" || provider === "skip") && (
            <div className="mt-8 border border-border p-5">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t("Tracked on ", "Suivie sur ", "Seguimiento en ")}
                {marketplaceSupport[provider].name}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                {t(
                  `Orders placed on ${marketplaceSupport[provider].name} are tracked entirely in that app or on its website — Mythos & Go does not have access to live status for marketplace orders.`,
                  `Les commandes passées sur ${marketplaceSupport[provider].name} sont suivies entièrement dans cette application ou sur son site — Mythos & Go n'a pas accès à l'état en direct des commandes de plateformes tierces.`,
                  `Los pedidos de ${marketplaceSupport[provider].name} se siguen en la aplicación o en el sitio web de esa plataforma.`,
                )}
              </p>
              <a
                href={marketplaceSupport[provider].supportUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackExternalOrder(provider, location.id, "/track")}
                className="press-tap mt-5 inline-flex items-center gap-2 border border-border px-4 py-2.5 font-display text-sm uppercase leading-none hover:border-primary focus-ppp"
              >
                {t(
                  `Get help from ${marketplaceSupport[provider].name}`,
                  `Aide de ${marketplaceSupport[provider].name}`,
                  `Ayuda de ${marketplaceSupport[provider].name}`,
                )}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}

          {!provider && (
            <p className="mt-8 max-w-xl text-sm text-muted-foreground">
              {t(
                "Choose an option above or call the kitchen.",
                "Choisissez une option ci-dessus ou appelez la cuisine.",
                "Elija una opción o llame al local.",
              )}{" "}
              {location.phone && (
                <a className="underline focus-ppp" href={`tel:${location.phone.e164}`}>
                  {location.phone.display}
                </a>
              )}
            </p>
          )}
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
