import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { n as Plus, aj as Trash2 } from "../_libs/lucide-react.mjs";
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
function AdminBanners() {
  const qc = useQueryClient();
  const [form, setForm] = reactExports.useState({
    title: "",
    subtitle: "",
    image_url: "",
    link_url: "",
    placement: "hero",
    starts_at: "",
    ends_at: ""
  });
  const {
    data: rows = []
  } = useQuery({
    queryKey: ["admin-banners"],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("banners").select("*").order("sort_order");
      return data ?? [];
    }
  });
  async function add(e) {
    e.preventDefault();
    const {
      error
    } = await supabase.from("banners").insert({
      title: form.title,
      subtitle: form.subtitle || null,
      image_url: form.image_url,
      link_url: form.link_url || null,
      placement: form.placement,
      starts_at: form.starts_at || null,
      ends_at: form.ends_at || null
    });
    if (error) return toast.error(error.message);
    setForm({
      title: "",
      subtitle: "",
      image_url: "",
      link_url: "",
      placement: "hero",
      starts_at: "",
      ends_at: ""
    });
    toast.success("Banner created.");
    qc.invalidateQueries({
      queryKey: ["admin-banners"]
    });
  }
  async function toggle(id, active) {
    await supabase.from("banners").update({
      active: !active
    }).eq("id", id);
    qc.invalidateQueries({
      queryKey: ["admin-banners"]
    });
  }
  async function remove(id) {
    if (!confirm("Delete banner?")) return;
    await supabase.from("banners").delete().eq("id", id);
    qc.invalidateQueries({
      queryKey: ["admin-banners"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-gold-gradient", children: "Banners" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: add, className: "grid sm:grid-cols-2 gap-3 border border-border/60 p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: form.title, onChange: (e) => setForm({
        ...form,
        title: e.target.value
      }), placeholder: "Title", className: "bg-background border border-border/60 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.subtitle, onChange: (e) => setForm({
        ...form,
        subtitle: e.target.value
      }), placeholder: "Subtitle", className: "bg-background border border-border/60 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: form.image_url, onChange: (e) => setForm({
        ...form,
        image_url: e.target.value
      }), placeholder: "Image URL", className: "bg-background border border-border/60 px-3 py-2 text-sm sm:col-span-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.link_url, onChange: (e) => setForm({
        ...form,
        link_url: e.target.value
      }), placeholder: "Link URL", className: "bg-background border border-border/60 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: form.placement, onChange: (e) => setForm({
        ...form,
        placement: e.target.value
      }), className: "bg-background border border-border/60 px-3 py-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "hero", children: "Hero" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "promo", children: "Promo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "category", children: "Category" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: form.starts_at, onChange: (e) => setForm({
        ...form,
        starts_at: e.target.value
      }), className: "bg-background border border-border/60 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: form.ends_at, onChange: (e) => setForm({
        ...form,
        ends_at: e.target.value
      }), className: "bg-background border border-border/60 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "bg-gold-gradient text-ink text-xs tracking-luxe flex items-center justify-center gap-2 px-4 py-2 sm:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        " Add banner"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4", children: [
      rows.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[16/9] bg-muted", children: b.image_url && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: b.image_url, alt: "", className: "w-full h-full object-cover" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display", children: b.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground uppercase", children: b.placement }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex justify-between text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => toggle(b.id, b.active), className: b.active ? "text-gold" : "text-muted-foreground", children: b.active ? "Active" : "Inactive" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => remove(b.id), className: "text-destructive flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }),
              "Delete"
            ] })
          ] })
        ] })
      ] }, b.id)),
      rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 p-8 text-center text-sm text-muted-foreground sm:col-span-2 lg:col-span-3", children: "No banners yet." })
    ] })
  ] });
}
export {
  AdminBanners as component
};
