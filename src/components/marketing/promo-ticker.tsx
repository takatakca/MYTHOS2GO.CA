import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { usePPP } from "@/context/ppp-store";
import { getDiscountedItems } from "@/lib/promotions";
import { localizedName } from "@/lib/search";

/**
 * Thin animated marquee of real, currently configured deals. Pausable and
 * fully static under prefers-reduced-motion (handled globally by .marquee-track).
 */
export function PromoTicker() {
  const { locationId, t } = usePPP();
  const [paused, setPaused] = useState(false);
  const deals = getDiscountedItems(locationId, 6);

  const messages =
    deals.length > 0
      ? deals.map((d) =>
          t(
            `${localizedName(d.item, "en")} — ${d.percent}% off`,
            `${localizedName(d.item, "fr")} — ${d.percent} % de rabais`,
          ),
        )
      : [t("Gyros and souvlaki", "Gyros et souvlaki", "Gyros y souvlaki")];

  messages.push(
    t("NDG and Saint-Léonard", "NDG et Saint-Léonard", "NDG y Saint-Léonard"),
    t("Daily from 11 AM to 11 PM", "Tous les jours de 11 h à 23 h", "Todos los días de 11 a 23 h"),
  );

  return (
    <div className="ticker relative flex items-center overflow-hidden border-b border-border bg-primary">
      <div className="no-scrollbar flex-1 overflow-hidden">
        <div
          className="marquee-track flex w-max gap-10 py-1.5"
          style={paused ? { animationPlayState: "paused" } : undefined}
        >
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex gap-10">
              {messages.map((msg, i) => (
                <span
                  key={`${dup}-${i}`}
                  className="whitespace-nowrap font-display text-[0.7rem] uppercase tracking-[0.3em] text-primary-foreground"
                >
                  {msg}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={() => setPaused((p) => !p)}
        aria-label={
          paused
            ? t("Play ticker", "Lancer le bandeau", "Reproducir la cinta")
            : t("Pause ticker", "Mettre en pause", "Pausar la cinta")
        }
        aria-pressed={paused}
        className="press-tap flex shrink-0 items-center justify-center border-l border-primary-foreground/20 bg-primary px-2.5 py-1.5 text-primary-foreground focus-ppp"
      >
        {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
      </button>
    </div>
  );
}
