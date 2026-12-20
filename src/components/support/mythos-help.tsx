import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { PPPLogo } from "@/components/brand/ppp-logo";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { brandKitchen, brandPhone, orderLinkUrl } from "@/config/brands";
import { useBrand } from "@/context/brand";
import { usePPP } from "@/context/ppp-store";

function MythosHelpLayout({ heading, children }: { heading: string; children: ReactNode }) {
  const brand = useBrand();
  const phone = brandPhone(brand);
  const { t } = usePPP();

  return (
    <main className="mx-auto min-h-dvh max-w-3xl px-4 py-10 sm:py-12">
      <div className="flex items-center justify-between gap-3">
        <Link to="/" aria-label={brand.name} className="rounded-sm focus-ppp">
          <PPPLogo withWordmark />
        </Link>
        <LanguageSwitcher />
      </div>
      <h1 className="mt-8 font-display text-4xl uppercase leading-none sm:text-6xl">{heading}</h1>
      {children}
      <a
        href={`tel:${phone.e164}`}
        className="mt-6 inline-flex rounded bg-primary px-4 py-2 font-semibold text-primary-foreground focus-ppp"
      >
        {t("Call Mythos & Go", "Appeler Mythos & Go", "Llamar a Mythos & Go")} · {phone.display}
      </a>
    </main>
  );
}

export function MythosSupportPage() {
  const { t } = usePPP();

  return (
    <MythosHelpLayout
      heading={t("How can we help?", "Comment pouvons-nous vous aider?", "¿Cómo podemos ayudarte?")}
    >
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <section className="rounded-lg border border-border bg-card p-4">
          <h2 className="font-semibold">
            {t(
              "Phone orders and kitchen questions",
              "Commandes par téléphone et questions sur les cuisines",
              "Pedidos por teléfono y consultas sobre los locales",
            )}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {t(
              "Call the kitchen for a phone order, pickup questions or menu and opening hours.",
              "Appelez la cuisine pour une commande par téléphone ou une question sur la cueillette, le menu ou les horaires.",
              "Llame al local para pedidos por teléfono, consultas sobre la recogida, el menú o los horarios.",
            )}
          </p>
          <Link to="/order" className="mt-3 inline-block text-sm font-semibold underline focus-ppp">
            {t("Kitchen contact details", "Coordonnées des cuisines", "Contacto de los locales")}
          </Link>
        </section>
        <section className="rounded-lg border border-border bg-card p-4">
          <h2 className="font-semibold">
            {t(
              "Orders placed in a delivery app",
              "Commandes passées dans une application de livraison",
              "Pedidos hechos en una aplicación de reparto",
            )}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {t(
              "Open your receipt in the app where you ordered for tracking, cancellation or refund help.",
              "Ouvrez votre reçu dans l’application où vous avez commandé pour le suivi, l’annulation ou le remboursement.",
              "Abra el recibo en la aplicación en la que hizo el pedido para ver el seguimiento, cancelarlo o solicitar un reembolso.",
            )}
          </p>
        </section>
      </div>
      <Link to="/faq" className="mt-4 block w-fit underline focus-ppp">
        {t("Browse FAQ", "Voir la FAQ", "Consultar preguntas frecuentes")}
      </Link>
    </MythosHelpLayout>
  );
}

