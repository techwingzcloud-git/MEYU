import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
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
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
function AdminCustomers() {
  const qc = useQueryClient();
  const [q, setQ] = reactExports.useState("");
  const {
    data: rows = []
  } = useQuery({
    queryKey: ["admin-customers"],
    queryFn: async () => {
      const [{
        data: profiles
      }, {
        data: roles
      }, {
        data: orders
      }, {
        data: bookings
      }] = await Promise.all([supabase.from("profiles").select("id,full_name,email,phone,created_at,status"), supabase.from("user_roles").select("user_id,role"), supabase.from("orders").select("user_id,total"), supabase.from("bookings").select("user_id")]);
      const customerIds = new Set((roles ?? []).filter((r) => r.role === "customer").map((r) => r.user_id));
      const orderMap = /* @__PURE__ */ new Map();
      (orders ?? []).forEach((o) => {
        const cur = orderMap.get(o.user_id) ?? {
          count: 0,
          total: 0
        };
        cur.count++;
        cur.total += Number(o.total);
        orderMap.set(o.user_id, cur);
      });
      const bookingMap = /* @__PURE__ */ new Map();
      (bookings ?? []).forEach((b) => bookingMap.set(b.user_id, (bookingMap.get(b.user_id) ?? 0) + 1));
      return (profiles ?? []).filter((p) => customerIds.has(p.id)).map((p) => ({
        ...p,
        orders: orderMap.get(p.id)?.count ?? 0,
        spend: orderMap.get(p.id)?.total ?? 0,
        bookings: bookingMap.get(p.id) ?? 0
      }));
    }
  });
  async function setStatus(id, status) {
    const {
      error
    } = await supabase.from("profiles").update({
      status
    }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Customer ${status}.`);
    qc.invalidateQueries({
      queryKey: ["admin-customers"]
    });
  }
  const filtered = rows.filter((r) => !q || (r.full_name ?? "").toLowerCase().includes(q.toLowerCase()) || (r.email ?? "").toLowerCase().includes(q.toLowerCase()));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-gold-gradient", children: "Customers" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Search by name or email", className: "w-full max-w-md bg-background border border-border/60 px-3 py-2 text-sm" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "text-[10px] tracking-luxe text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Customer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Joined" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3", children: "Orders" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3", children: "Bookings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3", children: "Spend" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        filtered.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: r.full_name || "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground", children: r.email })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: new Date(r.created_at).toLocaleDateString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: r.orders }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: r.bookings }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right", children: [
            "₹",
            r.spend.toLocaleString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-[10px] tracking-luxe", children: r.status ?? "active" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right space-x-2 text-xs", children: r.status === "suspended" ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setStatus(r.id, "active"), className: "text-gold", children: "Reactivate" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setStatus(r.id, "suspended"), className: "text-muted-foreground hover:text-destructive", children: "Suspend" }) })
        ] }, r.id)),
        filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 7, className: "px-4 py-8 text-center text-muted-foreground text-sm", children: "No customers found." }) })
      ] })
    ] }) })
  ] });
}
export {
  AdminCustomers as component
};
