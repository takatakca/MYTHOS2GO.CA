import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MailCheck } from "lucide-react";
import { AuthShell, GuestAccountPage } from "@/components/account/auth-shell";
import { GoogleButton } from "@/components/auth/google-button";
import { GOOGLE_SIGN_IN_ENABLED } from "@/config/auth-flags";
import { Field, PasswordField } from "@/components/account/field";
import { usePPP } from "@/context/ppp-store";
import { authRepository, backendEnabled } from "@/lib/customer/repositories";
import {
  emailError,
  maskEmail,
  normalizeUsername,
  passwordError,
  passwordStrength,
  usernameError,
} from "@/lib/customer/validation";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/account_/sign-up")({
  head: () => ({
    meta: [
      { title: backendEnabled ? "Create an account | Mythos & Go" : "My account | Mythos & Go" },
      {
        name: "description",
        content:
          "Check Mythos & Go account availability or find your restaurant's hours, menu and phone number.",
      },
      {
        property: "og:title",
        content: backendEnabled ? "Create an account | Mythos & Go" : "My account | Mythos & Go",
      },
      {
        property: "og:description",
        content: "Check account availability and contact your Mythos & Go restaurant.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/account/sign-up") }],
  }),
  component: backendEnabled ? SignUpPage : GuestAccountPage,
});

function SignUpPage() {
  const { t } = usePPP();
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [touched, setTouched] = useState(false);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const strength = passwordStrength(password);
  const errors = {
    email:
      touched && emailError(email)
        ? t(
            "Enter a valid email address.",
            "Entrez une adresse courriel valide.",
            "Escribe un correo electrónico válido.",
          )
        : null,
    username:
      touched && usernameError(username)
        ? t(
            "Use 3 to 30 characters.",
            "Utilisez de 3 à 30 caractères.",
            "Usa entre 3 y 30 caracteres.",
          )
        : null,
    password:
      touched && passwordError(password)
        ? t(
            "Use at least 8 characters.",
            "Utilisez au moins 8 caractères.",
            "Usa al menos 8 caracteres.",
          )
        : null,
    confirm:
      touched && confirm !== password
        ? t(
            "Passwords do not match.",
            "Les mots de passe ne correspondent pas.",
            "Las contraseñas no coinciden.",
          )
        : null,
  };
  const valid =
    !emailError(email) &&
    !usernameError(username) &&
    !passwordError(password) &&
    confirm === password;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    setPending(true);
    setNotice(null);
    const result = await authRepository.signUp({
      email: email.trim(),
      username: normalizeUsername(username),
      password,
      ...(firstName.trim() ? { firstName: firstName.trim() } : {}),
    });
    setPending(false);
    // Clear password fields after every attempt.
    setPassword("");
    setConfirm("");
    if (result.ok) setSentTo(result.data.verificationEmailSentTo);
    else setNotice(result.message);
  }

  if (sentTo) {
    return (
      <AuthShell
        eyebrow={t("Almost there", "Presque terminé", "Ya casi está")}
        title={t("Check your email", "Vérifiez vos courriels", "Revisa tu correo")}
      >
        <div className="rise-in border border-border bg-card p-5">
          <MailCheck className="h-6 w-6 text-accent" />
          <p className="mt-3 text-sm text-muted-foreground">
            {t(
              "We sent a verification link to:",
              "Nous avons envoyé un lien de vérification à :",
              "Enviamos un enlace de verificación a",
            )}
          </p>
          <p className="mt-1 font-display text-2xl uppercase">{maskEmail(sentTo)}</p>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      eyebrow={t(
        "Mythos & Go customer account",
        "Compte client Mythos & Go",
        "Cuenta de cliente de Mythos & Go",
      )}
      title={
        <>
          {t("Create your", "Créez votre", "Crea tu")}
          <br />
          <span className="text-flame">
            {t("Mythos & Go account", "compte Mythos & Go", "cuenta de Mythos & Go")}
          </span>
        </>
      }
      intro={t(
        "Choose a username and password for your account.",
        "Choisissez un nom d’utilisateur et un mot de passe pour votre compte.",
        "Elige un nombre de usuario y una contraseña para tu cuenta.",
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
          {...(errors.email ? { error: errors.email } : {})}
        />
        <Field
          label={t("Username", "Nom d'utilisateur", "Nombre de usuario")}
          value={username}
          autoComplete="username"
          onChange={(e) => setUsername(e.target.value)}
          {...(errors.username
            ? { error: errors.username }
            : {
                hint: t(
                  "3–30 characters, letters and numbers.",
                  "3 à 30 caractères, lettres et chiffres.",
                  "De 3 a 30 caracteres, letras y números.",
                ),
              })}
        />
        <Field
          label={t("First name (optional)", "Prénom (facultatif)", "Nombre (opcional)")}
          value={firstName}
          autoComplete="given-name"
          onChange={(e) => setFirstName(e.target.value)}
        />
        <div>
          <PasswordField
            label={t("Password", "Mot de passe", "Contraseña")}
            value={password}
            onValueChange={setPassword}
            capsHint
            {...(errors.password ? { error: errors.password } : {})}
          />
          {password.length > 0 && (
            <div className="mt-1.5 flex items-center gap-2">
              <span className="flex h-1 flex-1 gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={`h-full flex-1 transition-colors ${
                      i < strength.score ? "bg-accent" : "bg-muted"
                    }`}
                  />
                ))}
              </span>
              <span className="text-[0.6rem] font-bold uppercase tracking-widest text-muted-foreground">
                {
                  [
                    t("Too short", "Trop court", "Demasiado corta"),
                    t("Weak", "Faible", "Débil"),
                    t("Fair", "Moyen", "Aceptable"),
                    t("Strong", "Fort", "Segura"),
                    t("Excellent", "Excellent", "Excelente"),
                  ][strength.score]
                }
              </span>
            </div>
          )}
        </div>
        <PasswordField
          label={t("Confirm password", "Confirmer le mot de passe", "Confirma la contraseña")}
          value={confirm}
          onValueChange={setConfirm}
          {...(errors.confirm ? { error: errors.confirm } : {})}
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
          {t(
            "Create my Mythos & Go account",
            "Créer mon compte Mythos & Go",
            "Crear mi cuenta de Mythos & Go",
          )}
        </button>

        <p className="text-center text-[0.65rem] uppercase tracking-widest text-muted-foreground">
          {t("Already have an account?", "Vous avez déjà un compte ?", "¿Ya tienes una cuenta?")}{" "}
          <Link to="/account/sign-in" className="text-accent underline focus-ppp">
            {t("Sign in", "Se connecter", "Iniciar sesión")}
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
