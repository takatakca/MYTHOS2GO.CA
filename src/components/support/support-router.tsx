import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Clock,
  ExternalLink,
  Gift,
  HelpCircle,
  MapPin,
  Package,
  Phone,
  PhoneCall,
  Receipt,
  ShieldAlert,
  Store,
  User,
} from "lucide-react";
import { usePPP, type SupportOrderChannel } from "@/context/ppp-store";
import { NDG_LOCATION_ID, locationById, restaurantLocations } from "@/config/locations";
import { marketplaceSupport } from "@/config/external-presence";
import { trackSupportRouted } from "@/lib/analytics";

type Channel = SupportOrderChannel;

const CHANNELS: {
  id: Channel;
  labelEn: string;
  labelFr: string;
  labelEs: string;
  icon: typeof Store;
}[] = [
  {
    id: "direct",
    labelEn: "Mythos & Go Direct (this site)",
    labelFr: "Mythos & Go Direct (ce site)",
    labelEs: "Mythos & Go Direct (este sitio)",
    icon: Store,
  },
  {
    id: "phone",
    labelEn: "Called it in",
    labelFr: "Commandé par téléphone",
    labelEs: "Por teléfono",
    icon: Phone,
  },
  {
    id: "uber_eats",
    labelEn: "Uber Eats",
    labelFr: "Uber Eats",
    labelEs: "Uber Eats",
    icon: Package,
  },
  { id: "doordash", labelEn: "DoorDash", labelFr: "DoorDash", labelEs: "DoorDash", icon: Package },
  {
    id: "skip",
    labelEn: "SkipTheDishes",
    labelFr: "SkipTheDishes",
    labelEs: "SkipTheDishes",
    icon: Package,
  },
  {
    id: "not_yet",
    labelEn: "Haven't ordered yet",
    labelFr: "Je n'ai pas encore commandé",
    labelEs: "Aún no he pedido",
    icon: HelpCircle,
  },
];

type Issue =
  | "missing_item"
  | "wrong_order"
  | "late_delivery"
  | "refund"
  | "allergy"
  | "hours"
  | "menu_question"
  | "account_rewards";

const FIRST_PARTY_ISSUES: {
  id: Issue;
  labelEn: string;
  labelFr: string;
  labelEs: string;
  icon: typeof Package;
}[] = [
  {
    id: "missing_item",
    labelEn: "Missing item",
    labelFr: "Article manquant",
    labelEs: "Falta un artículo",
    icon: Package,
  },
  {
    id: "wrong_order",
    labelEn: "Wrong order",
    labelFr: "Mauvaise commande",
    labelEs: "Pedido equivocado",
    icon: ShieldAlert,
  },
  {
    id: "late_delivery",
    labelEn: "Late delivery / pickup",
    labelFr: "Livraison ou cueillette en retard",
    labelEs: "Retraso en la entrega o recogida",
    icon: Clock,
  },
  {
    id: "refund",
    labelEn: "Refund / payment",
    labelFr: "Remboursement / paiement",
    labelEs: "Reembolso o pago",
    icon: Receipt,
  },
  {
    id: "allergy",
    labelEn: "Allergy / food safety",
    labelFr: "Allergie / sécurité alimentaire",
    labelEs: "Alergia o seguridad alimentaria",
    icon: AlertTriangle,
  },
  {
    id: "hours",
    labelEn: "Hours / location",
    labelFr: "Heures / emplacement",
    labelEs: "Horario o ubicación",
    icon: MapPin,
  },
  {
    id: "menu_question",
    labelEn: "Menu question",
    labelFr: "Question sur le menu",
    labelEs: "Preguntas sobre el menú",
    icon: HelpCircle,
  },
  {
    id: "account_rewards",
    labelEn: "Account / rewards",
    labelFr: "Compte / récompenses",
    labelEs: "Cuenta o recompensas",
    icon: User,
  },
];

