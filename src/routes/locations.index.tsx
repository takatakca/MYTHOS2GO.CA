import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePPP } from "@/context/ppp-store";
import {
  canOrder,
  locationHours,
  comingSoonLocations,
  openLocations,
  pastLocations,
} from "@/config/locations";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/locations/")({
  head: () => ({
    meta: [
      { title: "Mythos & Go Locations | Montréal & Area" },
      {
        name: "description",
        content:
          "Every Mythos & Go location: our two kitchens, in Notre-Dame-de-Grâce (6280 Av. Somerled) and Saint-Léonard (5839 Rue Jean-Talon E).",
      },
      { property: "og:title", content: "Mythos & Go Locations" },
      {
        property: "og:description",
        content:
          "Find the hours, directions and ordering options for our NDG and Saint-Léonard kitchens.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/locations") },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/locations") }],
  }),
  component: LocationsPage,
});

function LocationsPage() {
  const { t } = usePPP();

  return (
    <div className="min-h-dvh bg-background pb-20 lg:pb-0">
      <PPPHeader />
      <main className="mx-auto max-w-[110rem] px-3 pt-24 sm:px-6 lg:pt-28">
        <h1 className="font-display text-5xl uppercase leading-[0.85] sm:text-7xl">
          {t("Our locations", "Nos emplacements", "Nuestros locales")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          {t(
            "Select a kitchen for its address, hours and ordering options.",
            "Choisissez une cuisine pour consulter son adresse, ses horaires et ses options de commande.",
            "Elige una cocina para consultar su dirección, horario y opciones de pedido.",
          )}
        </p>

        <Section
          title={t("Montréal kitchens", "Cuisines à Montréal", "Cocinas en Montreal")}
          locations={openLocations}
          badgeClass="border-primary text-accent"
        />
        <Section
          title={t("Coming soon", "Bientôt ouvert", "Próximamente")}
          locations={comingSoonLocations}
          badgeClass="border-accent text-accent"
        />
        <Section
          title={t("Past locations", "Anciens emplacements", "Antiguos locales")}
          locations={pastLocations}
          badgeClass="border-border text-muted-foreground"
        />
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}

function Section({
  title,
  locations,
  badgeClass,
}: {
  title: string;
  locations: typeof openLocations;
  badgeClass: string;
}) {
  const { t, lang, setSelectedLocationId } = usePPP();
  if (locations.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl uppercase leading-none">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {locations.map((l) => (
          <li key={l.id} className="border border-border bg-card p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="font-display text-xl uppercase leading-tight">{l.neighborhood}</p>
              <span
                className={`shrink-0 border px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-widest ${badgeClass}`}
              >
                {l.lifecycleStatus === "open"
                  ? t("Daily", "Tous les jours", "Todos los días")
                  : l.lifecycleStatus === "coming_soon"
                    ? t("Coming soon", "Bientôt", "Próximamente")
                    : t("Closed", "Fermé", "Cerrado")}
              </span>
            </div>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {l.address}, {l.city} ({l.province})
              </span>
            </p>
            <p className="mt-2 text-sm">{locationHours(l, lang)}</p>
            <Link
              onClick={() => setSelectedLocationId(l.id)}
              to="/locations/$slug"
              params={{ slug: l.slug }}
              className="mt-3 inline-block border border-border px-4 py-2 text-xs font-bold uppercase tracking-widest focus-ppp hover:border-primary"
            >
              {canOrder(l)
                ? t("Menu & details", "Menu et détails", "Menú y detalles")
                : t("View details", "Voir les détails", "Ver detalles")}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