export function MythosFaqPage() {
  const brand = useBrand();
  const { t } = usePPP();
  const ndg = brandKitchen(brand, "ndg");
  const saintLeonard = brandKitchen(brand, "st-leonard");

  return (
    <MythosHelpLayout heading={t("FAQ", "FAQ", "Preguntas frecuentes")}>
      <div className="mt-5 divide-y divide-border rounded-lg border border-border bg-card">
        <details className="p-4">
          <summary className="cursor-pointer font-semibold focus-ppp">
            {t(
              "Where are the kitchens?",
              "Où se trouvent les cuisines?",
              "¿Dónde están los locales?",
            )}
          </summary>
          <ul className="mt-2 space-y-2 text-sm">
            <li>
              <Link to="/locations/$slug" params={{ slug: "ndg" }} className="underline focus-ppp">
                {ndg.street}
              </Link>
            </li>
            <li>
              <Link
                to="/locations/$slug"
                params={{ slug: "saint-leonard" }}
                className="underline focus-ppp"
              >
                {saintLeonard.street}
              </Link>
            </li>
          </ul>
        </details>
        <details className="p-4">
          <summary className="cursor-pointer font-semibold focus-ppp">
            {t(
              "How do I order or ask about delivery?",
              "Comment commander ou vérifier la livraison?",
              "¿Cómo hago un pedido o consulto sobre el reparto?",
            )}
          </summary>
          <p className="mt-2 text-sm text-muted-foreground">
            {t(
              "Call to confirm your kitchen, the pickup time or delivery availability. Online checkout is unavailable.",
              "Appelez pour confirmer la cuisine, l’heure de cueillette ou la disponibilité de la livraison. La caisse en ligne est indisponible.",
              "Llame para confirmar el local, la hora de recogida o la disponibilidad de entrega. El pago en línea no está disponible.",
            )}
          </p>
          <Link to="/order" className="mt-2 inline-block text-sm underline focus-ppp">
            {t("Kitchen contact details", "Coordonnées des cuisines", "Contacto de los locales")}
          </Link>
        </details>
        <details className="p-4">
          <summary className="cursor-pointer font-semibold focus-ppp">
            {t(
              "Which kitchen's menu is published?",
              "Le menu publié correspond à quelle cuisine?",
              "¿De qué local es el menú publicado?",
            )}
          </summary>
          <p className="mt-2 text-sm text-muted-foreground">
            {t(
              "The published dishes and prices are for NDG. Call the Saint-Léonard kitchen for its current menu and prices.",
              "Les plats et les prix publiés sont ceux de NDG. Appelez la cuisine de Saint-Léonard pour connaître son menu et ses prix.",
              "Los platos y precios publicados son los de NDG. Llame al local de Saint-Léonard para conocer su menú y precios.",
            )}
          </p>
          <Link to="/menu" className="mt-2 inline-block text-sm underline focus-ppp">
            {t("Browse the menu", "Voir le menu", "Ver el menú")}
          </Link>
        </details>
      </div>
      <Link to="/support" className="mt-4 block w-fit underline focus-ppp">
        {t(
          "Get help with an order",
          "Obtenir de l’aide pour une commande",
          "Obtener ayuda con un pedido",
        )}
      </Link>
    </MythosHelpLayout>
  );
}

export function MythosTrackingPage() {
  const { t } = usePPP();

  return (
    <MythosHelpLayout
      heading={t("Track your order", "Suivre votre commande", "Consultar su pedido")}
    >
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <section className="rounded-lg border border-border bg-card p-4">
          <h2 className="font-semibold">
            {t("Phone order", "Commande par téléphone", "Pedido por teléfono")}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {t(
              "Call the kitchen where you placed the order. Mention the location and when you called.",
              "Appelez la cuisine où vous avez commandé. Précisez la succursale et l’heure de votre appel.",
              "Llame al local donde hizo su pedido. Indique el local y la hora en que llamó.",
            )}
          </p>
        </section>
        <section className="rounded-lg border border-border bg-card p-4">
          <h2 className="font-semibold">
            {t(
              "Delivery app order",
              "Commande dans une application de livraison",
              "Pedido en una aplicación de reparto",
            )}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {t(
              "Open the receipt in the app where you ordered to check the status.",
              "Ouvrez le reçu dans l’application où vous avez commandé pour vérifier l’état de la commande.",
              "Abra el recibo en la aplicación en la que hizo el pedido para consultar el estado.",
            )}
          </p>
        </section>
      </div>
      <Link to="/support" preload={false} className="mt-4 block w-fit underline focus-ppp">
        {t(
          "Get help with an order",
          "Obtenir de l’aide pour une commande",
          "Obtener ayuda con un pedido",
        )}
      </Link>
    </MythosHelpLayout>
  );
}

