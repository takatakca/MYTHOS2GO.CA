import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { GoogleButton } from "@/components/auth/google-button";
import { GOOGLE_SIGN_IN_ENABLED } from "@/config/auth-flags";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";
import { locationHours } from "@/config/locations";

export function SignedOutHero({ accountsAvailable }: { accountsAvailable: boolean }) {
  const { t, lang, locationId, cart } = usePPP();
  const kitchen = useSelectedRestaurantLocation();

  return (
    <section className="border border-border bg-card p-5 sm:p-8">
      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
        {kitchen.displayName}
      </p>
      <h1 className="mt-3 font-display text-4xl uppercase leading-none sm:text-6xl">
        {t("My account", "Mon compte", "Mi cuenta")}
      </h1>
      {!accountsAvailable && (
        <p className="mt-3 max-w-xl text-sm">
          {t(
            "Customer accounts are unavailable. You can still check the hours and call the restaurant.",
            "Les comptes clients sont indisponibles. Vous pouvez consulter les horaires et appeler le restaurant.",
            "Las cuentas de clientes no están disponibles. Puedes consultar el horario y llamar al restaurante.",
          )}
        </p>
      )}
      <p className="mt-2 text-sm text-muted-foreground">
        {kitchen.address} · {locationHours(kitchen, lang)}
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        {accountsAvailable && (
          <>
            {GOOGLE_SIGN_IN_ENABLED && <GoogleButton />}
            <Link
              to="/account/sign-in"
              search={{ returnTo: "/account" }}
              className="press-tap border border-border px-5 py-3 font-display text-lg uppercase leading-none focus-ppp"
            >
              {t("Sign in", "Se connecter", "Iniciar sesión")}
            </Link>
            <Link
              to="/account/sign-up"
              className="press-tap border border-border px-5 py-3 font-display text-lg uppercase leading-none focus-ppp"
            >
              {t("Create an account", "Créer un compte", "Crear una cuenta")}
            </Link>
          </>
        )}
        <Link
          to="/menu"
          className="press-tap bg-primary px-5 py-3 font-display text-lg uppercase leading-none text-primary-foreground focus-ppp"
        >
          {locationId
            ? t("View the menu", "Voir le menu", "Ver el menú")
            : t(
                "View kitchen options",
                "Voir les options de la cuisine",
                "Ver opciones del restaurante",
              )}
        </Link>
        {locationId && cart.length > 0 && (
          <Link
            to="/checkout"
            className="press-tap border border-border px-5 py-3 font-display text-lg uppercase leading-none focus-ppp"
          >
            {t("View cart", "Voir le panier", "Ver el carrito")}
          </Link>
        )}
        {kitchen.phone && (
          <a
            href={`tel:${kitchen.phone.e164}`}
            className="press-tap inline-flex items-center gap-2 border border-border px-5 py-3 font-display text-lg uppercase leading-none focus-ppp"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            {t("Call", "Appeler", "Llamar")} {kitchen.phone.display}
          </a>
        )}
      </div>
    </section>
  );
}
