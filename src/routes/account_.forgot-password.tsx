import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MailCheck } from "lucide-react";
import { AuthShell, GuestAccountPage } from "@/components/account/auth-shell";
import { Field } from "@/components/account/field";
import { usePPP } from "@/context/ppp-store";
import { authRepository, backendEnabled } from "@/lib/customer/repositories";
import { emailError, maskEmail } from "@/lib/customer/validation";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/account_/forgot-password")({
  head: () => ({
    meta: [
      { title: backendEnabled ? "Reset password | Mythos & Go" : "My account | Mythos & Go" },
      {
        name: "description",
        content:
          "Check Mythos & Go account availability or find your restaurant's hours, menu and phone number.",
      },
      {
        property: "og:title",
        content: backendEnabled ? "Reset password | Mythos & Go" : "My account | Mythos & Go",
      },
      {
        property: "og:description",
        content: "Check account availability and contact your Mythos & Go restaurant.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/account/forgot-password") }],
  }),
  component: backendEnabled ? ForgotPasswordPage : GuestAccountPage,
});

function ForgotPasswordPage() {
  const { t } = usePPP();
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (emailError(email)) return;
    setPending(true);
    setNotice(null);
    const result = await authRepository.requestPasswordReset(email.trim());
    setPending(false);
    if (result.ok) setSentTo(email.trim());
    else setNotice(result.message);
  }

  return (
    <AuthShell
      eyebrow={t("Account help", "Aide au compte", "Ayuda con la cuenta")}
      title={t("Reset your password", "Réinitialiser le mot de passe", "Restablece tu contraseña")}
      intro={t(
        "Enter the email on your Mythos & Go account and we'll send a secure reset link.",
        "Entrez le courriel de votre compte Mythos & Go et nous enverrons un lien sécurisé.",
        "Escribe el correo electrónico de tu cuenta de Mythos & Go para recibir un enlace seguro.",
      )}
    >
      {sentTo ? (
        <div className="rise-in border border-border bg-card p-5">
          <MailCheck className="h-6 w-6 text-accent" />
          <p className="mt-3 text-sm text-muted-foreground">
            {t(
              "If that account exists, a reset link was sent to:",
              "Si ce compte existe, un lien a été envoyé à",
              "Si la cuenta existe, enviamos un enlace a",
            )}
          </p>
          <p className="mt-1 font-display text-2xl uppercase">{maskEmail(sentTo)}</p>
        </div>
      ) : (
        <form onSubmit={submit} className="grid gap-3" noValidate>
          <Field
            label={t("Email", "Courriel", "Correo electrónico")}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            {...(touched && emailError(email)
              ? {
                  error: t(
                    "Enter a valid email address.",
                    "Entrez une adresse courriel valide.",
                    "Escribe un correo electrónico válido.",
                  ),
                }
              : {})}
          />
          {notice && (
            <p className="rise-in border border-border bg-card p-3 text-[0.75rem] text-muted-foreground">
              {notice}
            </p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="press-tap bg-primary py-3.5 font-display text-xl uppercase leading-none text-primary-foreground disabled:opacity-60 focus-ppp"
          >
            {t("Send reset link", "Envoyer le lien", "Enviar enlace")}
          </button>
          <p className="text-center text-[0.65rem] uppercase tracking-widest text-muted-foreground">
            <Link to="/account/sign-in" className="text-accent underline focus-ppp">
              {t("Back to sign in", "Retour à la connexion", "Volver a iniciar sesión")}
            </Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
}
