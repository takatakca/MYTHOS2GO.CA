import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, Info } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { canOrder } from "@/config/locations";
import { locationHoursText, locationLabel } from "@/lib/location-hours";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";
import { canonicalUrl } from "@/config/site";
import { PPPLogo } from "@/components/brand/ppp-logo";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { brandKitchen, brandPhone, hoursText } from "@/config/brands";
import { useBrand } from "@/context/brand";
import { currentBrandId } from "@/lib/brand/current";

export const Route = createFileRoute("/phone-order")({
  head: () => ({
    meta:
      currentBrandId() === "mythos"
        ? [
            { title: "Commander par téléphone | Mythos & Go" },
            {
              name: "description",
              content:
                "Appelez Mythos & Go pour confirmer la cuisine, l’heure de cueillette ou la livraison.",
            },
            { property: "og:title", content: "Commander par téléphone | Mythos & Go" },
            { property: "og:type", content: "website" },
            { property: "og:url", content: canonicalUrl("/phone-order") },
            { name: "twitter:card", content: "summary_large_image" },
          ]
        : [
            { title: "Order by phone | PPP Pizzeria Montréal" },
            {
              name: "description",
              content:
                "Find the phone number and ordering options for your PPP Pizzeria location in Montréal. Check what to have ready when you call.",
            },
            { property: "og:title", content: "Order by phone" },
            {
              property: "og:description",
              content: "Everything you need before calling PPP Pizzeria to place an order.",
            },
            { property: "og:type", content: "website" },
            { property: "og:url", content: canonicalUrl("/phone-order") },
            { name: "twitter:card", content: "summary_large_image" },
          ],
    links: [{ rel: "canonical", href: canonicalUrl("/phone-order") }],
  }),
  component: StorefrontPhoneOrderPage,
});

function StorefrontPhoneOrderPage() {
  return useBrand().id === "mythos" ? <MythosPhoneOrderPage /> : <PhoneOrderPage />;
}