export function MythosHelpCentrePage() {
  const { t } = usePPP();

  return (
    <MythosHelpLayout
      heading={t(
        "Mythos & Go Help centre",
        "Centre d’aide Mythos & Go",
        "Centro de ayuda de Mythos & Go",
      )}
    >
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <section className="rounded-lg border border-border bg-card p-4">
          <h2 className="font-semibold">
            {t("Orders and delivery", "Commandes et livraison", "Pedidos y reparto")}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {t(
              "For a phone order, call the kitchen. If you ordered through a delivery app, open your receipt in that app.",
              "Pour une commande par téléphone, appelez la cuisine. Si vous avez commandé dans une application de livraison, ouvrez le reçu dans cette application.",
              "Para un pedido por teléfono, llame al local. Si hizo el pedido en una aplicación de reparto, abra el recibo en esa aplicación.",
            )}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <Link to="/support" preload={false} className="font-semibold underline focus-ppp">
              {t("Order help", "Aide pour une commande", "Ayuda con un pedido")}
            </Link>
            <Link to="/track" preload={false} className="font-semibold underline focus-ppp">
              {t("Order tracking", "Suivi de commande", "Seguimiento de pedidos")}
            </Link>
          </div>
        </section>
        <section className="rounded-lg border border-border bg-card p-4">
          <h2 className="font-semibold">
            {t("Menu and kitchens", "Menu et cuisines", "Menú y locales")}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {t(
              "Browse the menu or find kitchen addresses and hours.",
              "Consultez le menu, les adresses et les horaires des cuisines.",
              "Consulte el menú o encuentre las direcciones y los horarios de los locales.",
            )}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <Link to="/menu" preload={false} className="font-semibold underline focus-ppp">
              {t("Browse the menu", "Consulter le menu", "Ver el menú")}
            </Link>
            <Link to="/locations" preload={false} className="font-semibold underline focus-ppp">
              {t("Find a kitchen", "Trouver une cuisine", "Encontrar un local")}
            </Link>
          </div>
        </section>
      </div>
      <Link to="/faq" preload={false} className="mt-4 block w-fit underline focus-ppp">
        {t("Frequently asked questions", "Questions fréquentes", "Preguntas frecuentes")}
      </Link>
    </MythosHelpLayout>
  );
}

export function MythosOrderSupportPage() {
  const { t } = usePPP();

  return (
    <MythosHelpLayout
      heading={t(
        "Help with a Mythos & Go order",
        "Aide pour une commande Mythos & Go",
        "Ayuda con un pedido de Mythos & Go",
      )}
    >
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <section className="rounded-lg border border-border bg-card p-4">
          <h2 className="font-semibold">
            {t("Phone order", "Commande par téléphone", "Pedido por teléfono")}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {t(
              "Call the kitchen where you ordered. Have the pickup location and time handy.",
              "Appelez la cuisine où vous avez commandé. Gardez le lieu et l’heure de cueillette à portée de main.",
              "Llame al local donde hizo el pedido. Tenga a mano el local y la hora de recogida.",
            )}
          </p>
          <Link
            to="/locations"
            preload={false}
            className="mt-3 inline-block text-sm font-semibold underline focus-ppp"
          >
            {t("Find your kitchen", "Trouver votre cuisine", "Encontrar su local")}
          </Link>
        </section>
        <section className="rounded-lg border border-border bg-card p-4">
          <h2 className="font-semibold">
            {t(
              "Delivery app order",
              "Commande dans une application de livraison",
              "Pedido en una aplicación de reparto",
            )}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {t(
              "Open your receipt in the app where you ordered for tracking, cancellation or refund help.",
              "Ouvrez votre reçu dans l’application où vous avez commandé pour le suivi, l’annulation ou le remboursement.",
              "Abra el recibo en la aplicación en la que hizo el pedido para ver el seguimiento, cancelarlo o solicitar un reembolso.",
            )}
          </p>
          <Link
            to="/track"
            preload={false}
            className="mt-3 inline-block text-sm font-semibold underline focus-ppp"
          >
            {t("Order tracking help", "Aide au suivi de commande", "Ayuda para seguir un pedido")}
          </Link>
        </section>
      </div>
      <Link to="/support" preload={false} className="mt-4 block w-fit underline focus-ppp">
        {t("Other help topics", "Autres sujets d’aide", "Otros temas de ayuda")}
      </Link>
    </MythosHelpLayout>
  );
}

