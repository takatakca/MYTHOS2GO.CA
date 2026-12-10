import { NDG_LOCATION_ID, canOrder, locationById } from "@/config/locations";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";

/** The NDG price list cannot be presented as another kitchen's menu. */
export function KitchenOptions() {
  const { t, setSelectedLocationId } = usePPP();
  const kitchen = useSelectedRestaurantLocation();
  const ndg = locationById(NDG_LOCATION_ID);
  const link =
    "inline-flex items-center justify-center border border-border px-4 py-3 text-center font-bold focus-ppp hover:border-primary";
  return (
    <div className="mx-auto max-w-2xl space-y-5 px-5 py-10">
      <p className="text-sm">
        {kitchen.address}, {kitchen.city}
      </p>
      <p>
        {t(
          "For this kitchen’s menu and prices, contact the restaurant.",
          "Pour connaître le menu et les prix de cette cuisine, contactez le restaurant.",
          "Para consultar el menú y los precios de este local, contacta con el restaurante.",
        )}
      </p>
      <div className="flex flex-wrap gap-3">
        {kitchen.phone && (
          <a className={link} href={`tel:${kitchen.phone.e164}`}>
            {kitchen.phone.display}
          </a>
        )}
        {kitchen.ordering.uberEats && (
          <a className={link} href={kitchen.ordering.uberEats}>
            {t("View on Uber Eats", "Voir sur Uber Eats", "Ver en Uber Eats")}
          </a>
        )}
      </div>
      {ndg && canOrder(ndg) && (
        <button
          type="button"
          className="bg-primary px-4 py-3 font-bold text-primary-foreground focus-ppp"
          onClick={() => {
            setSelectedLocationId(ndg.id);
          }}
        >
          {t(
            "Switch to NDG and view its menu",
            "Passer à NDG et voir son menu",
            "Cambiar a NDG y ver su menú",
          )}
        </button>
      )}
    </div>
  );
}
