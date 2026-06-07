import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { as as KeyRound, h as Mail, P as Phone, at as Smartphone, y as Clock } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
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
import "../_libs/zod.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
function SecurityPage() {
  const {
    user
  } = useAuth();
  const [pw, setPw] = reactExports.useState({
    next: "",
    confirm: ""
  });
  const [email, setEmail] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const changePassword = async (e) => {
    e.preventDefault();
    if (pw.next.length < 8) return toast.error("Min 8 characters");
    if (pw.next !== pw.confirm) return toast.error("Passwords do not match");
    const {
      error
    } = await supabase.auth.updateUser({
      password: pw.next
    });
    if (error) return toast.error(error.message);
    toast.success("Password updated");
    setPw({
      next: "",
      confirm: ""
    });
  };
  const updateEmail = async (e) => {
    e.preventDefault();
    const {
      error
    } = await supabase.auth.updateUser({
      email
    });
    if (error) return toast.error(error.message);
    toast.success("Confirmation email sent");
  };
  const updatePhone = async (e) => {
    e.preventDefault();
    await supabase.from("profiles").update({
      phone
    }).eq("id", user.id);
    toast.success("Mobile number saved");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Security Settings" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { icon: KeyRound, title: "Change password", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: changePassword, className: "grid sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", placeholder: "New password", value: pw.next, onChange: (e) => setPw({
        ...pw,
        next: e.target.value
      }), className: "bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", placeholder: "Confirm password", value: pw.confirm, onChange: (e) => setPw({
        ...pw,
        confirm: e.target.value
      }), className: "bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "sm:col-span-2 bg-gold-gradient text-ink px-4 py-2.5 text-xs tracking-luxe w-fit", children: "Update password" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { icon: Mail, title: "Change email", subtitle: user?.email ?? "", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: updateEmail, className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "email", placeholder: "new@email.com", value: email, onChange: (e) => setEmail(e.target.value), className: "flex-1 bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "bg-gold-gradient text-ink px-4 py-2 text-xs tracking-luxe", children: "Send confirm" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { icon: Phone, title: "Change mobile", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: updatePhone, className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, placeholder: "+91 99999 99999", value: phone, onChange: (e) => setPhone(e.target.value), className: "flex-1 bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "bg-gold-gradient text-ink px-4 py-2 text-xs tracking-luxe", children: "Save" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { icon: Smartphone, title: "Two-factor authentication", subtitle: "Coming soon", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: true, className: "border border-border/60 px-4 py-2 text-xs tracking-luxe text-muted-foreground opacity-50", children: "Enable 2FA" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { icon: Clock, title: "Session info", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs space-y-1 text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        "Last sign-in:",
        " ",
        user?.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString() : "—"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        "Account created: ",
        user?.created_at ? new Date(user.created_at).toLocaleString() : "—"
      ] })
    ] }) })
  ] });
}
function Section({
  icon: Icon,
  title,
  subtitle,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 text-gold" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg", children: title })
    ] }),
    subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mb-3", children: subtitle }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3", children })
  ] });
}
export {
  SecurityPage as component
};
