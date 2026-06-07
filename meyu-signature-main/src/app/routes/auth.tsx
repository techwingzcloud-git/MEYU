import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Mail, Phone, Sparkles } from "lucide-react";

function getRedirectTarget(): string {
  if (typeof window === "undefined") return "/dashboard";
  const r = new URLSearchParams(window.location.search).get("redirect");
  if (r && r.startsWith("/")) return r;
  return "";
}

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign In · MEYU Signature" },
      {
        name: "description",
        content:
          "Access your MEYU Signature account — Customer, Boutique, Makeup Artist, Seller or Admin.",
      },
    ],
  }),
  component: AuthPage,
});

type Mode = "signin" | "signup" | "forgot";
type RoleTab = "customer" | "boutique" | "artist" | "seller" | "admin";

const ROLE_TABS: { key: RoleTab; label: string; hint: string }[] = [
  { key: "customer", label: "Customer", hint: "Shop sarees, lehengas & beauty services." },
  { key: "boutique", label: "Boutique", hint: "Sell curated couture. Requires verification." },
  { key: "artist", label: "Artist", hint: "Bridal & editorial makeup studios. Verified." },
  { key: "seller", label: "Seller", hint: "Marketplace store sellers. Verified." },
  { key: "admin", label: "Admin", hint: "Internal MEYU Signature verification team." },
];

