import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { P as Phone, h as Mail, c as Sparkles } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
function getRedirectTarget() {
  if (typeof window === "undefined") return "/dashboard";
  const r = new URLSearchParams(window.location.search).get("redirect");
  if (r && r.startsWith("/")) return r;
  return "";
}
const ROLE_TABS = [{
  key: "customer",
  label: "Customer",
  hint: "Shop sarees, lehengas & beauty services."
}, {
  key: "boutique",
  label: "Boutique",
  hint: "Sell curated couture. Requires verification."
}, {
  key: "artist",
  label: "Artist",
  hint: "Bridal & editorial makeup studios. Verified."
}, {
  key: "seller",
  label: "Seller",
  hint: "Marketplace store sellers. Verified."
}, {
  key: "admin",
  label: "Admin",
  hint: "Internal MEYU Signature verification team."
}];
function AuthPage() {
  const nav = useNavigate();
  const [mode, setMode] = reactExports.useState("signin");
  const [roleTab, setRoleTab] = reactExports.useState("customer");
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [fullName, setFullName] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const isPartner = roleTab !== "customer" && roleTab !== "admin";
  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "forgot") {
        const {
          error
        } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`
        });
        if (error) throw error;
        toast.success("Password reset link sent. Check your inbox.");
        setMode("signin");
        return;
      }
      if (mode === "signup") {
        const {
          error
        } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/account`,
            data: {
              full_name: fullName,
              phone
            }
          }
        });
        if (error) throw error;
        toast.success("Account created.");
        const fallback = getRedirectTarget();
        if (fallback) {
          nav({
            to: fallback
          });
        } else if (isPartner) {
          nav({
            to: "/apply/$role",
            params: {
              role: roleTab
            }
          });
        } else {
          nav({
            to: "/account"
          });
        }
      } else {
        const {
          error
        } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        if (error) throw error;
        toast.success("Welcome back.");
        const fallback = getRedirectTarget();
        nav({
          to: fallback || (roleTab === "admin" ? "/admin" : "/dashboard")
        });
      }
    } catch (err) {
      toast.error(err.message ?? "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }
  const activeHint = ROLE_TABS.find((r) => r.key === roleTab).hint;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-luxe py-16 md:py-24 grid place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-xl border border-border/60 bg-card/40 backdrop-blur-xl p-8 md:p-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "MEYU Signature" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 font-display text-3xl text-gold-gradient", children: mode === "signin" ? "Welcome back" : mode === "signup" ? "Create your account" : "Reset password" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: activeHint })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 flex flex-wrap gap-1.5 justify-center", children: ROLE_TABS.map((t) => {
      const active = t.key === roleTab;
      return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setRoleTab(t.key), className: `px-3 py-1.5 text-[10px] tracking-luxe border transition ${active ? "border-gold text-gold bg-gold/10" : "border-border/60 text-muted-foreground hover:text-gold"}`, children: t.label }, t.key);
    }) }),
    isPartner && mode === "signup" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 border border-gold/30 bg-gold/5 p-3 text-[11px] text-muted-foreground", children: [
      "After signup you'll be taken to the ",
      roleTab,
      " application form. Your account stays in",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: "Pending Verification" }),
      " until our team approves it."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "mt-6 space-y-4", children: [
      mode === "signup" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Full name", value: fullName, onChange: setFullName, required: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Mobile", value: phone, onChange: setPhone, type: "tel" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Email", value: email, onChange: setEmail, type: "email", required: true }),
      mode !== "forgot" && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Password", value: password, onChange: setPassword, type: "password", required: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: loading, className: "w-full bg-gold-gradient text-ink py-3 text-xs tracking-luxe hover:opacity-90 transition disabled:opacity-50", children: loading ? "Please wait…" : mode === "signin" ? `Sign In as ${ROLE_TABS.find((r) => r.key === roleTab).label}` : mode === "signup" ? "Create Account" : "Send reset link" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SocialAuth, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 flex items-center justify-between text-xs tracking-luxe text-muted-foreground", children: mode === "signin" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setMode("forgot"), className: "hover:text-gold transition", children: "Forgot password?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setMode("signup"), className: "hover:text-gold transition", children: "Create account →" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setMode("signin"), className: "hover:text-gold transition mx-auto", children: "← Back to sign in" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 pt-6 border-t border-border/40 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "text-xs tracking-luxe text-muted-foreground hover:text-gold", children: "← Back to site" }) })
  ] }) });
}
function Field({
  label,
  value,
  onChange,
  type = "text",
  required
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, value, required, onChange: (e) => onChange(e.target.value), className: "w-full bg-transparent border border-border/60 px-4 py-3 text-sm focus:border-gold focus:outline-none transition" })
  ] });
}
function SocialAuth() {
  const [phone, setPhone] = reactExports.useState("");
  const [otpStage, setOtpStage] = reactExports.useState("idle");
  const [code, setCode] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  async function google() {
    try {
      setBusy(true);
      const redirect = getRedirectTarget() || "/signature";
      const {
        error
      } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}${redirect}`
        }
      });
      if (error) throw error;
    } catch (e) {
      toast.error(e.message ?? "Google sign-in failed");
    } finally {
      setBusy(false);
    }
  }
  async function sendOtp() {
    try {
      setBusy(true);
      const {
        error
      } = await supabase.auth.signInWithOtp({
        phone
      });
      if (error) throw error;
      setOtpStage("sent");
      toast.success("OTP sent to your mobile.");
    } catch (e) {
      toast.error(e.message ?? "Could not send OTP");
    } finally {
      setBusy(false);
    }
  }
  async function verifyOtp() {
    try {
      setBusy(true);
      const {
        error
      } = await supabase.auth.verifyOtp({
        phone,
        token: code,
        type: "sms"
      });
      if (error) throw error;
      toast.success("Welcome.");
      const target = getRedirectTarget() || "/signature";
      window.location.href = target;
    } catch (e) {
      toast.error(e.message ?? "Invalid code");
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 pt-6 border-t border-border/40", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-[10px] tracking-luxe text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-border/60" }),
      "Or continue with",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-border/60" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: google, disabled: busy, type: "button", className: "mt-4 w-full inline-flex items-center justify-center gap-3 border border-gold/40 py-3 text-xs tracking-luxe text-foreground hover:bg-gold/10 transition disabled:opacity-50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 48 48", "aria-hidden": true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#FFC107", d: "M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.3 35.5 24 35.5c-6.4 0-11.5-5.2-11.5-11.5S17.6 12.5 24 12.5c2.9 0 5.5 1.1 7.5 2.9l5.7-5.7C33.6 6.3 29 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5 43.5 34.8 43.5 24c0-1.2-.1-2.4-.3-3.5z" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#FF3D00", d: "M6.3 14.7l6.6 4.8C14.6 16 18.9 12.5 24 12.5c2.9 0 5.5 1.1 7.5 2.9l5.7-5.7C33.6 6.3 29 4.5 24 4.5 16.3 4.5 9.7 8.9 6.3 14.7z" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#4CAF50", d: "M24 43.5c5 0 9.5-1.7 13-4.6l-6-5c-2 1.4-4.4 2.1-7 2.1-5.3 0-9.7-3.1-11.3-7.5l-6.5 5C9.6 39.1 16.2 43.5 24 43.5z" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#1976D2", d: "M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.5l6 5c-.4.4 6.3-4.6 6.3-14.5 0-1.2-.1-2.4-.3-3.5z" })
      ] }),
      "Continue with Google"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 border border-border/60 p-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-[10px] tracking-luxe text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-3 w-3 text-gold" }),
        "Sign in with mobile number"
      ] }),
      otpStage === "idle" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: phone, onChange: (e) => setPhone(e.target.value), placeholder: "+91 9XXXXXXXXX", className: "flex-1 bg-transparent border border-border/60 px-3 py-2 text-sm focus:border-gold focus:outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: sendOtp, disabled: busy || !phone, className: "px-4 py-2 text-[11px] tracking-luxe border border-gold/40 text-gold hover:bg-gold/10 disabled:opacity-50", children: "Send OTP" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: code, onChange: (e) => setCode(e.target.value), placeholder: "6-digit code", className: "flex-1 bg-transparent border border-border/60 px-3 py-2 text-sm focus:border-gold focus:outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: verifyOtp, disabled: busy || !code, className: "px-4 py-2 text-[11px] tracking-luxe bg-gold-gradient text-ink disabled:opacity-50", children: "Verify" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-2 text-[10px] tracking-luxe text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-3 w-3 text-gold" }),
      "Email & password sign-in available above."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SignatureRedirectNotice, {})
  ] });
}
function SignatureRedirectNotice() {
  const target = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("redirect") : null;
  if (target !== "/signature") return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center gap-2 text-[11px] tracking-luxe text-gold", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3 w-3" }),
    "Sign in to enter MEYU Signature."
  ] });
}
export {
  AuthPage as component
};
