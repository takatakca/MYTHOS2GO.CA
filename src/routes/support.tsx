import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { useBrand } from "@/context/brand";

export const Route = createFileRoute("/support")({
  component: SupportLayout,
});

function SupportLayout() {
  const brand = useBrand();
  const pathname = useLocation({ select: (location) => location.pathname });
  const supportPath = pathname.replace(/\/$/, "");
  if (brand.id === "mythos" && (supportPath === "/support" || supportPath === "/support/order")) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <Outlet />
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
