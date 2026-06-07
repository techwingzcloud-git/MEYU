import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import "../_libs/sonner.mjs";
import { E as Package, H as Heart, z as Calendar, Q as Bell, a as ShoppingBag, e as Scissors, c as Sparkles, b as Store, U as User } from "../_libs/lucide-react.mjs";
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
function OverviewPage() {
  const {
    user
  } = useAuth();
  const {
    data: profile
  } = useQuery({
    queryKey: ["profile", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
      return data;
    }
  });
  const {
    data: stats
  } = useQuery({
    queryKey: ["customer-stats", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const [orders, wishlist, bookings, notifs] = await Promise.all([supabase.from("orders").select("id,status", {
        count: "exact"
      }).eq("user_id", user.id), supabase.from("wishlist").select("id", {
        count: "exact",
        head: true
      }).eq("user_id", user.id), supabase.from("bookings").select("id,status,booking_date").eq("user_id", user.id).gte("booking_date", (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)), supabase.from("notifications").select("*").eq("user_id", user.id).order("created_at", {
        ascending: false
      }).limit(5)]);
      const all = orders.data ?? [];
      return {
        totalOrders: all.length,
        activeOrders: all.filter((o) => !["delivered", "cancelled", "returned"].includes(o.status)).length,
        completedOrders: all.filter((o) => o.status === "delivered").length,
        wishlistCount: wishlist.count ?? 0,
        upcomingBookings: (bookings.data ?? []).filter((b) => b.status !== "cancelled").length,
        notifications: notifs.data ?? []
      };
    }
  });
  const completion = profileCompletion(profile);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Welcome back" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl md:text-4xl text-gold-gradient", children: profile?.full_name || user?.email })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs tracking-luxe", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Profile completion" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-gold", children: [
          completion,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 h-1.5 bg-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-gold-gradient transition-all", style: {
        width: `${completion}%`
      } }) }),
      completion < 100 && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/customer/profile", className: "mt-3 inline-block text-[10px] tracking-luxe text-gold", children: "Complete profile →" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: Package, label: "Total orders", value: stats?.totalOrders ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: Package, label: "Active orders", value: stats?.activeOrders ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: Package, label: "Completed", value: stats?.completedOrders ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: Heart, label: "Wishlist", value: stats?.wishlistCount ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: Calendar, label: "Upcoming bookings", value: stats?.upcomingBookings ?? 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: Bell, label: "Notifications", value: stats?.notifications.length ?? 0 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground mb-3", children: "Quick actions" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(QA, { to: "/", icon: ShoppingBag, label: "Shop now" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(QA, { to: "/boutiques", icon: Scissors, label: "Browse boutiques" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(QA, { to: "/artists", icon: Sparkles, label: "Makeup artists" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(QA, { to: "/boutiques", icon: Store, label: "Store sellers" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(QA, { to: "/customer/orders", icon: Package, label: "View orders" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(QA, { to: "/customer/profile", icon: User, label: "Manage profile" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground", children: "Recent notifications" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/customer/notifications", className: "text-[10px] tracking-luxe text-gold", children: "View all →" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 divide-y divide-border/60", children: (stats?.notifications ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5 text-sm text-muted-foreground", children: "No notifications yet." }) : stats.notifications.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-4 w-4 text-gold mt-0.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm", children: n.title }),
          n.body && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-0.5", children: n.body })
        ] }),
        !n.read && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-gold" })
      ] }, n.id)) })
    ] })
  ] });
}
function Stat({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 text-gold" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl text-gold-gradient", children: value })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-[10px] tracking-luxe text-muted-foreground", children: label })
  ] });
}
function QA({
  to,
  icon: Icon,
  label
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to, className: "border border-border/60 p-4 flex items-center gap-3 hover:border-gold hover:bg-gold/5 transition", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 text-gold" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs tracking-luxe", children: label })
  ] });
}
function profileCompletion(p) {
  if (!p) return 0;
  const fields = ["full_name", "email", "phone", "avatar_url", "date_of_birth", "gender"];
  const filled = fields.filter((f) => p[f]).length;
  return Math.round(filled / fields.length * 100);
}
export {
  OverviewPage as component
};
