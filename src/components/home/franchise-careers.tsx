import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { photo_crew as crew } from "@/config/brand-photos";
import { photo_storefront as storefront } from "@/config/brand-photos";
import { usePPP } from "@/context/ppp-store";
import { Reveal } from "@/components/motion/reveal";

/**
 * Two strong homepage bands: franchise positioning and careers, each linking
 * out to its dedicated page rather than trying to hold the full pitch here.
 */
export function FranchiseCareers() {
  const { t } = usePPP();

  return (
    <>
      <section id="franchise" className="relative isolate overflow-hidden border-y border-border">
        <img
          src={storefront}
          alt=""
          loading="lazy"
          className="ken-burns absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
        <Reveal className="relative mx-auto flex max-w-[110rem] flex-col items-start gap-4 px-3 py-12 sm:px-6 lg:py-16">
          <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
            {t("Franchise", "Franchise", "Franquicia")}
          </p>
          <h2 className="font-display text-4xl uppercase leading-[0.86] sm:text-6xl lg:text-7xl">
            {t("Bring Mythos & Go to", "Amenez Mythos & Go dans", "Trae Mythos & Go a")}
            <br />
            <span className="text-flame">{t("your city", "votre ville", "tu ciudad")}</span>
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">
            {t(
              "Call our team to discuss a franchise project in your area.",
              "Appelez notre équipe pour discuter d’un projet de franchise dans votre quartier.",
              "Llama a nuestro equipo para hablar de una franquicia en tu zona.",
            )}
          </p>
          <Link
            to="/franchise"
            className="cta-motion press-tap mt-1 inline-flex items-center gap-2 bg-primary px-6 py-3.5 font-display text-lg uppercase leading-none text-primary-foreground focus-ppp"
          >
            {t("Explore franchising", "Explorer la franchise", "Información sobre franquicias")}
            <ArrowUpRight className="cta-arrow h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[110rem] px-3 py-10 sm:px-6 lg:py-14">
        <Reveal clip className="relative overflow-hidden border border-border">
          <img
            src={crew}
            alt=""
            loading="lazy"
            className="ken-burns h-64 w-full object-cover sm:h-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 lg:p-8">
            <div>
              <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
                {t("Careers", "Carrières", "Empleo")}
              </p>
              <h2 className="mt-1 font-display text-4xl uppercase leading-none sm:text-6xl">
                {t(
                  "Work with Mythos & Go",
                  "Travaillez chez Mythos & Go",
                  "Trabaja con Mythos & Go",
                )}
              </h2>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                {t(
                  "Ask our Montréal kitchens about work at the counter, in the kitchen or on delivery.",
                  "Renseignez-vous sur le travail en cuisine, au comptoir ou à la livraison à Montréal.",
                  "Pregunta por el trabajo en cocina, mostrador o reparto en Montreal.",
                )}
              </p>
            </div>
            <Link
              to="/careers"
              className="cta-motion press-tap inline-flex items-center gap-2 bg-primary px-5 py-3 font-display text-lg uppercase leading-none text-primary-foreground focus-ppp"
            >
              {t("Ask about jobs", "Se renseigner sur les emplois", "Consultar vacantes")}
              <ArrowUpRight className="cta-arrow h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
