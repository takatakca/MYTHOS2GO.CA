import { KitchenOptions } from "@/components/menu/kitchen-options";
import { Link } from "@tanstack/react-router";
import { useDialogKeyboard } from "@/lib/use-dialog-keyboard";
import { useEffect, useMemo, useRef, useState } from "react";
import { Mic, MicOff, Search, X, Loader2, ArrowRight } from "lucide-react";
import { MenuImage } from "@/components/menu/menu-item-image";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";
import { useVoiceSearch } from "@/hooks/use-voice-search";
import { categories } from "@/data/menu";
import { highlightParts, localizedDescription, localizedName, searchMenu } from "@/lib/search";
import { track } from "@/lib/analytics";

const CRAVINGS: Array<{ en: string; fr: string; es?: string }> = [
  { en: "gyros", fr: "gyros" },
  { en: "souvlaki", fr: "souvlaki" },
  { en: "poutine", fr: "poutine" },
  { en: "pita", fr: "pita" },
  { en: "Greek salad", fr: "salade grecque", es: "ensalada griega" },
];

function Highlighted({ label, terms }: { label: string; terms: string[] }) {
  return (
    <>
      {highlightParts(label, terms).map((part, i) =>
        part.match ? (
          <mark key={i} className="bg-transparent text-accent">
            {part.text}
          </mark>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </>
  );
}

export function SearchOverlay() {
  const {
    searchOpen,
    searchSeed,
    closeSearch,
    lang,
    locationId,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
    t,
  } = usePPP();
  const kitchen = useSelectedRestaurantLocation();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const voice = useVoiceSearch(lang, (text) => {
    setQuery(text);
    addRecentSearch(text);
    track("voice_search_completed", { text });
  });

  useEffect(() => {
    if (searchOpen) {
      setQuery(searchSeed);
      return;
    }
    voice.stop();
    voice.reset();
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchOpen, searchSeed]);

  const dialogRef = useRef<HTMLDivElement>(null);
  useDialogKeyboard(searchOpen, closeSearch, dialogRef, inputRef);

  const results = useMemo(() => searchMenu(query, { lang, locationId }), [query, lang, locationId]);
  const hasQuery = query.trim().length > 0;

  if (!searchOpen) return null;

  if (!locationId) {
    return (
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={kitchen.displayName}
        className="fixed inset-0 z-[90] overflow-y-auto bg-background px-4 py-8"
      >
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-5">
          <h2 className="font-display text-2xl">{kitchen.displayName}</h2>
          <button type="button" onClick={closeSearch} className="p-2 focus-ppp">
            {t("Close", "Fermer", "Cerrar")}
          </button>
        </div>
        <KitchenOptions />
      </div>
    );
  }

  const voiceLabel =
    voice.status === "listening"
      ? t("Listening…", "À l'écoute…", "Escuchando…")
      : voice.status === "denied"
        ? t(
            "Microphone blocked — type instead",
            "Micro bloqué — écrivez plutôt",
            "Micrófono bloqueado. Escribe tu búsqueda.",
          )
        : voice.status === "unsupported"
          ? t(
              "Voice isn't supported on this browser",
              "La voix n'est pas prise en charge ici",
              "Este navegador no admite la búsqueda por voz.",
            )
          : voice.status === "error"
            ? t(
                "Voice failed — try typing",
                "Échec de la voix — essayez d'écrire",
                "No se pudo reconocer tu voz. Escribe tu búsqueda.",
              )
            : t(
                "Tap the mic and say what you're craving",
                "Touchez le micro et dites votre envie",
                "Toca el micrófono y di qué te apetece.",
              );

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={t("Search the menu", "Rechercher au menu", "Buscar en el menú")}
      tabIndex={-1}
      className="dim-in fixed inset-0 z-[90] overflow-hidden flex flex-col bg-background/95 backdrop-blur-xl"
    >
      <span aria-hidden className="night-grain pointer-events-none absolute inset-0 opacity-60" />
      <span
        aria-hidden
        className="red-light pointer-events-none absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2"
      />
      <div className="sheet-up relative mx-auto flex w-full max-w-4xl flex-1 flex-col overflow-hidden px-4 pb-8 pt-6 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-2 border border-border bg-card px-2 py-3">
            <Search className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && hasQuery) {
                  addRecentSearch(query);
                  track("food_search_submitted", { query });
                }
              }}
              aria-label={t("Search the menu", "Rechercher au menu", "Buscar en el menú")}
              placeholder={t(
                "What are you craving?",
                "Quelle est votre envie ?",
                "¿Qué te apetece?",
              )}
              className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
            {hasQuery && (
              <button
                onClick={() => setQuery("")}
                aria-label={t("Clear search", "Effacer la recherche", "Borrar búsqueda")}
                className="rounded-md p-1 text-muted-foreground hover:text-foreground focus-ppp"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <button
              onClick={() => {
                if (voice.status === "listening") {
                  voice.stop();
                } else {
                  track("voice_search_started", {});
                  voice.start();
                }
              }}
              disabled={!voice.supported}
              aria-label={t("Search by voice", "Recherche vocale", "Buscar por voz")}
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center transition-colors focus-ppp ${
                voice.status === "listening"
                  ? "listening-ring bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground disabled:opacity-40"
              }`}
            >
              {voice.status === "processing" ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : voice.supported ? (
                <Mic className="h-5 w-5" />
              ) : (
                <MicOff className="h-5 w-5" />
              )}
            </button>
          </div>
          <button
            onClick={closeSearch}
            className="border border-border px-4 py-3 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground focus-ppp"
          >
            {t("Close", "Fermer", "Cerrar")}
          </button>
        </div>

        <div className="mt-3 flex items-center gap-3">
          {voice.status === "listening" && (
            <span aria-hidden className="flex h-5 items-end gap-[3px]">
              {[0, 1, 2, 3, 4].map((b) => (
                <span
                  key={b}
                  className="wave-bar block h-4 w-[3px] bg-primary"
                  style={{ animationDelay: `${b * 110}ms` }}
                />
              ))}
            </span>
          )}
          <p aria-live="polite" className="text-xs uppercase tracking-widest text-muted-foreground">
            {voice.status === "listening" && voice.transcript
              ? `“${voice.transcript}”`
              : voiceLabel}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {CRAVINGS.map((c) => {
            const label = t(c.en, c.fr, c.es ?? c.en);
            return (
              <button
                key={c.en}
                onClick={() => {
                  setQuery(label);
                  track("quick_craving_selected", { craving: c.en });
                }}
                className="border border border-border bg-card px-4 py-2 text-sm font-semibold capitalize transition-colors hover:border-primary focus-ppp"
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex-1 overflow-y-auto pr-1">
          {!hasQuery && recentSearches.length > 0 && (
            <section>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-sm uppercase tracking-widest text-accent">
                  {t("Recent", "Récents", "Búsquedas recientes")}
                </h2>
                <button
                  onClick={clearRecentSearches}
                  className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground focus-ppp"
                >
                  {t("Clear", "Effacer", "Borrar")}
                </button>
              </div>
              <ul className="mt-3 space-y-1">
                {recentSearches.map((r) => (
                  <li key={r}>
                    <button
                      onClick={() => setQuery(r)}
                      className="w-full rounded-lg px-3 py-2 text-left text-sm text-muted-foreground hover:bg-secondary hover:text-foreground focus-ppp"
                    >
                      {r}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {!hasQuery && (
            <section className="mt-8">
              <h2 className="font-display text-sm uppercase tracking-widest text-accent">
                {t("Browse the menu", "Parcourir le menu", "Explora el menú")}
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setQuery(localizedName(c, lang))}
                    className="press-tap flex items-center gap-3 border border-border bg-card p-2 text-left transition-colors hover:border-primary focus-ppp"
                  >
                    <MenuImage src={c.image} alt="" variant="thumbnail" />
                    <span>
                      <span className="block font-display text-lg uppercase">
                        {localizedName(c, lang)}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {localizedDescription(c, lang)}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {hasQuery && results.isEmpty && (
            <div className="border border-dashed border-border p-8 text-center">
              <p className="font-display text-2xl uppercase">
                {t("Nothing matched that", "Aucun résultat", "No hay resultados")}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {t(
                  "Try a food word like gyros, souvlaki or poutine.",
                  "Essayez un mot comme gyros, souvlaki ou poutine.",
                  "Prueba con gyros, souvlaki o poutine.",
                )}
              </p>
            </div>
          )}

          {hasQuery && !results.isEmpty && (
            <div className="space-y-8">
              {results.categories.length > 0 && (
                <section>
                  <h2 className="font-display text-sm uppercase tracking-widest text-accent">
                    {t("Categories", "Catégories", "Categorías")}
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {results.categories.map((c) => (
                      <Link
                        to="/order"
                        search={{ category: c.id }}
                        key={c.id}
                        onClick={() => {
                          closeSearch();
                          track("search_category_selected", { categoryId: c.id, query });
                        }}
                        className="border border border-primary/60 bg-card px-4 py-2 text-sm font-semibold focus-ppp"
                      >
                        <Highlighted label={localizedName(c, lang)} terms={results.terms} />
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {results.items.length > 0 && (
                <section>
                  <h2 className="font-display text-sm uppercase tracking-widest text-accent">
                    {t("Items", "Articles", "Productos")}
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {results.items.map((item, i) => (
                      <li
                        key={item.id}
                        className="rise-in"
                        style={{ animationDelay: `${Math.min(i, 8) * 35}ms` }}
                      >
                        <Link
                          to="/order"
                          search={{ item: item.id }}
                          onClick={() => {
                            addRecentSearch(query);
                            closeSearch();
                            track("search_product_selected", { itemId: item.id, query });
                          }}
                          className="press-tap card-lift group flex w-full items-center gap-3 border border-border bg-card p-2 text-left transition-colors hover:border-primary focus-ppp"
                        >
                          <MenuImage src={item.image} alt="" variant="search" />
                          <span className="min-w-0 flex-1">
                            <span className="block font-display text-lg uppercase leading-tight">
                              <Highlighted
                                label={localizedName(item, lang)}
                                terms={results.terms}
                              />
                            </span>
                            <span className="block truncate text-xs text-muted-foreground">
                              {localizedDescription(item, lang)}
                            </span>
                          </span>
                          {item.price !== null && (
                            <span className="shrink-0 font-display text-lg">
                              ${item.price.toFixed(2)}
                            </span>
                          )}
                          <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {results.related.length > 0 && (
                <section>
                  <h2 className="font-display text-sm uppercase tracking-widest text-accent">
                    {t("Goes well with", "Va bien avec", "Combina bien con")}
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {results.related.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => setQuery(localizedName(c, lang))}
                        className="border border border-border bg-secondary px-4 py-2 text-sm font-semibold focus-ppp"
                      >
                        {localizedName(c, lang)}
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
