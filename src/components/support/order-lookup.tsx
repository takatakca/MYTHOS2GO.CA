import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { usePPP } from "@/context/ppp-store";
import { OrderTimeline } from "@/components/order/order-timeline";
import { listMyOrders, type OrderView } from "@/lib/orders/orders.functions";

export function OrderLookup() {
  const { t, lang } = usePPP();
  const [status, setStatus] = useState<
    "idle" | "busy" | "invalid" | "missing" | "unavailable" | "ambiguous" | OrderView
  >("idle");
  const busy = status === "busy";
  async function lookup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const fields = new FormData(e.currentTarget);
    const phone = String(fields.get("phone") ?? "").trim();
    const digits = phone.replace(/\D/g, "");
    const code = String(fields.get("code") ?? "")
      .trim()
      .replace(/^#/, "")
      .toLowerCase();
    if (
      !/^\+?[\d(). -]+$/.test(phone) ||
      !/^1?\d{10}$/.test(digits) ||
      !/^mg-[a-z0-9]{5}$|^ord_[a-z0-9_-]+$/.test(code)
    ) {
      setStatus("invalid");
      return;
    }
    setStatus("busy");
    try {
      // The server limits the result to authorized receipts. Never accept a partial ID.
      const result = await listMyOrders({ data: { customerId: null, phone: digits } });
      const matches = result.orders.filter(
        (o) => o.orderNumber?.toLowerCase() === code || o.id.toLowerCase() === code,
      );
      setStatus(matches.length > 1 ? "ambiguous" : (matches[0] ?? "missing"));
    } catch {
      setStatus("unavailable");
    }
  }
  return (
    <>
      <p className="mt-2 max-w-xl text-sm text-muted-foreground">
        {t(
          "For a website order, use the same browser and enter the phone number and full order code from your receipt.",
          "Pour une commande sur ce site, utilisez le même navigateur et entrez le téléphone et le code complet qui figurent sur le reçu.",
          "Si hizo el pedido en este sitio, use el mismo navegador e indique el teléfono y el código completo que figuran en el recibo.",
        )}
      </p>
      <form
        method="post"
        onSubmit={lookup}
        onChange={() => setStatus("idle")}
        className="mt-4 grid max-w-lg gap-3"
      >
        <label className="text-sm">
          {t("Phone number", "Numéro de téléphone", "Número de teléfono")}
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            disabled={busy}
            maxLength={40}
            required
            className="mt-1 w-full border border-border bg-card px-3 py-3 text-base focus-ppp"
          />
        </label>
        <label className="text-sm">
          {t("Order code", "Code de commande", "Código del pedido")}
          <input
            name="code"
            autoComplete="off"
            disabled={busy}
            maxLength={128}
            required
            className="mt-1 w-full border border-border bg-card px-3 py-3 text-base focus-ppp"
          />
        </label>
        <button
          type="submit"
          disabled={busy}
          className="press-tap bg-primary px-5 py-3 font-display text-sm uppercase leading-none text-primary-foreground focus-ppp"
        >
          {busy
            ? t("Searching…", "Recherche…", "Buscando…")
            : t("Check status", "Vérifier l’état", "Consultar estado")}
        </button>
      </form>
      <div role="status" className="mt-3 text-sm text-muted-foreground">
        {status === "invalid" &&
          t(
            "Check your 10-digit phone number and full order code.",
            "Vérifiez le numéro de téléphone à 10 chiffres et le code complet de la commande.",
            "Revise el teléfono de 10 dígitos y el código completo del pedido.",
          )}
        {status === "missing" &&
          t(
            "No matching receipt in this browser. Check your details or call the restaurant.",
            "Aucun reçu correspondant dans ce navigateur. Vérifiez vos renseignements ou appelez le restaurant.",
            "No hay ningún recibo que coincida en este navegador. Revise los datos o llame al restaurante.",
          )}
        {status === "unavailable" &&
          t(
            "Search is unavailable. Try again or call the restaurant.",
            "La recherche est indisponible. Réessayez ou appelez le restaurant.",
            "La búsqueda no está disponible. Inténtelo de nuevo o llame al restaurante.",
          )}
        {status === "ambiguous" &&
          t(
            "More than one receipt matches. Call the restaurant.",
            "Plusieurs reçus correspondent. Appelez le restaurant.",
            "Hay varios recibos que coinciden. Llame al restaurante.",
          )}
        {typeof status === "object" && (
          <>
            <p className="break-all">
              {t("Order", "Commande", "Pedido")} #{status.orderNumber ?? status.id} ·{" "}
              {new Date(status.createdAt).toLocaleString(
                lang === "fr" ? "fr-CA" : lang === "es" ? "es" : "en-CA",
              )}
            </p>
            <div className="my-3 overflow-x-auto">
              <OrderTimeline status={status.status} />
            </div>
            <Link
              className="underline text-accent focus-ppp"
              to="/orders/$orderId"
              params={{ orderId: status.id }}
            >
              {t("View receipt", "Voir le reçu", "Ver recibo")}
            </Link>
          </>
        )}
      </div>
    </>
  );
}
