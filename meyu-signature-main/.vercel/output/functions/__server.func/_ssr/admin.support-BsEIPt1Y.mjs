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
function AdminSupport() {
  const qc = useQueryClient();
  const [filter, setFilter] = reactExports.useState("all");
  const {
    data: rows = []
  } = useQuery({
    queryKey: ["admin-support"],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("support_tickets").select("*").order("created_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  async function reply(id) {
    const message = prompt("Reply:");
    if (!message) return;
    const {
      error
    } = await supabase.from("support_tickets").update({
      admin_response: message,
      status: "resolved"
    }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Reply sent");
    qc.invalidateQueries({
      queryKey: ["admin-support"]
    });
  }
  async function close(id) {
    await supabase.from("support_tickets").update({
      status: "closed"
    }).eq("id", id);
    qc.invalidateQueries({
      queryKey: ["admin-support"]
    });
  }
  const filtered = filter === "all" ? rows : rows.filter((r) => r.status === filter);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-gold-gradient", children: "Support tickets" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 text-xs tracking-luxe", children: ["all", "open", "in_progress", "resolved", "closed"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(s), className: `px-3 py-1.5 border ${filter === s ? "border-gold text-gold" : "border-border/60 text-muted-foreground"}`, children: s.replace("_", " ") }, s)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 divide-y divide-border/60", children: [
      filtered.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display", children: t.subject }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: [
              t.ticket_number,
              " · ",
              t.category,
              " · ",
              new Date(t.created_at).toLocaleDateString(),
              " ·",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold uppercase", children: t.status })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 text-xs", children: [
            t.status !== "closed" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => reply(t.id), className: "text-gold", children: "Reply" }),
            t.status !== "closed" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => close(t.id), className: "text-muted-foreground", children: "Close" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-sm whitespace-pre-wrap", children: t.description }),
        t.admin_response && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 border-l-2 border-gold pl-3 text-sm text-muted-foreground whitespace-pre-wrap", children: t.admin_response })
      ] }, t.id)),
      filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-8 text-center text-sm text-muted-foreground", children: "No tickets." })
    ] })
  ] });
}
export {
  AdminSupport as component
};
