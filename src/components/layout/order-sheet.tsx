import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Phone, ShoppingBag, X } from "lucide-react";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";
import { websiteDeliveryAt } from "@/config/delivery";
import { trackExternalOrder } from "@/lib/analytics";
import { useDialogKeyboard } from "@/lib/use-dialog-keyboard";
import { orderSearch } from "@/lib/order-links";

/** Show only channels for the selected kitchen. A listing does not guarantee delivery. */
export function OrderSheet() {
  const { orderSheetOpen, closeOrderSheet, mode, setMode, openLocationSheet, locationId, t } =
    usePPP();
  const store = useSelectedRestaurantLocation();
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  useDialogKeyboard(orderSheetOpen, closeOrderSheet, panel, close);
  if (!orderSheetOpen) return null;

  const pickup = mode === "pickup";
  const direct = locationId === store.id && (pickup || websiteDeliveryAt(store.id));
  const heading = t("Order options", "Options de commande", "Opciones de pedido");
  const listings = [
    { id: "uber_eats", name: "Uber Eats", url: store.ordering.uberEats },
    { id: "doordash", name: "DoorDash", url: store.ordering.doorDash },
    { id: "skip", name: "SkipTheDishes", url: store.ordering.skip },
  ] as const;

  return (
    <div className="fixed inset-0 z-[85] flex items-end justify-center bg-background/85 backdrop-blur-sm sm:items-center">
      <div
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={heading}
        className="max-h-[90dvh] w-full max-w-xl overflow-y-auto border border-border bg-card promo-in"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-display text-2xl uppercase leading-none">{heading}</h2>
          <button
            ref={close}
            onClick={closeOrderSheet}
            aria-label={t("Close", "Fermer", "Cerrar")}
            className="border border-border p-2 focus-ppp"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-3 p-5">
          <button
            onClick={() => {
              closeOrderSheet();
              openLocationSheet();
            }}
            className="flex w-full items-center gap-2 border border-dashed border-border px-4 py-3 text-left focus-ppp"
          >
            <MapPin className="h-4 w-4 shrink-0 text-primary" />
            <span>
              <strong>{store.neighborhood}</strong>
              <br />
              {store.address}
            </span>
            <span className="ml-auto text-sm underline">{t("Change", "Changer", "Cambiar")}</span>
          </button>
          <div className="grid grid-cols-2 gap-2">
            {(["pickup", "delivery"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={`border px-3 py-3 font-bold focus-ppp ${mode === m ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
              >
                {m === "pickup"
                  ? t("Pickup", "Cueillette", "Recoger")
                  : t("Delivery", "Livraison", "Entrega")}
              </button>
            ))}
          </div>
          {direct ? (
            <Link
              to="/order"
              search={orderSearch()}
              onClick={closeOrderSheet}
              className="flex items-center gap-3 bg-primary p-4 font-display text-xl uppercase text-primary-foreground focus-ppp"
            >
              <ShoppingBag className="h-5 w-5" />
              {t("Build your order", "Préparer ma commande", "Preparar mi pedido")}
            </Link>
          ) : (
            <p role="status" className="text-sm">
              {pickup
                ? t(
                    "Call this kitchen for its pickup menu.",
                    "Appelez cette cuisine pour connaître son menu à emporter.",
                    "Llama a esta cocina para consultar el menú para llevar.",
                  )
                : t(
                    "Call to check delivery to your address and the fee.",
                    "Appelez pour vérifier la livraison à votre adresse et les frais.",
                    "Llama para confirmar la entrega a tu dirección y la tarifa.",
                  )}
            </p>
          )}
          {store.phone && (
            <a
              href={`tel:${store.phone.e164}`}
              className="flex items-center gap-3 border border-border p-4 font-semibold focus-ppp hover:border-primary"
            >
              <Phone className="h-4 w-4 shrink-0 text-primary" />
              {t("Call", "Appeler", "Llamar")} {store.phone.display}
            </a>
          )}
          {listings.map(
            ({ id, name, url }) =>
              url && (
                <a
                  key={id}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackExternalOrder(id, store.id)}
                  className="flex items-center gap-2 border border-border p-4 text-sm underline hover:border-primary focus-ppp"
                >
                  {t(
                    "Check availability on",
                    "Vérifier la disponibilité sur",
                    "Consultar disponibilidad en",
                  )}{" "}
                  {name}
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
              ),
          )}
        </div>
      </div>
    </div>
  );
}
