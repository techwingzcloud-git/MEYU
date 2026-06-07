import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth, S as StatusBadge } from "./router-D7_qdocX.mjs";
import "../_libs/sonner.mjs";
import { _ as CircleCheck, f as ShieldCheck, $ as CircleX, y as Clock } from "../_libs/lucide-react.mjs";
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
import "../_libs/tanstack__query-core.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/zod.mjs";
function PendingPage() {
  const {
    user
  } = useAuth();
  const {
    data: apps = [],
    isLoading
  } = useQuery({
    queryKey: ["apps", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("vendor_applications").select("*").eq("user_id", user.id).order("submitted_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-16 md:py-20 max-w-3xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Application status" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-4xl md:text-5xl text-gold-gradient", children: "Verification in progress" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-muted-foreground max-w-2xl", children: "Your application is currently under review by the MEYU Signature verification team. You will receive a notification once your account is approved." }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-10 text-sm text-muted-foreground", children: "Loading…" }) : apps.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 border border-border/60 p-8 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No applications submitted yet." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account", className: "mt-4 inline-block text-xs tracking-luxe text-gold", children: "Go to account →" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 space-y-4", children: apps.map((app) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold capitalize", children: app.role }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-display text-2xl", children: app.business_name })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: app.status })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Timeline, { status: app.status }),
      app.status === "rejected" && app.rejection_reason && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 border border-destructive/40 bg-destructive/10 p-4 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-destructive mb-1", children: "Reason" }),
        app.rejection_reason
      ] }),
      app.status === "approved" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 text-xs tracking-luxe text-gold", children: "✓ Approved — dashboard access enabled" })
    ] }, app.id)) })
  ] });
}
function Timeline({
  status
}) {
  const steps = [{
    key: "submitted",
    label: "Submitted",
    icon: CircleCheck
  }, {
    key: "under_verification",
    label: "Under verification",
    icon: ShieldCheck
  }, {
    key: "approved",
    label: "Approved",
    icon: CircleCheck
  }];
  const order = ["submitted", "pending_review", "under_verification", "approved"];
  const currentIdx = order.indexOf(status);
  const rejected = status === "rejected" || status === "suspended";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 flex items-center gap-2", children: steps.map((s, i) => {
    const active = currentIdx >= order.indexOf(s.key);
    const Icon = rejected ? CircleX : active ? CircleCheck : Clock;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center gap-2 ${active && !rejected ? "text-gold" : "text-muted-foreground"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-luxe", children: s.label })
      ] }),
      i < steps.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border/60" })
    ] }, s.key);
  }) });
}
export {
  PendingPage as component
};
