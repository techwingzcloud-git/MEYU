import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { p as Route$1 } from "./router-D7_qdocX.mjs";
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
import "../_libs/lucide-react.mjs";
import "../_libs/zod.mjs";
const LABELS = {
  boutique: "Boutiques",
  artist: "Makeup Artists",
  seller: "Store Sellers"
};
function AdminVendors() {
  const {
    role
  } = Route$1.useParams();
  const qc = useQueryClient();
  const {
    data: rows = []
  } = useQuery({
    queryKey: ["admin-vendors", role],
    queryFn: async () => {
      const [{
        data: apps
      }, {
        data: products
      }, {
        data: orders
      }] = await Promise.all([supabase.from("vendor_applications").select("*").eq("role", role).order("submitted_at", {
        ascending: false
      }), supabase.from("products").select("vendor_id"), supabase.from("orders").select("vendor_id,total,status")]);
      const pCount = /* @__PURE__ */ new Map();
      (products ?? []).forEach((p) => p.vendor_id && pCount.set(p.vendor_id, (pCount.get(p.vendor_id) ?? 0) + 1));
      const rev = /* @__PURE__ */ new Map();
      (orders ?? []).forEach((o) => {
        if (!o.vendor_id) return;
        const cur = rev.get(o.vendor_id) ?? {
          orders: 0,
          revenue: 0
        };
        cur.orders++;
        if (o.status === "delivered") cur.revenue += Number(o.total);
        rev.set(o.vendor_id, cur);
      });
      return (apps ?? []).map((a) => ({
        ...a,
        products: pCount.get(a.user_id) ?? 0,
        orders: rev.get(a.user_id)?.orders ?? 0,
        revenue: rev.get(a.user_id)?.revenue ?? 0
      }));
    }
  });
  async function setStatus(id, status) {
    const {
      error
    } = await supabase.from("vendor_applications").update({
      status
    }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Vendor ${status}.`);
    qc.invalidateQueries({
      queryKey: ["admin-vendors", role]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-gold-gradient", children: LABELS[role] ?? "Vendors" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "text-[10px] tracking-luxe text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Business" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "City" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3", children: "Products" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3", children: "Orders" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3", children: "Revenue" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        rows.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: r.business_name || "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground", children: r.email })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: r.city ?? "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: r.products }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: r.orders }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right", children: [
            "₹",
            r.revenue.toLocaleString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-[10px] tracking-luxe capitalize", children: r.status.replace(/_/g, " ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right space-x-3 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/applications/$id", params: {
              id: r.id
            }, className: "text-gold", children: "View" }),
            r.status !== "approved" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setStatus(r.id, "approved"), className: "text-gold", children: "Approve" }),
            r.status !== "suspended" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setStatus(r.id, "suspended"), className: "text-muted-foreground hover:text-destructive", children: "Suspend" })
          ] })
        ] }, r.id)),
        rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 7, className: "px-4 py-8 text-center text-muted-foreground text-sm", children: "No vendors yet." }) })
      ] })
    ] }) })
  ] });
}
export {
  AdminVendors as component
};
