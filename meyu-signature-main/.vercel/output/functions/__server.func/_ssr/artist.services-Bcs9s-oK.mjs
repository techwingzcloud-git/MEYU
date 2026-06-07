import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { n as Plus, ah as Pencil, aw as Power, aj as Trash2 } from "../_libs/lucide-react.mjs";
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
const EMPTY = {
  name: "",
  category: "Bridal",
  description: "",
  price: 0,
  duration_minutes: 60,
  artists_count: 1,
  travel_charges: 0,
  included: [],
  status: "active"
};
function Services() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [editing, setEditing] = reactExports.useState(null);
  const {
    data: packages = []
  } = useQuery({
    queryKey: ["service-packages", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("service_packages").select("*").eq("artist_id", user.id).order("created_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  async function save() {
    if (!editing) return;
    const payload = {
      ...editing,
      artist_id: user.id
    };
    const op = editing.id ? supabase.from("service_packages").update(payload).eq("id", editing.id) : supabase.from("service_packages").insert(payload);
    const {
      error
    } = await op;
    if (error) return toast.error(error.message);
    toast.success("Saved");
    setEditing(null);
    qc.invalidateQueries({
      queryKey: ["service-packages"]
    });
  }
  async function remove(id) {
    if (!confirm("Delete this package?")) return;
    await supabase.from("service_packages").delete().eq("id", id);
    qc.invalidateQueries({
      queryKey: ["service-packages"]
    });
  }
  async function toggle(p) {
    await supabase.from("service_packages").update({
      status: p.status === "active" ? "inactive" : "active"
    }).eq("id", p.id);
    qc.invalidateQueries({
      queryKey: ["service-packages"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Service Packages" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setEditing({
        ...EMPTY
      }), className: "bg-gold-gradient text-background px-4 py-2 text-xs tracking-luxe flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        " Add package"
      ] })
    ] }),
    packages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground border border-border/40 p-12 text-center", children: "No service packages yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-4", children: packages.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5 flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-gold", children: p.category }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg mt-1", children: p.name })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[10px] tracking-luxe px-2 py-1 border ${p.status === "active" ? "text-emerald-400 border-emerald-400/40" : "text-muted-foreground border-border/60"}`, children: p.status })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2 flex-1", children: p.description }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 grid grid-cols-2 gap-2 text-[10px] tracking-luxe text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          "Price ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-gold text-sm", children: [
            "₹",
            Number(p.price).toLocaleString()
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          "Duration ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-foreground text-sm", children: [
            p.duration_minutes,
            "m"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setEditing(p), className: "text-[10px] tracking-luxe border border-border/60 px-3 py-1.5 flex items-center gap-1 hover:border-gold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3 w-3" }),
          " Edit"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => toggle(p), className: "text-[10px] tracking-luxe border border-border/60 px-3 py-1.5 flex items-center gap-1 hover:border-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Power, { className: "h-3 w-3" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(p.id), className: "text-[10px] tracking-luxe border border-border/60 px-3 py-1.5 flex items-center gap-1 hover:border-destructive", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }) })
      ] })
    ] }, p.id)) }),
    editing && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-background/90 z-50 flex items-center justify-center p-4", onClick: () => setEditing(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background border border-gold/40 p-6 max-w-2xl w-full max-h-[90vh] overflow-auto", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-2xl text-gold-gradient mb-4", children: [
        editing.id ? "Edit" : "New",
        " Package"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Inp, { label: "Name", v: editing.name, on: (v) => setEditing({
          ...editing,
          name: v
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Inp, { label: "Category", v: editing.category, on: (v) => setEditing({
          ...editing,
          category: v
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Inp, { label: "Price (₹)", type: "number", v: String(editing.price), on: (v) => setEditing({
          ...editing,
          price: Number(v) || 0
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Inp, { label: "Duration (min)", type: "number", v: String(editing.duration_minutes), on: (v) => setEditing({
          ...editing,
          duration_minutes: Number(v) || 0
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Inp, { label: "Number of artists", type: "number", v: String(editing.artists_count), on: (v) => setEditing({
          ...editing,
          artists_count: Number(v) || 1
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Inp, { label: "Travel charges (₹)", type: "number", v: String(editing.travel_charges), on: (v) => setEditing({
          ...editing,
          travel_charges: Number(v) || 0
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: "mt-2 w-full bg-background border border-border/60 p-3 text-sm", value: editing.description, onChange: (e) => setEditing({
          ...editing,
          description: e.target.value
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "Included services (comma separated)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "mt-2 w-full bg-background border border-border/60 px-3 py-2 text-sm", value: editing.included.join(", "), onChange: (e) => setEditing({
          ...editing,
          included: e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex gap-3 justify-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setEditing(null), className: "text-xs tracking-luxe text-muted-foreground px-4 py-2", children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: save, className: "bg-gold-gradient text-background text-xs tracking-luxe px-6 py-2", children: "Save" })
      ] })
    ] }) })
  ] });
}
function Inp({
  label,
  v,
  on,
  type = "text"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-luxe text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, className: "mt-2 w-full bg-background border border-border/60 px-3 py-2 text-sm", value: v, onChange: (e) => on(e.target.value) })
  ] });
}
export {
  Services as component
};
