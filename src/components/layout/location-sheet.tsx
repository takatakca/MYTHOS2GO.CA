import { useRef } from "react";
import { useDialogKeyboard } from "@/lib/use-dialog-keyboard";
import { ArrowUpRight, Bell, MapPin, Phone, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";
import {
  canOrder,
  locationHours,
  comingSoonLocations,
  openLocations,
  pastLocations,
  type RestaurantLocation,
} from "@/config/locations";

/**
 * Grouped store selector: OPEN, COMING SOON and PAST LOCATIONS never share a
 * visual treatment. Only OPEN + Mythos & Go Direct stores expose an order path.
 */
export function LocationSheet() {
  const { locationSheetOpen, closeLocationSheet, t } = usePPP();
  const selected = useSelectedRestaurantLocation();
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  useDialogKeyboard(locationSheetOpen, closeLocationSheet, panel, close);
  if (!locationSheetOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-background/80 backdrop-blur-sm sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        ref={panel}
        tabIndex={-1}
        aria-label={t("Choose a location", "Choisir un emplacement", "Elegir un local")}
        className="max-h-[90dvh] w-full max-w-lg overflow-y-auto surface-panel p-6 rise-in"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl uppercase">
              {t("Your Mythos & Go", "Votre Mythos & Go", "Tu Mythos & Go")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t(
                "Select a kitchen to see its ordering options.",
                "Choisissez une cuisine pour voir ses options de commande.",
                "Elige una cocina para ver las opciones de pedido.",
              )}
            </p>
          </div>
          <button
            ref={close}
            onClick={closeLocationSheet}
            aria-label={t("Close", "Fermer", "Cerrar")}
            className="rounded-lg border border-border p-2 focus-ppp"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <LocationGroup
          label={t("Open locations", "Emplacements ouverts", "Locales abiertos")}
          badgeClass="border-primary text-accent"
          locations={openLocations}
          selectedId={selected.id}
        />
        <LocationGroup
          label={t("Coming soon", "Bientôt ouvert", "Próximamente")}
          badgeClass="border-accent text-accent"
          locations={comingSoonLocations}
          selectedId={selected.id}
        />
        <LocationGroup
          label={t("Past locations", "Anciens emplacements", "Antiguos locales")}
          badgeClass="border-border text-muted-foreground"
          locations={pastLocations}
          selectedId={selected.id}
        />
      </div>
    </div>
  );
}

function LocationGroup({
  label,
  badgeClass,
  locations,
  selectedId,
}: {
  label: string;
  badgeClass: string;
  locations: RestaurantLocation[];
  selectedId: string;
}) {
  const { t } = usePPP();
  if (locations.length === 0) return null;

  return (
    <div className="mt-6">
      <p className="text-[0.6rem] font-bold uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </p>
      <ul className="mt-2 space-y-3">
        {locations.map((l) => (
          <li key={l.id}>
            <LocationRow loc={l} badgeClass={badgeClass} selected={l.id === selectedId} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function LocationRow({
  loc,
  badgeClass,
  selected,
}: {
  loc: RestaurantLocation;
  badgeClass: string;
  selected: boolean;
}) {
  const { t, lang, setSelectedLocationId, closeLocationSheet } = usePPP();
  const orderable = canOrder(loc);
  const isClosed = loc.lifecycleStatus === "closed" || loc.lifecycleStatus === "temporarily_closed";
  const isComingSoon = loc.lifecycleStatus === "coming_soon";

  return (
    <div
      className={`rounded-2xl border p-4 transition-colors ${
        selected ? "border-primary bg-card" : "border-border bg-card"
      }`}
    >
      <button
        aria-pressed={selected}
        onClick={() => {
          setSelectedLocationId(loc.id);
          closeLocationSheet();
        }}
        className="w-full text-left focus-ppp"
      >
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-xl uppercase">{loc.neighborhood}</p>
          <span
            className={`border px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-widest ${badgeClass}`}
          >
            {isClosed
              ? t("Closed", "Fermé", "Cerrado")
              : isComingSoon
                ? t("Coming soon", "Bientôt", "Próximamente")
                : t("Daily", "Tous les jours", "A diario")}
          </span>
        </div>
        <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 text-primary" /> {loc.address}, {loc.city} ({loc.province})
        </p>
        {!isClosed && !isComingSoon && <p className="mt-2 text-sm">{locationHours(loc, lang)}</p>}
        {loc.phone && (
          <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4 text-primary" /> {loc.phone.display}
          </p>
        )}
      </button>

      <div className="mt-3 flex gap-2">
        {!isClosed && !isComingSoon ? (
          <>
            <Link
              to="/locations/$slug"
              params={{ slug: loc.slug }}
              onClick={() => {
                setSelectedLocationId(loc.id);
                closeLocationSheet();
              }}
              className="flex-1 bg-primary px-3 py-2 text-center text-xs font-bold uppercase tracking-widest text-primary-foreground focus-ppp"
            >
              {orderable
                ? t("Menu & details", "Menu et détails", "Menú y detalles")
                : t("Contact & options", "Contact et options", "Contacto y opciones")}
            </Link>
            {loc.google.directionsUrl && (
              <a
                href={loc.google.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 border border-border px-3 py-2 text-center text-xs font-bold uppercase tracking-widest focus-ppp hover:border-primary"
              >
                {t("Directions", "Itinéraire", "Cómo llegar")}
              </a>
            )}
          </>
        ) : isComingSoon ? (
          <Link
            to="/locations/$slug"
            params={{ slug: loc.slug }}
            onClick={closeLocationSheet}
            className="flex flex-1 items-center justify-center gap-1.5 border border-border px-3 py-2 text-center text-xs font-bold uppercase tracking-widest focus-ppp hover:border-primary"
          >
            <Bell className="h-3.5 w-3.5 text-accent" />
            {t("Get updates", "Recevoir les nouvelles", "Ver novedades")}
          </Link>
        ) : (
          <>
            <span className="flex-1 border border-dashed border-border px-3 py-2 text-center text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">
              {t("This location is closed", "Cet emplacement est fermé", "Este local está cerrado")}
            </span>
            <Link
              to="/locations"
              onClick={closeLocationSheet}
              className="flex flex-1 items-center justify-center gap-1.5 border border-border px-3 py-2 text-center text-xs font-bold uppercase tracking-widest focus-ppp hover:border-primary"
            >
              {t("Find another", "Trouver un autre", "Buscar otro")}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
