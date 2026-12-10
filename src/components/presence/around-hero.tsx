import { photo_storefront as gyrosPlate } from "@/config/brand-photos";
import { usePointerDepth } from "@/components/motion/reveal";
import { usePPP } from "@/context/ppp-store";
import { presenceCounts } from "@/config/presence-directory";

/**
 * Editorial hero for /around-the-web. Counts are derived from the presence
 * registry so they can never drift from what the page actually renders.
 */
export function AroundHero() {
  const { t } = usePPP();
  const counts = presenceCounts();
  const { containerRef, layer } = usePointerDepth(8);

  const stats = [
    { value: counts.total, label: t("Listings", "Fiches", "Fichas") },
    {
      value: counts.ordering,
      label: t("Storefronts", "Boutiques", "Tiendas"),
    },
    { value: counts.social, label: t("Social channels", "Réseaux sociaux", "Redes sociales") },
    { value: counts.reviews, label: t("Reviews & listings", "Avis et fiches", "Reseñas y fichas") },
  ];

  return (
    <section className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
      <div className="min-w-0">
        <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
          {t(
            "Mythos & Go around the web",
            "Mythos & Go partout sur le web",
            "Mythos & Go en internet",
          )}
        </p>
        <h1 className="mt-2 font-display text-5xl uppercase leading-[0.85] sm:text-7xl">
          {t(
            "Find Mythos & Go online",
            "Retrouvez Mythos & Go en ligne",
            "Encuentra Mythos & Go en línea",
          )}
        </h1>
        <p className="mt-4 max-w-lg text-sm text-muted-foreground">
          {t(
            "Find directions and public listings for the Mythos & Go kitchens in Montréal.",
            "Retrouvez les itinéraires et les fiches publiques des cuisines Mythos & Go à Montréal.",
            "Encuentra indicaciones y fichas públicas de las cocinas de Mythos & Go en Montreal.",
          )}
        </p>

        <dl className="mt-6 grid grid-cols-2 gap-y-4 border-t border-border pt-5 sm:grid-cols-4">
          {stats
            .filter((stat) => stat.value > 0)
            .map((s) => (
              <div
                key={s.label}
                className="border-l border-border pl-3 first:border-l-0 first:pl-0 sm:pl-4"
              >
                <dt className="mt-1 text-[0.55rem] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                  {s.label}
                </dt>
                <dd className="font-display text-4xl leading-none">{s.value}</dd>
              </div>
            ))}
        </dl>
      </div>

      <div ref={containerRef} className="relative min-w-0">
        <div className="relative overflow-hidden border border-border" style={layer(0.4)}>
          <img
            src={gyrosPlate}
            alt={t(
              "A gyros plate from Mythos & Go",
              "Une assiette gyros de Mythos & Go",
              "Un plato de gyros de Mythos & Go",
            )}
            loading="eager"
            decoding="async"
            className="aspect-[4/3] w-full object-cover sm:aspect-[16/10]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
        </div>
      </div>
    </section>
  );
}
