/**
 * MontrealHub phone app: the menu, the restaurants and the checkout rules, as JSON (public data only).
 * See src/lib/mobile/mobile-api.server.ts and mobile/README.md.
 */
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/mobile/v1/catalog")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { mobileCatalog, requestOrigin } = await import("@/lib/mobile/mobile-api.server");
        const body = mobileCatalog(
          requestOrigin(request),
          { onlineOrdering: false, interac: false },
          "mythos",
        );
        return new Response(JSON.stringify(body), {
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=120",
            "X-Robots-Tag": "noindex, nofollow",
          },
        });
      },
    },
  },
});
