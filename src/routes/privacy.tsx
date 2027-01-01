import { createFileRoute, redirect } from "@tanstack/react-router";

/** Short address people type; the policy itself is the static page linked in the footer. */
export const Route = createFileRoute("/privacy")({
  beforeLoad: () => {
    throw redirect({ href: "/privacy.html", statusCode: 301 });
  },
});
