import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthShell, GuestAccountPage } from "@/components/account/auth-shell";
import { GoogleButton } from "@/components/auth/google-button";
import { GOOGLE_SIGN_IN_ENABLED } from "@/config/auth-flags";
import { Field, PasswordField } from "@/components/account/field";
import { usePPP } from "@/context/ppp-store";
import { authRepository, backendEnabled } from "@/lib/customer/repositories";
import { emailError, safeReturnTo } from "@/lib/customer/validation";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/account_/sign-in")({
  validateSearch: (search: Record<string, unknown>): { returnTo?: string | undefined } => ({
    returnTo: typeof search["returnTo"] === "string" ? (search["returnTo"] as string) : undefined,
  }),
  head: () => ({
    meta: [
      { title: backendEnabled ? "Sign in | Mythos & Go" : "My account | Mythos & Go" },
      {
        name: "description",
        content:
          "Check Mythos & Go account availability or find your restaurant's hours, menu and phone number.",
      },
      {
        property: "og:title",
        content: backendEnabled ? "Sign in | Mythos & Go" : "My account | Mythos & Go",
      },
      {
        property: "og:description",
        content: "Check account availability and contact your Mythos & Go restaurant.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/account/sign-in") }],
  }),
  component: backendEnabled ? SignInPage : GuestAccountPage,
});

function SignInPage() {
  const { t } = usePPP();
  const search = Route.useSearch();
  const returnTo = safeReturnTo(search.returnTo);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState(false);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (emailError(email) || password.length === 0) return;
    setPending(true);
    setNotice(null);
    const result = await authRepository.signIn({ email: email.trim(), password });
    setPending(false);
    setPassword("");
    if (!result.ok) setNotice(result.message);
  }

  return (
    <AuthShell
      eyebrow={t("Welcome back", "Content de vous revoir", "Te damos la bienvenida")}
      title={
        <>
          {t("Sign in to", "Connectez-vous à", "Inicia sesión en")}
          <br />
          <span className="text-flame">Mythos & Go</span>
        </>
      }
      intro={t(
        `After signing in you'll return to ${returnTo}.`,
        `Après la connexion, vous reviendrez à ${returnTo}.`,
        `Después de iniciar sesión volverás a ${returnTo}.`,
      )}
    >
      {GOOGLE_SIGN_IN_ENABLED && (
        <>
          <GoogleButton className="mb-1" />
          <div className="my-3 flex items-center gap-3 text-[0.65rem] uppercase tracking-widest text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            {t("or", "ou", "o")}
            <span className="h-px flex-1 bg-border" />
          </div>
        </>
      )}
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
        <PasswordField
          label={t("Password", "Mot de passe", "Contraseña")}
          value={password}
          onValueChange={setPassword}
          autoComplete="current-password"
          {...(touched && !password
            ? {
                error: t(
                  "Enter your password.",
                  "Entrez votre mot de passe.",
                  "Escribe tu contraseña.",
                ),
              }
            : {})}
          capsHint
        />
        {notice && (
          <p className="rise-in border border-border bg-card p-3 text-[0.75rem] text-muted-foreground">
            {notice}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="press-tap mt-1 bg-primary py-3.5 font-display text-xl uppercase leading-none text-primary-foreground disabled:opacity-60 focus-ppp"
        >
          {t("Sign in", "Se connecter", "Iniciar sesión")}
        </button>
        <div className="flex flex-wrap items-center justify-between gap-2 text-[0.65rem] uppercase tracking-widest text-muted-foreground">
          <Link to="/account/forgot-password" className="text-accent underline focus-ppp">
            {t("Forgot password?", "Mot de passe oublié ?", "¿Olvidaste tu contraseña?")}
          </Link>
          <Link to="/account/sign-up" className="text-accent underline focus-ppp">
            {t("Create an account", "Créer un compte", "Crear una cuenta")}
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}
