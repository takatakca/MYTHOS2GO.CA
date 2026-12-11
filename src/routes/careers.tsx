import { createFileRoute } from "@tanstack/react-router";
import { ChefHat, Truck, Users, Wrench } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { Reveal } from "@/components/motion/reveal";
import { usePPP } from "@/context/ppp-store";
import { pppBusiness } from "@/config/business";
import { photo_crew as crew } from "@/config/brand-photos";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers at Mythos & Go | Work With Mythos & Go" },
      {
        name: "description",
        content:
          "Kitchen, counter and delivery roles at Mythos & Go. See what it's like to work with Mythos & Go and how to apply.",
      },
      { property: "og:title", content: "Careers at Mythos & Go" },
      {
        property: "og:description",
        content: "Work with Mythos & Go — kitchen, counter and delivery roles.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: canonicalUrl("/careers") },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/careers") }],
  }),
  component: CareersPage,
});

const roles = [
  {
    icon: ChefHat,
    en: { t: "Kitchen", d: "Line cooks and prep, grill, gyros, pita and fry stations." },
    fr: { t: "Cuisine", d: "Cuisiniers et préparation, gril, gyros, pita et friture." },
  },
  {
    icon: Users,
    en: {
      t: "Counter / Guest Experience",
      d: "Front counter, phone orders and in-store guest experience.",
    },
    fr: {
      t: "Comptoir / Expérience client",
      d: "Comptoir, commandes téléphoniques et accueil en salle.",
    },
  },
  {
    icon: Truck,
    en: {
      t: "Delivery / Operations",
      d: "Where applicable — delivery and day-to-day store operations.",
    },
    fr: {
      t: "Livraison / Opérations",
      d: "Selon l'emplacement — livraison et opérations quotidiennes.",
    },
  },
  {
    icon: Wrench,
    en: { t: "Management", d: "Shift leads and store management across Mythos & Go locations." },
    fr: {
      t: "Gestion",
      d: "Chefs de quart et gestion de commerce dans les emplacements Mythos & Go.",
    },
  },
];

function CareersPage() {
  const { t, lang } = usePPP();
  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="relative isolate overflow-hidden border-b border-border">
          <img
            src={crew}
            alt=""
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/60" />
          <Reveal className="relative mx-auto max-w-[70rem] px-3 py-14 sm:px-6 sm:py-20">
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Careers", "Carrières")}
            </p>
            <h1 className="mt-2 font-display text-5xl uppercase leading-[0.85] sm:text-8xl">
              {t("Work with Mythos & Go", "Travaillez chez Mythos & Go")}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
              {t(
                "Kitchen, counter and delivery roles across our Montréal locations.",
                "Postes en cuisine, au comptoir et en livraison dans nos emplacements montréalais.",
              )}
            </p>
          </Reveal>
        </section>

        <section className="mx-auto max-w-[80rem] px-3 py-12 sm:px-6 lg:py-16">
          <Reveal>
            <h2 className="font-display text-3xl uppercase leading-none sm:text-4xl">
              {t("Roles", "Postes")}
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {roles.map((r, i) => {
              const c = lang === "fr" ? r.fr : r.en;
              const Icon = r.icon;
              return (
                <Reveal
                  key={c.t}
                  delay={i * 70}
                  className="flex gap-3 border border-border bg-card p-5"
                >
                  <Icon className="h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-display text-xl uppercase leading-none">{c.t}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{c.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="border-y border-border bg-card/40">
          <div className="mx-auto max-w-[70rem] px-3 py-12 sm:px-6 lg:py-16">
            <Reveal className="max-w-2xl">
              <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
                {t("Life at Mythos & Go", "La vie chez Mythos & Go")}
              </p>
              <h2 className="mt-2 font-display text-4xl uppercase leading-[0.88] sm:text-6xl">
                {t("Real kitchens, real teams", "De vraies cuisines, de vraies équipes")}
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                {t(
                  "Mythos & Go crews cook gyros, souvlaki, pitas and poutine to order, every shift, at both kitchens.",
                  "Les équipes Mythos & Go cuisinent gyros, souvlaki, pitas et poutine sur commande, à chaque quart, dans les deux cuisines.",
                )}
              </p>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-[40rem] px-3 py-12 sm:px-6 lg:py-16">
          <Reveal>
            <h2 className="font-display text-4xl uppercase leading-none sm:text-5xl">
              {t("How to apply", "Comment postuler", "Cómo postularse")}
            </h2>
            <p className="mt-4 max-w-xl text-sm text-muted-foreground">
              {t(
                "Call the restaurant to ask which roles are open and where to send your application.",
                "Appelez le restaurant pour connaître les postes ouverts et savoir où transmettre votre candidature.",
                "Llama al restaurante para consultar las vacantes y saber dónde enviar tu solicitud.",
              )}
            </p>
            <a
              href={pppBusiness.phone.href}
              className="press-tap mt-5 inline-block bg-primary px-5 py-3 font-display text-xl text-primary-foreground focus-ppp"
            >
              {pppBusiness.phone.display}
            </a>
          </Reveal>
        </section>
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
