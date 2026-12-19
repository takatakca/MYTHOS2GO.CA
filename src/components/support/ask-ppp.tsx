import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Search, Sparkles } from "lucide-react";
import { usePPP } from "@/context/ppp-store";
import { faqEntries, faqCategories, type FaqEntry } from "@/data/support";
import type { Lang } from "@/i18n/types";

/** Deterministic local keyword match — no AI call, answers only from src/data/support.ts. */
function rank(query: string, lang: Lang): FaqEntry[] {
  const q = query.trim().toLowerCase();
  if (!q.length) return [];
  const words = q.split(/\s+/).filter(Boolean);
  const scored = faqEntries
    .map((entry) => {
      const hay = (
        lang === "es"
          ? `${entry.questionEs} ${entry.answerEs}`
          : lang === "fr"
            ? `${entry.questionFr} ${entry.answerFr}`
            : `${entry.questionEn} ${entry.answerEn}`
      ).toLowerCase();
      const tagHay = entry.tags.join(" ").toLowerCase();
      let score = 0;
      if (hay.includes(q)) score += 5;
      for (const w of words) {
        if (hay.includes(w)) score += 2;
        if (tagHay.includes(w)) score += 3;
      }
      return { entry, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, 4).map((r) => r.entry);
}

/**
 * Ask Mythos & Go — grounded local search over src/data/support.ts only.
 * Never calls an AI model and never invents order status. Every result
 * shows its source article and offers "still need help" into the support
 * decision tree (SupportRouter) for anything the knowledge base can't answer.
 */
export function AskPPP({ onEscalate }: { onEscalate?: () => void }) {
  const { t, lang } = usePPP();
  const [query, setQuery] = useState("");
  const results = useMemo(() => rank(query, lang), [query, lang]);
  const isOrderStatusQuery =
    /order|status|where.?s|où|statut|pedido|estado|commande/i.test(query) && results.length === 0;

  return (
    <div className="border border-border bg-card p-4 sm:p-6">
      <p className="flex items-center gap-1.5 font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
        <Sparkles className="h-3.5 w-3.5" />
        {t("Ask Mythos & Go", "Demandez à Mythos & Go", "Pregunte a Mythos & Go")}
      </p>
      <h3 className="mt-1 font-display text-2xl uppercase leading-none">
        {t("Help me find it", "Aidez-moi à trouver", "Buscar una respuesta")}
      </h3>
      <p className="mt-2 text-xs text-muted-foreground">
        {t(
          "Search our FAQ. To check a specific order, use Track order.",
          "Consultez notre FAQ. Pour vérifier une commande, utilisez le suivi.",
          "Busque en las preguntas frecuentes. Para consultar un pedido, use el seguimiento.",
        )}
      </p>

      <Link to="/track" className="mt-2 inline-block text-sm underline focus-ppp">
        {t("Track order", "Suivi de commande", "Seguir pedido")}
      </Link>
      <label className="mt-4 flex items-center gap-2 border border-border bg-background px-3 py-2.5 focus-within:border-primary">
        <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(
            "Try: Where is my DoorDash order?",
            "Essayez : Où est ma commande DoorDash?",
            "¿Dónde está mi pedido de DoorDash?",
          )}
          className="w-full bg-transparent text-sm outline-none"
          aria-label={t(
            "Ask Mythos & Go a question",
            "Posez une question à Mythos & Go",
            "Haga una pregunta a Mythos & Go",
          )}
        />
      </label>

      {query.trim().length > 0 && (
        <div className="mt-3 space-y-2">
          {isOrderStatusQuery && (
            <p className="border border-border bg-background p-3 text-xs text-muted-foreground">
              {t(
                "Use Track order to check an existing order.",
                "Consultez le suivi pour vérifier une commande.",
                "Consulte el seguimiento de su pedido.",
              )}
            </p>
          )}
          {results.length > 0
            ? results.map((r) => {
                const category = faqCategories.find((c) => c.id === r.category);
                return (
                  <div key={r.id} className="border border-border bg-background p-3">
                    {category && (
                      <p className="text-[0.6rem] font-bold uppercase tracking-[0.25em] text-accent">
                        {t(category.labelEn, category.labelFr, category.labelEs)}
                      </p>
                    )}
                    <p className="mt-1 font-display text-sm uppercase leading-tight">
                      {t(r.questionEn, r.questionFr, r.questionEs)}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t(r.answerEn, r.answerFr, r.answerEs)}
                    </p>
                    {r.ctaHref && r.ctaEn && r.ctaFr && r.ctaEs && (
                      <Link
                        to={r.ctaHref}
                        className="mt-2 inline-flex items-center gap-1 text-xs uppercase tracking-widest text-accent underline focus-ppp"
                      >
                        {t(r.ctaEn, r.ctaFr, r.ctaEs)}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                    <p className="mt-2 text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                      {t(
                        "Source: Mythos & Go help article",
                        "Source : article d'aide Mythos & Go",
                        "Ayuda de Mythos & Go",
                      )}
                    </p>
                  </div>
                );
              })
            : !isOrderStatusQuery && (
                <p className="border border-border bg-background p-3 text-sm text-muted-foreground">
                  {t(
                    "No match yet in Mythos & Go's help content. Use the support router below to reach the right help.",
                    "Aucune correspondance dans le contenu d'aide de Mythos & Go. Utilisez l'aiguillage support ci-dessous pour obtenir la bonne aide.",
                    "No encontramos una respuesta. Elija cómo hizo su pedido para obtener ayuda.",
                  )}
                </p>
              )}
          {onEscalate && (
            <button
              type="button"
              onClick={onEscalate}
              className="press-tap mt-1 w-full border border-border py-2.5 font-display text-sm uppercase leading-none text-foreground transition-colors hover:border-primary focus-ppp"
            >
              {t(
                "Still need help? Use the support router",
                "Besoin d'aide? Utilisez l'aiguillage support",
                "¿Necesita más ayuda? Elija cómo hizo el pedido",
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