function AuthPage() {
  const nav = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [roleTab, setRoleTab] = useState<RoleTab>("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const isPartner = roleTab !== "customer" && roleTab !== "admin";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        toast.success("Password reset link sent. Check your inbox.");
        setMode("signin");
        return;
      }
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/account`,
            data: { full_name: fullName, phone },
          },
        });
        if (error) throw error;
        toast.success("Account created.");
        const fallback = getRedirectTarget();
        if (fallback) {
          nav({ to: fallback as any });
        } else if (isPartner) {
          nav({ to: "/apply/$role", params: { role: roleTab } });
        } else {
          nav({ to: "/account" });
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Welcome back.");
        const fallback = getRedirectTarget();
        nav({ to: (fallback || (roleTab === "admin" ? "/admin" : "/dashboard")) as any });
      }
    } catch (err: any) {
      toast.error(err.message ?? "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }

  const activeHint = ROLE_TABS.find((r) => r.key === roleTab)!.hint;

  return (
    <div className="container-luxe py-16 md:py-24 grid place-items-center">
      <div className="w-full max-w-xl border border-border/60 bg-card/40 backdrop-blur-xl p-8 md:p-10">
        <div className="text-center">
          <div className="text-xs tracking-luxe text-gold">MEYU Signature</div>
          <h1 className="mt-3 font-display text-3xl text-gold-gradient">
            {mode === "signin"
              ? "Welcome back"
              : mode === "signup"
                ? "Create your account"
                : "Reset password"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">{activeHint}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5 justify-center">
          {ROLE_TABS.map((t) => {
            const active = t.key === roleTab;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setRoleTab(t.key)}
                className={`px-3 py-1.5 text-[10px] tracking-luxe border transition ${
                  active
                    ? "border-gold text-gold bg-gold/10"
                    : "border-border/60 text-muted-foreground hover:text-gold"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {isPartner && mode === "signup" && (
          <div className="mt-4 border border-gold/30 bg-gold/5 p-3 text-[11px] text-muted-foreground">
            After signup you'll be taken to the {roleTab} application form. Your account stays in{" "}
            <span className="text-gold">Pending Verification</span> until our team approves it.
          </div>
        )}

        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === "signup" && (
            <>
              <Field label="Full name" value={fullName} onChange={setFullName} required />
              <Field label="Mobile" value={phone} onChange={setPhone} type="tel" />
            </>
          )}
          <Field label="Email" value={email} onChange={setEmail} type="email" required />
          {mode !== "forgot" && (
            <Field
              label="Password"
              value={password}
              onChange={setPassword}
              type="password"
              required
            />
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gold-gradient text-ink py-3 text-xs tracking-luxe hover:opacity-90 transition disabled:opacity-50"
          >
            {loading
              ? "Please wait…"
              : mode === "signin"
                ? `Sign In as ${ROLE_TABS.find((r) => r.key === roleTab)!.label}`
                : mode === "signup"
                  ? "Create Account"
                  : "Send reset link"}
          </button>
        </form>

        <SocialAuth />

        <div className="mt-6 flex items-center justify-between text-xs tracking-luxe text-muted-foreground">
          {mode === "signin" ? (
            <>
              <button onClick={() => setMode("forgot")} className="hover:text-gold transition">
                Forgot password?
              </button>
              <button onClick={() => setMode("signup")} className="hover:text-gold transition">
                Create account →
              </button>
            </>
          ) : (
            <button
              onClick={() => setMode("signin")}
              className="hover:text-gold transition mx-auto"
            >
              ← Back to sign in
            </button>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-border/40 text-center">
          <Link to="/" className="text-xs tracking-luxe text-muted-foreground hover:text-gold">
            ← Back to site
          </Link>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">{label}</div>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border border-border/60 px-4 py-3 text-sm focus:border-gold focus:outline-none transition"
      />
    </label>
  );
}

function SocialAuth() {
  const [phone, setPhone] = useState("");
  const [otpStage, setOtpStage] = useState<"idle" | "sent">("idle");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);

  async function google() {
    try {
      setBusy(true);
      const redirect = getRedirectTarget() || "/signature";
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}${redirect}` },
      });
      if (error) throw error;
    } catch (e: any) {
      toast.error(e.message ?? "Google sign-in failed");
    } finally {
      setBusy(false);
    }
  }

  async function sendOtp() {
    try {
      setBusy(true);
      const { error } = await supabase.auth.signInWithOtp({ phone });
      if (error) throw error;
      setOtpStage("sent");
      toast.success("OTP sent to your mobile.");
    } catch (e: any) {
      toast.error(e.message ?? "Could not send OTP");
    } finally {
      setBusy(false);
    }
  }

  async function verifyOtp() {
    try {
      setBusy(true);
      const { error } = await supabase.auth.verifyOtp({ phone, token: code, type: "sms" });
      if (error) throw error;
      toast.success("Welcome.");
      const target = getRedirectTarget() || "/signature";
      window.location.href = target;
    } catch (e: any) {
      toast.error(e.message ?? "Invalid code");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-6 pt-6 border-t border-border/40">
      <div className="flex items-center gap-3 text-[10px] tracking-luxe text-muted-foreground">
        <span className="h-px flex-1 bg-border/60" />
        Or continue with
        <span className="h-px flex-1 bg-border/60" />
      </div>

      <button
        onClick={google}
        disabled={busy}
        type="button"
        className="mt-4 w-full inline-flex items-center justify-center gap-3 border border-gold/40 py-3 text-xs tracking-luxe text-foreground hover:bg-gold/10 transition disabled:opacity-50"
      >
        <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden>
          <path
            fill="#FFC107"
            d="M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.3 35.5 24 35.5c-6.4 0-11.5-5.2-11.5-11.5S17.6 12.5 24 12.5c2.9 0 5.5 1.1 7.5 2.9l5.7-5.7C33.6 6.3 29 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5 43.5 34.8 43.5 24c0-1.2-.1-2.4-.3-3.5z"
          />
          <path
            fill="#FF3D00"
            d="M6.3 14.7l6.6 4.8C14.6 16 18.9 12.5 24 12.5c2.9 0 5.5 1.1 7.5 2.9l5.7-5.7C33.6 6.3 29 4.5 24 4.5 16.3 4.5 9.7 8.9 6.3 14.7z"
          />
          <path
            fill="#4CAF50"
            d="M24 43.5c5 0 9.5-1.7 13-4.6l-6-5c-2 1.4-4.4 2.1-7 2.1-5.3 0-9.7-3.1-11.3-7.5l-6.5 5C9.6 39.1 16.2 43.5 24 43.5z"
          />
          <path
            fill="#1976D2"
            d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.5l6 5c-.4.4 6.3-4.6 6.3-14.5 0-1.2-.1-2.4-.3-3.5z"
          />
        </svg>
        Continue with Google
      </button>

      <div className="mt-3 border border-border/60 p-3">
        <div className="flex items-center gap-2 text-[10px] tracking-luxe text-muted-foreground">
          <Phone className="h-3 w-3 text-gold" />
          Sign in with mobile number
        </div>
        {otpStage === "idle" ? (
          <div className="mt-2 flex gap-2">
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 9XXXXXXXXX"
              className="flex-1 bg-transparent border border-border/60 px-3 py-2 text-sm focus:border-gold focus:outline-none"
            />
            <button
              type="button"
              onClick={sendOtp}
              disabled={busy || !phone}
              className="px-4 py-2 text-[11px] tracking-luxe border border-gold/40 text-gold hover:bg-gold/10 disabled:opacity-50"
            >
              Send OTP
            </button>
          </div>
        ) : (
          <div className="mt-2 flex gap-2">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="6-digit code"
              className="flex-1 bg-transparent border border-border/60 px-3 py-2 text-sm focus:border-gold focus:outline-none"
            />
            <button
              type="button"
              onClick={verifyOtp}
              disabled={busy || !code}
              className="px-4 py-2 text-[11px] tracking-luxe bg-gold-gradient text-ink disabled:opacity-50"
            >
              Verify
            </button>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center gap-2 text-[10px] tracking-luxe text-muted-foreground">
        <Mail className="h-3 w-3 text-gold" />
        Email & password sign-in available above.
      </div>

      <SignatureRedirectNotice />
    </div>
  );
}

function SignatureRedirectNotice() {
  const target =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("redirect")
      : null;
  if (target !== "/signature") return null;
  return (
    <div className="mt-4 flex items-center gap-2 text-[11px] tracking-luxe text-gold">
      <Sparkles className="h-3 w-3" />
      Sign in to enter MEYU Signature.
    </div>
  );
}
