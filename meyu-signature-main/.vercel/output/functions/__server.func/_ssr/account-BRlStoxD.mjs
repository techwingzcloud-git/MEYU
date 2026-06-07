import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import "../_libs/sonner.mjs";
import { Z as LogOut, f as ShieldCheck, D as LayoutDashboard, e as Scissors, ab as Brush, b as Store, c as Sparkles } from "../_libs/lucide-react.mjs";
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
function AccountPage() {
  const {
    user,
    roles,
    signOut
  } = useAuth();
  const {
    data: applications = []
  } = useQuery({
    queryKey: ["my-applications", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("vendor_applications").select("*").eq("user_id", user.id);
      return data ?? [];
    }
  });
  const isAdmin = roles.includes("admin");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-16 md:py-20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between flex-wrap gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "My Account" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-4xl md:text-5xl text-gold-gradient", children: user?.user_metadata?.full_name || user?.email }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 flex flex-wrap gap-2", children: roles.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-luxe text-gold border border-gold/40 px-3 py-1", children: r }, r)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: signOut, className: "flex items-center gap-2 text-xs tracking-luxe text-muted-foreground hover:text-gold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4" }),
        " Sign Out"
      ] })
    ] }),
    isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/admin", className: "mt-8 flex items-center justify-between border border-gold/40 bg-gold/5 p-6 hover:bg-gold/10 transition", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-6 w-6 text-gold" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg text-gold-gradient", children: "Super Admin Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Review applications, manage approvals" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs tracking-luxe text-gold", children: "Enter →" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/customer", className: "mt-4 flex items-center justify-between border border-gold/40 bg-gold/5 p-6 hover:bg-gold/10 transition", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "h-6 w-6 text-gold" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg text-gold-gradient", children: "Customer Studio" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Orders, bookings, wishlist, wallet & more" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs tracking-luxe text-gold", children: "Enter →" })
    ] }),
    applications.some((a) => a.role === "boutique" && a.status === "approved") && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/boutique", className: "mt-4 flex items-center justify-between border border-gold/40 bg-gold/5 p-6 hover:bg-gold/10 transition", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Scissors, { className: "h-6 w-6 text-gold" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg text-gold-gradient", children: "Boutique Studio" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Products, orders, inventory, earnings & promotions" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs tracking-luxe text-gold", children: "Enter →" })
    ] }),
    applications.some((a) => a.role === "artist" && a.status === "approved") && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/artist", className: "mt-4 flex items-center justify-between border border-gold/40 bg-gold/5 p-6 hover:bg-gold/10 transition", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Brush, { className: "h-6 w-6 text-gold" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg text-gold-gradient", children: "Artist Studio" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Portfolio, services, bookings, calendar & earnings" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs tracking-luxe text-gold", children: "Enter →" })
    ] }),
    applications.some((a) => a.role === "seller" && a.status === "approved") && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/seller", className: "mt-4 flex items-center justify-between border border-gold/40 bg-gold/5 p-6 hover:bg-gold/10 transition", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { className: "h-6 w-6 text-gold" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg text-gold-gradient", children: "Store Studio" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Products, orders, shipping, returns & analytics" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs tracking-luxe text-gold", children: "Enter →" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground", children: "My applications" }),
      applications.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "No vendor applications yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4", children: applications.map((app) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/pending", search: {
        id: app.id
      }, className: "border border-border/60 p-5 hover:border-gold transition", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold capitalize", children: app.role }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-display text-xl", children: app.business_name || "Untitled" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-[10px] tracking-luxe", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: app.status }) })
      ] }, app.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 hairline" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground", children: "Become a partner" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 font-display text-2xl", children: "Join MEYU Signature" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground max-w-2xl", children: "Apply as a boutique, makeup artist or store seller. Applications are reviewed by our verification team — expect a response within 48 hours." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid sm:grid-cols-3 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(PartnerCard, { to: "/apply/boutique", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Scissors, { className: "h-5 w-5" }), title: "Boutique Partner", desc: "List couture, sarees, lehengas, bridal", disabled: applications.some((a) => a.role === "boutique") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PartnerCard, { to: "/apply/artist", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-5 w-5" }), title: "Makeup Artist", desc: "Offer bridal, editorial & event services", disabled: applications.some((a) => a.role === "artist") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PartnerCard, { to: "/apply/seller", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { className: "h-5 w-5" }), title: "Store Seller", desc: "Multi-category marketplace storefront", disabled: applications.some((a) => a.role === "seller") })
      ] })
    ] })
  ] });
}
function PartnerCard({
  to,
  icon,
  title,
  desc,
  disabled
}) {
  if (disabled) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/40 p-6 opacity-50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gold", children: icon }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 font-display text-lg", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: desc }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-[10px] tracking-luxe text-gold", children: "Application submitted" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to, className: "border border-border/60 p-6 hover:border-gold transition block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gold", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 font-display text-lg", children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: desc }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 text-[10px] tracking-luxe text-gold", children: "Apply →" })
  ] });
}
function StatusBadge({
  status
}) {
  const map = {
    submitted: "text-gold border-gold/40",
    pending_review: "text-gold border-gold/40",
    under_verification: "text-gold border-gold/40",
    approved: "text-emerald-400 border-emerald-400/40",
    rejected: "text-destructive border-destructive/40",
    suspended: "text-destructive border-destructive/40",
    draft: "text-muted-foreground border-border/60"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `tracking-luxe border px-2 py-1 ${map[status] ?? "text-muted-foreground border-border/60"}`, children: status.replace(/_/g, " ") });
}
export {
  StatusBadge,
  AccountPage as component
};
