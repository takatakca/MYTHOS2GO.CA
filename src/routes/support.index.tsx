import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LifeBuoy, MapPin, MessageCircleQuestion, Phone } from "lucide-react";
import { AskPPP } from "@/components/support/ask-ppp";
import { SupportRouter } from "@/components/support/support-router";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";

import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/support/")({
  head: () => ({
    meta: [
      { title: "Support | Mythos & Go" },
      {
        name: "description",
        content:
          "Get help with a Mythos & Go order — routed to the right place whether you ordered directly, by phone, or through Uber Eats, DoorDash or SkipTheDishes.",
      },
      { property: "og:title", content: "Mythos & Go Support" },
      {
        property: "og:description",
        content:
          "Order help, routed intelligently — Mythos & Go Direct, phone or marketplace orders.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/support") }],
  }),
  component: SupportIndexPage,
});

function SupportIndexPage() {
  const { t } = usePPP();
  const routerRef = useRef<HTMLDivElement | null>(null);
  const openLocation = useSelectedRestaurantLocation();
  function showRouter() {
    routerRef.current?.focus({ preventScroll: true });
    routerRef.current?.scrollIntoView({ block: "start" });
  }

  return (
    <main className="pt-14 lg:pt-24">
      {/* Editorial hero — restaurant brand energy, not documentation software */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-card/60 to-background">
        <div className="mx-auto max-w-[80rem] px-3 py-10 sm:px-6 sm:py-16">
          <p className="flex items-center gap-1.5 font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
            <LifeBuoy className="h-3.5 w-3.5" />
            {t("Mythos & Go support", "Support Mythos & Go", "Ayuda de Mythos & Go")}
          </p>
          <h1 className="mt-2 max-w-2xl font-display text-4xl uppercase leading-[0.9] sm:text-7xl">
            {t("How can we", "Comment pouvons-nous", "¿Cómo podemos")}
            <br />
            <span className="text-flame">{t("help?", "vous aider?", "ayudarle?")}</span>
          </h1>
          <p className="mt-3 max-w-lg text-sm text-muted-foreground">
            {t(
              "Choose where you ordered and what happened to find the right contact.",
              "Indiquez où vous avez commandé et ce qui s’est passé pour savoir qui joindre.",
              "Indique dónde hizo su pedido y qué ocurrió para saber con quién ponerse en contacto.",
            )}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={showRouter}
              className="press-tap inline-flex items-center gap-2 bg-primary px-5 py-3 font-display text-sm uppercase tracking-widest text-primary-foreground focus-ppp"
            >
              {t("Start support", "Commencer", "Buscar ayuda")}
            </button>
            <Link
              to="/faq"
              className="press-tap inline-flex items-center gap-2 border border-border px-5 py-3 font-display text-sm uppercase tracking-widest hover:border-primary focus-ppp"
            >
              <MessageCircleQuestion className="h-4 w-4" />
              {t("Browse FAQ", "Voir la FAQ", "Consultar preguntas frecuentes")}
            </Link>
            {openLocation?.phone && (
              <a
                href={`tel:${openLocation.phone.e164}`}
                className="press-tap inline-flex items-center gap-2 border border-border px-5 py-3 font-display text-sm uppercase tracking-widest hover:border-primary focus-ppp"
              >
                <Phone className="h-4 w-4" />
                {t("Call Mythos & Go", "Appeler Mythos & Go", "Llamar a Mythos & Go")}
              </a>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[80rem] gap-4 px-3 py-6 sm:px-6 sm:py-10 lg:grid-cols-2 lg:gap-6">
        <AskPPP onEscalate={showRouter} />
        <div ref={routerRef} tabIndex={-1} className="scroll-mt-28 focus-ppp">
          <SupportRouter />
        </div>
      </div>

      <section className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-[80rem] px-3 py-6 sm:px-6 sm:py-10">
          <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
            {t("Good to know", "Bon à savoir", "Información útil")}
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="border border-border bg-background p-4">
              <p className="font-display text-sm uppercase leading-tight">
                {t("Mythos & Go handles", "Mythos & Go s'occupe de", "Mythos & Go se ocupa de")}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {t(
                  "Direct and phone orders, questions about dishes, hours and locations.",
                  "Commandes directes et téléphoniques, questions sur les plats, les heures et les adresses.",
                  "Pedidos directos y telefónicos, consultas sobre platos, horarios y direcciones.",
                )}
              </p>
            </div>
            <div className="border border-border bg-background p-4">
              <p className="font-display text-sm uppercase leading-tight">
                {t(
                  "The marketplace handles",
                  "La plateforme s'occupe de",
                  "La plataforma se ocupa de",
                )}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {t(
                  "Order tracking, courier issues, cancellations and refunds for anything ordered on Uber Eats, DoorDash or SkipTheDishes.",
                  "Le suivi de commande, les problèmes de livreur, les annulations et les remboursements pour tout ce qui est commandé sur Uber Eats, DoorDash ou SkipTheDishes.",
                  "Seguimiento, problemas con el repartidor, cancelaciones y reembolsos de los pedidos hechos en Uber Eats, DoorDash o SkipTheDishes.",
                )}
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-accent underline focus-ppp"
          >
            <MapPin className="h-3.5 w-3.5" />
            {t(
              "Find a location's phone number",
              "Trouver le numéro d'un emplacement",
              "Buscar el teléfono de un local",
            )}
          </Link>
        </div>
      </section>
    </main>
  );
}
