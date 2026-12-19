import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";
import { menuRepository } from "@/lib/menu-repository";
import { localizedName } from "@/lib/search";
import { MenuItemImage } from "@/components/menu/menu-item-image";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";

import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { SignedOutHero } from "./signed-out-hero";

/**
 * Split auth experience: food/lifestyle panel on desktop, compact focused
 * form on mobile (no half-screen image eating the keyboard space).
 */
export function AuthShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  children: ReactNode;
}) {
  const { lang, locationId, t } = usePPP();
  const kitchen = useSelectedRestaurantLocation();
  const showcase = locationId ? menuRepository.getPopularItems(locationId, 3) : [];

  return (
    <div className="min-h-dvh bg-background pb-20 lg:pb-0">
      <PPPHeader />
      <main className="mx-auto grid max-w-[110rem] gap-0 px-0 pt-14 lg:grid-cols-[1fr_1fr] lg:pt-24">
        {/* Desktop brand panel */}
        <aside className="relative hidden overflow-hidden bg-card p-10 lg:block">
          <p className="font-display text-[0.65rem] uppercase tracking-[0.35em] text-muted-foreground">
            {kitchen.displayName}
          </p>
          <h2 className="mt-2 font-display text-6xl uppercase leading-[0.85] text-foreground">
            {t("Your Mythos & Go", "Votre Mythos & Go", "Tu Mythos & Go")}
          </h2>
          <div className="mt-8 flex gap-3">
            {showcase.map((item, i) => (
              <div
                key={item.id}
                className="zoom-reveal overflow-hidden rounded-full border-4 border-border"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <MenuItemImage
                  src={item.image}
                  alt={localizedName(item, lang)}
                  size="hero"
                  className="h-28 w-28"
                />
              </div>
            ))}
          </div>
        </aside>

        <section className="px-3 py-6 sm:px-6 lg:px-12 lg:py-14">
          <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
            {eyebrow}
          </p>
          <h1 className="mt-1 font-display text-4xl uppercase leading-[0.88] sm:text-5xl">
            {title}
          </h1>
          {intro && <p className="mt-2 max-w-md text-sm text-muted-foreground">{intro}</p>}
          <div className="mt-5 max-w-md">{children}</div>
          <p className="mt-6 text-[0.65rem] uppercase tracking-widest text-muted-foreground">
            <Link to="/" className="focus-ppp underline">
              {t("Back to Mythos & Go", "Retour à Mythos & Go", "Volver a Mythos & Go")}
            </Link>
          </p>
        </section>
      </main>
      <PPPFooter />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}

// Direct links to every disabled account action share the same guest navigation.
export function GuestAccountPage() {
  return (
    <div className="min-h-dvh bg-background pb-20 lg:pb-0">
      <PPPHeader />
      <main className="mx-auto max-w-[70rem] px-3 pt-24 sm:px-6 lg:pt-28">
        <SignedOutHero accountsAvailable={false} />
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