function MythosPhoneOrderPage() {
  const brand = useBrand();
  const { t, lang } = usePPP();
  const phone = brandPhone(brand);

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 py-10 sm:py-12">
      <div className="flex items-center justify-between gap-3">
        <Link to="/" aria-label={brand.name} className="rounded-sm focus-ppp">
          <PPPLogo withWordmark />
        </Link>
        <LanguageSwitcher />
      </div>
      <h1 className="mt-8 font-display text-4xl uppercase leading-none sm:text-6xl">
        {t("Order by phone", "Commander par téléphone", "Pedir por teléfono")}
      </h1>
      <p className="mt-4 text-muted-foreground">
        {t(
          "Mention the kitchen when you call. Confirm the pickup time or ask if delivery is available.",
          "Précisez la cuisine lorsque vous appelez. Confirmez l’heure de cueillette ou vérifiez si la livraison est offerte.",
          "Indique el local al llamar. Confirme la hora de recogida o pregunte si hay entrega disponible.",
        )}
      </p>
      <a
        href={`tel:${phone.e164}`}
        className="mt-5 inline-flex rounded bg-primary px-4 py-2 font-semibold text-primary-foreground focus-ppp"
      >
        {t("Call Mythos & Go", "Appeler Mythos & Go", "Llamar a Mythos & Go")} · {phone.display}
      </a>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {(["ndg", "st-leonard"] as const).map((id) => {
          const kitchen = brandKitchen(brand, id);
          const hours =
            lang === "es" && kitchen.hours
              ? `Todos los días, de ${kitchen.hours.opens} a ${kitchen.hours.closes}`
              : hoursText(kitchen, lang);
          return (
            <li
              key={id}
              data-mythos-kitchen={id}
              className="rounded-lg border border-border bg-card p-4"
            >
              <h2 className="text-lg font-semibold">{kitchen.area}</h2>
              <address className="mt-1 text-sm not-italic">
                {kitchen.street}, {kitchen.city}
              </address>
              <p className="mt-1 text-sm text-muted-foreground">{hours}</p>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 flex flex-wrap gap-4">
        <Link to="/menu" preload={false} className="underline focus-ppp">
          {t("Browse the menu", "Voir le menu", "Ver el menú")}
        </Link>
        <Link to="/support" preload={false} className="underline focus-ppp">
          {t("Get help", "Obtenir de l’aide", "Obtener ayuda")}
        </Link>
      </div>
    </main>
  );
}

function PhoneOrderPage() {
  const { t, lang, openLocationSheet } = usePPP();
  const location = useSelectedRestaurantLocation();
  const active = location.lifecycleStatus === "open";
  const phone = active ? location.phone : null;
  const hours = active ? locationHoursText(location, lang) : null;
  const direct = canOrder(location);

  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader {...(direct ? {} : { pageLocation: location })} />
      <main className="pt-14 lg:pt-24">
        <section className="border-b border-border bg-card/40">
          <div className="mx-auto max-w-[70rem] px-3 py-6 sm:px-6 sm:py-12">
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {location.neighborhood}
            </p>
            <h1 className="mt-1 font-display text-4xl uppercase leading-none sm:text-7xl">
              {t("Order by phone", "Commander par téléphone", "Pedir por teléfono")}
            </h1>
          </div>
        </section>

        <div className="mx-auto max-w-[70rem] px-3 py-6 sm:px-6 lg:py-12">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div
              id="location-options"
              tabIndex={-1}
              className="scroll-mt-28 border border-border p-5 focus-ppp"
            >
              <h2 className="font-display text-2xl uppercase leading-none">
                {location.displayName}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {location.address}, {location.city}, {location.province} {location.postalCode}
              </p>
              {hours && <p className="mt-1 text-sm">{hours}</p>}

              {phone ? (
                <>
                  <a
                    href={`tel:${phone.e164}`}
                    className="press-tap mt-5 inline-flex items-center gap-3 bg-primary px-6 py-4 font-display text-2xl uppercase leading-none text-primary-foreground focus-ppp"
                    style={{ boxShadow: "var(--shadow-glow)" }}
                  >
                    <Phone className="h-6 w-6" />
                    {phone.display}
                  </a>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {t(
                      `Ask for ${location.neighborhood} when you call. Confirm the pickup or delivery time with the team.`,
                      `Demandez la succursale de ${location.neighborhood} et confirmez l’heure de cueillette ou de livraison.`,
                      `Pide la sucursal de ${location.neighborhood} y confirma la hora de recogida o entrega.`,
                    )}
                  </p>
                </>
              ) : (
                <p className="mt-5 flex items-center gap-2 border border-border bg-card/50 p-4 text-sm">
                  <Info className="h-4 w-4 shrink-0 text-primary" />
                  {active
                    ? t(
                        "No published phone number.",
                        "Aucun numéro de téléphone publié.",
                        "No hay teléfono publicado.",
                      )
                    : locationLabel(location, lang)}
                </p>
              )}

              <button
                type="button"
                onClick={openLocationSheet}
                className="mt-4 min-h-11 font-display text-sm uppercase underline decoration-primary underline-offset-4 focus-ppp"
              >
                {t(
                  "Choose another location",
                  "Choisir une autre succursale",
                  "Elegir otra sucursal",
                )}
              </button>
            </div>

            <div className="border border-border p-5">
              <h2 className="font-display text-xl uppercase leading-none">
                {t("Before you call", "Avant d’appeler", "Antes de llamar")}
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                <li>
                  {t(
                    "Choose your items, sizes and extras.",
                    "Choisissez vos plats, leurs formats et vos extras.",
                    "Elige tus platos, tamaños y extras.",
                  )}
                </li>
                <li>
                  {t(
                    "For delivery, have your address and phone number ready.",
                    "Pour la livraison, préparez votre adresse et votre numéro de téléphone.",
                    "Para entrega a domicilio, ten a mano tu dirección y tu teléfono.",
                  )}
                </li>
                <li>
                  {t(
                    "Ask which payment methods are accepted.",
                    "Vérifiez les modes de paiement acceptés.",
                    "Pregunta qué formas de pago se aceptan.",
                  )}
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-4">
                {direct ? (
                  <Link
                    to="/order"
                    className="press-tap border border-border px-4 py-3 font-display text-sm uppercase hover:border-primary focus-ppp"
                  >
                    {t(
                      "Order with PPP Direct",
                      "Commander avec PPP Direct",
                      "Pedir con PPP Direct",
                    )}
                  </Link>
                ) : active ? (
                  <Link
                    to="/locations/$slug"
                    params={{ slug: location.slug }}
                    className="press-tap border border-border px-4 py-3 font-display text-sm uppercase hover:border-primary focus-ppp"
                  >
                    {t(
                      "See ordering options",
                      "Voir les options de commande",
                      "Ver opciones de pedido",
                    )}
                  </Link>
                ) : null}
                <Link
                  to="/track"
                  className="press-tap border border-border px-4 py-3 font-display text-sm uppercase hover:border-primary focus-ppp"
                >
                  {t("Track an order", "Suivre une commande", "Seguir un pedido")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <PPPFooter />
      <MobileOrderBar locationDetails={!direct} />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
