import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, Facebook, Instagram, MapPin, Phone } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { pppBusiness } from "@/config/business";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";
import { locationHours, locationSocial, restaurantLocations } from "@/config/locations";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Mythos & Go" },
      {
        name: "description",
        content:
          "Contact a Mythos & Go location by phone or directions, or reach the Mythos & Go team about franchise, careers or a general question.",
      },
      { property: "og:title", content: "Mythos & Go Contact" },
      {
        property: "og:description",
        content: "Per-location contact info plus general brand, franchise and careers contact.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/contact") }],
  }),
  component: ContactPage,
});

type Topic = "location" | "general";
type GeneralTopic = "brand" | "franchise" | "careers" | "press";

function ContactPage() {
  const { t, lang } = usePPP();
  const selected = useSelectedRestaurantLocation();
  const [topic, setTopic] = useState<Topic>("location");
  const [choice, setChoice] = useState<{ from: string; slug: string } | null>(null);
  const locSlug = choice?.from === selected.id ? choice.slug : selected.slug;
  const [generalTopic, setGeneralTopic] = useState<GeneralTopic>("brand");

  const location = restaurantLocations.find((l) => l.slug === locSlug) ?? restaurantLocations[0]!;
  const social = locationSocial(location);

  const generalLabels: Record<GeneralTopic, string> = {
    brand: t("General question", "Question générale", "Consulta general"),
    franchise: t("Franchise", "Franchise", "Franquicia"),
    careers: t("Careers", "Carrières", "Empleo"),
    press: t("Press", "Presse", "Prensa"),
  };
  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="border-b border-border bg-card/40">
          <div className="mx-auto max-w-[110rem] px-3 py-6 sm:px-6 sm:py-12">
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Contact Mythos & Go", "Contactez Mythos & Go", "Contacto de Mythos & Go")}
            </p>
            <h1 className="mt-1 font-display text-4xl uppercase leading-none sm:text-7xl">
              {t("Talk to us", "Parlez-nous", "Hable con nosotros")}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              {t(
                "Choose a kitchen for hours and directions, or call us about jobs, franchises and other questions.",
                "Choisissez une cuisine pour voir son horaire et son itinéraire. Pour une question sur les emplois, les franchises ou un autre sujet, appelez-nous.",
                "Elija un local para ver el horario y las indicaciones. Llámenos para consultas sobre empleo, franquicias u otros temas.",
              )}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-[110rem] px-3 py-6 sm:px-6 lg:py-12">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={topic === "location"}
              onClick={() => setTopic("location")}
              className={`press-tap border px-4 py-2.5 font-display text-sm uppercase leading-none focus-ppp ${
                topic === "location"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {t("Location", "Emplacement", "Local")}
            </button>
            <button
              type="button"
              aria-pressed={topic === "general"}
              onClick={() => setTopic("general")}
              className={`press-tap border px-4 py-2.5 font-display text-sm uppercase leading-none focus-ppp ${
                topic === "general"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {t("General enquiries", "Autres demandes", "Otras consultas")}
            </button>
          </div>

          {topic === "location" ? (
            <div className="mt-4 grid gap-4 lg:grid-cols-[280px_1fr]">
              <div className="flex flex-row flex-wrap gap-1.5 lg:flex-col">
                {restaurantLocations.map((l) => (
                  <button
                    key={l.slug}
                    type="button"
                    aria-pressed={locSlug === l.slug}
                    onClick={() => setChoice({ from: selected.id, slug: l.slug })}
                    className={`press-tap border px-3 py-2.5 text-left font-display text-sm uppercase leading-tight focus-ppp ${
                      locSlug === l.slug
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-foreground hover:border-primary"
                    }`}
                  >
                    {l.neighborhood}
                    {l.lifecycleStatus !== "open" && (
                      <span className="ml-1.5 text-[0.6rem] font-normal normal-case opacity-70">
                        {l.lifecycleStatus === "coming_soon"
                          ? t("(coming soon)", "(bientôt)", "(próximamente)")
                          : t("(closed)", "(fermé)", "(cerrado)")}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <div className="border border-border bg-card p-4 sm:p-6">
                <h2 className="font-display text-2xl uppercase leading-none">
                  {location.displayName}
                </h2>
                <p className="mt-1 flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {location.address}, {location.city}, {location.province}
                  {location.postalCode ? ` ${location.postalCode}` : ""}
                </p>

                {location.lifecycleStatus === "open" && (
                  <p className="mt-2 text-sm">{locationHours(location, lang)}</p>
                )}
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {location.phone ? (
                    <a
                      href={`tel:${location.phone.e164}`}
                      className="flex items-center gap-2 border border-border px-3 py-3 text-sm font-bold uppercase tracking-wide transition-colors hover:border-primary focus-ppp"
                    >
                      <Phone className="h-4 w-4 text-primary" />
                      {location.phone.display}
                    </a>
                  ) : (
                    <p className="flex items-center gap-2 border border-border px-3 py-3 text-xs text-muted-foreground">
                      {t(
                        "Phone not published yet",
                        "Téléphone non publié",
                        "Teléfono no publicado",
                      )}
                    </p>
                  )}
                  {location.google.directionsUrl ? (
                    <a
                      href={location.google.directionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 border border-border px-3 py-3 text-sm font-bold uppercase tracking-wide transition-colors hover:border-primary focus-ppp"
                    >
                      <MapPin className="h-4 w-4 text-primary" />
                      {t("Directions", "Itinéraire", "Cómo llegar")}
                      <ExternalLink className="ml-auto h-3.5 w-3.5 text-muted-foreground" />
                    </a>
                  ) : (
                    <p className="flex items-center gap-2 border border-border px-3 py-3 text-xs text-muted-foreground">
                      {t(
                        "Directions not available yet",
                        "Itinéraire non disponible",
                        "Indicaciones no disponibles",
                      )}
                    </p>
                  )}
                </div>

                <div className="mt-3 flex gap-2">
                  {social.facebook && (
                    <a
                      href={social.facebook}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Facebook"
                      className="border border-border p-2.5 transition-colors hover:border-primary focus-ppp"
                    >
                      <Facebook className="h-4 w-4" />
                    </a>
                  )}
                  {social.instagram && (
                    <a
                      href={social.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      className="border border-border p-2.5 transition-colors hover:border-primary focus-ppp"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  )}
                </div>

                {location.support.marketplaceNote && (
                  <p className="mt-4 border border-border bg-background p-3 text-xs text-muted-foreground">
                    {t(
                      "If you ordered through a delivery app, contact its support team about refunds and delivery issues.",
                      "Si vous avez commandé dans une application, adressez-vous à son service d’aide pour toute question de livraison ou de remboursement.",
                      "Si hizo su pedido en una aplicación, consulte con su servicio de ayuda para resolver problemas de entrega o reembolsos.",
                    )}{" "}
                    <Link to="/support" className="underline text-accent focus-ppp">
                      {t("Order help", "Aide à la commande", "Ayuda con el pedido")}
                    </Link>
                  </p>
                )}

                {location.lifecycleStatus === "closed" && (
                  <p className="mt-4 border border-border bg-background p-3 text-xs text-muted-foreground">
                    {t(
                      "This location is closed. Please contact an open Mythos & Go location instead.",
                      "Cet emplacement est fermé. Veuillez contacter un emplacement Mythos & Go ouvert.",
                      "Este local está cerrado. Póngase en contacto con otro local de Mythos & Go.",
                    )}
                  </p>
                )}
                {location.lifecycleStatus === "coming_soon" && (
                  <p className="mt-4 border border-border bg-background p-3 text-xs text-muted-foreground">
                    {t(
                      "This location hasn't opened yet — no phone or hours to share yet.",
                      "Cet emplacement n'a pas encore ouvert — aucun téléphone ni horaire à partager pour l'instant.",
                      "Este local todavía no ha abierto.",
                    )}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-4 grid gap-4 lg:grid-cols-[280px_1fr]">
              <div className="flex flex-row flex-wrap gap-1.5 lg:flex-col">
                {(Object.keys(generalLabels) as GeneralTopic[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={generalTopic === k}
                    onClick={() => setGeneralTopic(k)}
                    className={`press-tap border px-3 py-2.5 text-left font-display text-sm uppercase leading-tight focus-ppp ${
                      generalTopic === k
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-foreground hover:border-primary"
                    }`}
                  >
                    {generalLabels[k]}
                  </button>
                ))}
              </div>

              <div className="border border-border bg-card p-4 sm:p-6">
                <h2 className="font-display text-2xl uppercase leading-none">
                  {generalLabels[generalTopic]}
                </h2>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  {generalTopic === "franchise" &&
                    t(
                      "Call us to discuss a franchise. Tell us which area you have in mind.",
                      "Pour discuter d’une franchise, appelez-nous et indiquez le quartier qui vous intéresse.",
                      "Llámenos para hablar de una franquicia e indique la zona que le interesa.",
                    )}
                  {generalTopic === "careers" &&
                    t(
                      "Looking for kitchen, counter or delivery work? Tell us which location and role interests you.",
                      "À la recherche d'un poste en cuisine, au comptoir ou en livraison? Dites-nous quel emplacement et quel poste vous intéresse.",
                      "¿Busca trabajo en la cocina, en el mostrador o en el reparto? Indique el puesto y el local que le interesan.",
                    )}
                  {generalTopic === "press" &&
                    t(
                      "For media enquiries, call us and mention your publication and deadline.",
                      "Pour une demande des médias, appelez-nous et précisez votre média et votre échéance.",
                      "Para consultas de prensa, llámenos e indique su medio y el plazo de respuesta.",
                    )}
                  {generalTopic === "brand" &&
                    t(
                      "Call us with your questions about Mythos & Go.",
                      "Appelez-nous pour toute question sur Mythos & Go.",
                      "Llámenos si tiene preguntas sobre Mythos & Go.",
                    )}
                </p>

                <a
                  href={pppBusiness.phone.href}
                  className="press-tap mt-4 inline-flex items-center gap-2 bg-primary px-4 py-3 font-display text-lg uppercase leading-none text-primary-foreground focus-ppp"
                >
                  <Phone className="h-4 w-4" />
                  {pppBusiness.phone.display}
                </a>
                {generalTopic === "careers" && (
                  <Link to="/careers" className="block mt-4 underline focus-ppp">
                    {t("Job enquiries", "Demandes d’emploi", "Consultas de empleo")}
                  </Link>
                )}
                {generalTopic === "franchise" && (
                  <Link to="/franchise" className="block mt-4 underline focus-ppp">
                    {t("Franchise enquiries", "Demandes de franchise", "Consultas de franquicia")}
                  </Link>
                )}
              </div>
            </div>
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