const THIRD_PARTY_ISSUES: {
  id: "food" | "delivery";
  labelEn: string;
  labelFr: string;
  labelEs: string;
  icon: typeof Package;
}[] = [
  {
    id: "food",
    labelEn: "Food quality / wrong item",
    labelFr: "Qualité de la nourriture / article erroné",
    labelEs: "Calidad de la comida o artículo incorrecto",
    icon: ShieldAlert,
  },
  {
    id: "delivery",
    labelEn: "Courier, tracking or payment",
    labelFr: "Livreur, suivi ou paiement",
    labelEs: "Repartidor, seguimiento o pago",
    icon: Package,
  },
];

/**
 * Full "Where did you order?" → issue-type decision tree.
 * Marketplace orders are always deep-linked to that marketplace's own
 * support/help destination — Mythos & Go never claims it can refund, cancel or
 * track a marketplace order. First-party issues route to Mythos & Go phone/contact.
 */
export function SupportRouter() {
  const { t, setSupportContext, lastSupportChannel, selectedLocationId } = usePPP();
  const [channel, setChannel] = useState<Channel | null>(lastSupportChannel ?? null);
  const [issue, setIssue] = useState<Issue | "food" | "delivery" | null>(null);
  const [locSlug, setLocSlug] = useState<string | null>(null);

  const activeLocation =
    restaurantLocations.find(
      (l) => l.slug === (locSlug ?? locationById(selectedLocationId)?.slug),
    ) ??
    locationById(NDG_LOCATION_ID) ??
    restaurantLocations[0]!;

  const isThirdParty = channel === "uber_eats" || channel === "doordash" || channel === "skip";
  const isFirstParty = channel === "direct" || channel === "phone";

  const marketplace = isThirdParty ? marketplaceSupport[channel] : undefined;

  const issueOptions = useMemo(
    () => (isThirdParty ? THIRD_PARTY_ISSUES : FIRST_PARTY_ISSUES),
    [isThirdParty],
  );

  function pickChannel(c: Channel) {
    setChannel(c);
    setIssue(null);
    setSupportContext(c, activeLocation.id);
    trackSupportRouted(c === "not_yet" ? "general" : c === "phone" ? "phone_order" : "location");
  }

  function reset() {
    setChannel(null);
    setLocSlug(null);
    setIssue(null);
  }

  return (
    <div className="border border-border bg-card p-4 sm:p-6">
      {channel && (
        <button
          type="button"
          onClick={reset}
          className="press-tap mb-3 inline-flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground focus-ppp"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t("Start over", "Recommencer", "Volver a empezar")}
        </button>
      )}

      <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
        {t("Order help", "Aide à la commande", "Ayuda con el pedido")}
      </p>
      <h3 className="mt-1 font-display text-2xl uppercase leading-none sm:text-3xl">
        {channel === null
          ? t("Where did you order?", "Où avez-vous commandé?", "¿Dónde hizo su pedido?")
          : t("What happened?", "Que s'est-il passé?", "¿Qué ocurrió?")}
      </h3>

      {/* Step 1 — order channel */}
      {channel === null && (
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {CHANNELS.map((c) => {
            const Icon = c.icon;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => pickChannel(c.id)}
                className="press-tap flex flex-col items-start gap-2 border border-border p-3 text-left transition-colors hover:border-primary focus-ppp"
              >
                <Icon className="h-4 w-4 text-primary" />
                <span className="font-display text-sm uppercase leading-tight">
                  {t(c.labelEn, c.labelFr, c.labelEs)}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Step 2 — issue type */}
      {channel !== null && channel !== "not_yet" && issue === null && (
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {issueOptions.map((opt) => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setIssue(opt.id)}
                className="press-tap flex flex-col items-start gap-2 border border-border p-3 text-left transition-colors hover:border-primary focus-ppp"
              >
                <Icon className="h-4 w-4 text-primary" />
                <span className="font-display text-xs uppercase leading-tight">
                  {t(opt.labelEn, opt.labelFr, opt.labelEs)}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Haven't ordered yet → general contact */}
      {channel === "not_yet" && (
        <div className="mt-4 border border-border bg-background p-3 sm:p-4">
          <p className="text-sm text-muted-foreground">
            {t(
              "For gift cards, account, careers, franchise or a general question, use Contact.",
              "Pour les cartes-cadeaux, un compte, les carrières, la franchise ou une question générale, utilisez Contact.",
              "Para preguntas sobre tarjetas de regalo, cuentas, empleo o franquicias, consulte Contacto.",
            )}
          </p>
          <Link
            to="/contact"
            className="press-tap mt-3 inline-flex items-center gap-2 bg-primary px-4 py-3 font-display text-lg uppercase leading-none text-primary-foreground focus-ppp"
          >
            <Store className="h-4 w-4" />
            {t("Go to Contact", "Aller à Contact", "Ir a Contacto")}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      {/* Third-party: courier/tracking/payment → provider owns it, no exceptions */}
      {isThirdParty && issue === "delivery" && marketplace && (
        <div className="mt-4 border border-border bg-background p-3 sm:p-4">
          <p className="text-sm text-muted-foreground">
            {t(
              `This order was placed through ${marketplace.name}. Order tracking, courier issues, cancellations and marketplace refunds are handled through ${marketplace.name} — Mythos & Go cannot refund, cancel or track an order placed on another platform.`,
              `Cette commande a été passée via ${marketplace.name}. Le suivi de commande, les problèmes de livreur, les annulations et les remboursements sont gérés par ${marketplace.name} — Mythos & Go ne peut pas rembourser, annuler ni suivre une commande passée sur une autre plateforme.`,
              `${marketplace.name} gestiona el seguimiento, la entrega, los reembolsos y las cancelaciones de los pedidos realizados en su plataforma.`,
            )}
          </p>
          {marketplace.supportUrl ? (
            <a
              href={marketplace.supportUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackSupportRouted("location")}
              className="press-tap mt-3 inline-flex items-center gap-2 bg-primary px-4 py-3 font-display text-lg uppercase leading-none text-primary-foreground focus-ppp"
            >
              {t(
                `Open ${marketplace.name} support`,
                `Ouvrir le support ${marketplace.name}`,
                `Abrir la ayuda de ${marketplace.name}`,
              )}
              <ExternalLink className="h-4 w-4" />
            </a>
          ) : (
            <p className="mt-3 text-xs text-muted-foreground">
              {t(
                "Open your order in the app you ordered from and choose Help.",
                "Ouvrez votre commande dans l'application utilisée et choisissez Aide.",
                "Abra el pedido en la aplicación donde lo hizo y elija Ayuda.",
              )}
            </p>
          )}
        </div>
      )}

      {/* Third-party: food quality → Mythos & Go can take feedback, but not refund the marketplace order */}
      {isThirdParty && issue === "food" && marketplace && (
        <div className="mt-4 border border-border bg-background p-3 sm:p-4">
          <p className="text-sm text-muted-foreground">
            {t(
              `Because this order was placed through ${marketplace.name}, delivery, payment and refunds stay with ${marketplace.name}. Mythos & Go can still hear about a food quality issue so the kitchen can fix it going forward.`,
              `Comme cette commande a été passée via ${marketplace.name}, la livraison, le paiement et les remboursements restent gérés par ${marketplace.name}. Mythos & Go peut tout de même recevoir vos commentaires sur la qualité de la nourriture pour que la cuisine s'améliore.`,
              `${marketplace.name} gestiona la entrega, los pagos y los reembolsos. También puede informar al restaurante sobre la calidad de la comida.`,
            )}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {marketplace.supportUrl && (
              <a
                href={marketplace.supportUrl}
                target="_blank"
                rel="noreferrer"
                className="press-tap inline-flex items-center gap-2 bg-primary px-4 py-3 font-display text-sm uppercase leading-none text-primary-foreground focus-ppp"
              >
                {t(
                  `Open ${marketplace.name} support`,
                  `Ouvrir le support ${marketplace.name}`,
                  `Abrir la ayuda de ${marketplace.name}`,
                )}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <Link
              to="/contact"
              className="press-tap inline-flex items-center gap-2 border border-border px-4 py-3 font-display text-sm uppercase leading-none text-foreground hover:border-primary focus-ppp"
            >
              {t(
                "Tell Mythos & Go about the food",
                "Parler de la nourriture à Mythos & Go",
                "Comentar la comida con Mythos & Go",
              )}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* First-party (direct/phone) resolved issue → Mythos & Go phone/contact/callback */}
      {isFirstParty && issue !== null && (
        <div className="mt-4 border border-border bg-background p-3 sm:p-4">
          <label className="block">
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-muted-foreground">
              {t("Which location?", "Quel emplacement?", "¿En qué local?")}
            </span>
            <select
              value={activeLocation.slug}
              onChange={(e) => {
                setLocSlug(e.target.value);
                const loc = restaurantLocations.find((l) => l.slug === e.target.value);
                if (loc) setSupportContext(channel!, loc.id);
              }}
              className="mt-1.5 w-full border border-border bg-card px-3 py-2 text-sm focus-ppp"
            >
              {restaurantLocations.map((l) => (
                <option key={l.slug} value={l.slug}>
                  {l.displayName}
                </option>
              ))}
            </select>
          </label>

          <p className="mt-3 text-sm text-muted-foreground">
            {issue === "allergy"
              ? t(
                  "For an allergy or food-safety concern, call the location right away so the team can help.",
                  "Pour une allergie ou une préoccupation de sécurité alimentaire, appelez l'emplacement immédiatement pour que l'équipe puisse vous aider.",
                  "Si tiene dudas sobre alergias o seguridad alimentaria, llame al local.",
                )
              : issue === "account_rewards"
                ? t(
                    "Call us with questions about accounts or rewards.",
                    "Appelez-nous pour toute question sur les comptes et les récompenses.",
                    "Llámenos si tiene preguntas sobre cuentas o recompensas.",
                  )
                : t(
                    "Call the restaurant with the details of your direct order.",
                    "Appelez le restaurant avec les détails de votre commande.",
                    "Llame al restaurante con los datos del pedido.",
                  )}
          </p>

          {activeLocation.phone ? (
            <a
              href={`tel:${activeLocation.phone.e164}`}
              onClick={() => trackSupportRouted("phone_order")}
              className="press-tap mt-3 inline-flex items-center gap-2 bg-primary px-4 py-3 font-display text-lg uppercase leading-none text-primary-foreground focus-ppp"
            >
              <PhoneCall className="h-4 w-4" />
              {activeLocation.phone.display}
            </a>
          ) : (
            <p className="mt-3 border border-border bg-card p-3 text-xs text-muted-foreground">
              {t(
                "A phone number for this location isn't published yet.",
                "Le numéro de téléphone de cet emplacement n'est pas encore publié.",
                "No hay un número de teléfono publicado para este local.",
              )}
            </p>
          )}
          <div className="mt-2 flex flex-wrap gap-3">
            <Link
              to="/contact"
              onClick={() => trackSupportRouted("general")}
              className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-accent underline focus-ppp"
            >
              <MapPin className="h-3.5 w-3.5" />
              {t(
                "Full location contact info",
                "Coordonnées complètes de l'emplacement",
                "Datos de contacto del local",
              )}
            </Link>
            {issue === "account_rewards" && (
              <Link
                to="/faq"
                className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-accent underline focus-ppp"
              >
                <Gift className="h-3.5 w-3.5" />
                {t("Rewards FAQ", "FAQ récompenses", "Preguntas frecuentes sobre recompensas")}
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