export function MythosAccountHelpPage() {
  const { t } = usePPP();

  return (
    <MythosHelpLayout
      heading={t(
        "Mythos & Go account help",
        "Aide pour les comptes Mythos & Go",
        "Ayuda con las cuentas de Mythos & Go",
      )}
    >
      <p className="mt-5 text-muted-foreground">
        {t(
          "Direct customer accounts are unavailable. For help with a phone or delivery app order, visit order help or call the kitchen.",
          "Les comptes clients directs sont indisponibles. Pour une commande passée par téléphone ou dans une application de livraison, consultez l’aide aux commandes ou appelez la cuisine.",
          "Las cuentas directas de clientes no están disponibles. Para pedidos por teléfono o en una aplicación de reparto, consulte la ayuda con pedidos o llame al local.",
        )}
      </p>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
        <Link to="/support/order" preload={false} className="font-semibold underline focus-ppp">
          {t("Order help", "Aide aux commandes", "Ayuda con pedidos")}
        </Link>
        <Link to="/locations" preload={false} className="font-semibold underline focus-ppp">
          {t("Find a kitchen", "Trouver une cuisine", "Encontrar un local")}
        </Link>
      </div>
    </MythosHelpLayout>
  );
}

const topics = {
  "around-the-web": [
    "Around the web",
    "Sur le Web",
    "En la web",
    "View the Saint-Léonard menu listing. For current availability, call the kitchen.",
    "Consultez la fiche du menu de Saint-Léonard. Pour les disponibilités, appelez la cuisine.",
    "Consulta el menú de Saint-Léonard. Llama al local para confirmar la disponibilidad.",
  ],
  about: [
    "About Mythos & Go",
    "À propos de Mythos & Go",
    "Acerca de Mythos & Go",
    "Our Greek street food includes gyros and souvlaki, served in pitas or on plates.",
    "Notre cuisine de rue grecque propose des gyros et des souvlakis en pita ou en assiette.",
    "Nuestra cocina callejera griega incluye gyros y souvlaki en pita o en plato.",
  ],
  offers: [
    "Offers",
    "Offres",
    "Ofertas",
    "Call your kitchen to check current offers before ordering.",
    "Appelez votre cuisine pour connaître les offres en cours avant de commander.",
    "Llama al local para consultar las ofertas antes de pedir.",
  ],
  rewards: [
    "Rewards",
    "Récompenses",
    "Recompensas",
    "Ask the kitchen about rewards before placing your order.",
    "Renseignez-vous auprès de la cuisine sur les récompenses avant de commander.",
    "Consulta al local sobre las recompensas antes de pedir.",
  ],
  "gift-cards": [
    "Gift cards",
    "Cartes-cadeaux",
    "Tarjetas de regalo",
    "Call before visiting to check whether your kitchen sells or accepts gift cards.",
    "Avant de vous déplacer, appelez pour vérifier si la cuisine vend ou accepte les cartes-cadeaux.",
    "Antes de ir, llama para confirmar si el local vende o acepta tarjetas de regalo.",
  ],
  franchise: [
    "Franchise inquiries",
    "Demandes de franchise",
    "Consultas sobre franquicias",
    "Call Mythos & Go to ask who handles franchise inquiries.",
    "Appelez Mythos & Go pour savoir à qui adresser votre demande de franchise.",
    "Llama a Mythos & Go para saber a quién dirigir tu consulta sobre franquicias.",
  ],
  careers: [
    "Careers",
    "Emplois",
    "Empleo",
    "Call the kitchen where you want to work to ask about openings and how to apply.",
    "Appelez la cuisine qui vous intéresse pour connaître les postes ouverts et savoir comment postuler.",
    "Llama al local donde quieres trabajar para consultar las vacantes y cómo postularte.",
  ],
} as const;

export function MythosInfoPage({ topic }: { topic: keyof typeof topics }) {
  const { t, lang } = usePPP();
  const brand = useBrand();
  const [en, fr, es, detailEn, detailFr, detailEs] = topics[topic];
  const listing = brand.kitchens
    .find((entry) => entry.kitchen === "st-leonard")
    ?.orderLinks.find((link) => link.platform === "ubereats" && !link.live && link.menuOnly);

  return (
    <MythosHelpLayout heading={t(en, fr, es)}>
      <p className="mt-5">{t(detailEn, detailFr, detailEs)}</p>
      <nav className="mt-5 flex flex-wrap gap-4 underline">
        <Link to="/menu">{t("Menu", "Menu", "Menú")}</Link>
        <Link to="/locations">{t("Kitchens", "Cuisines", "Locales")}</Link>
        {topic === "around-the-web" && listing && (
          <a href={orderLinkUrl(listing, lang)}>
            {t("Menu on Uber Eats", "Menu sur Uber Eats", "Menú en Uber Eats")}
          </a>
        )}
      </nav>
    </MythosHelpLayout>
  );
}
