import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { u as useQueryClient, a as useQuery, b as useMutation } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { n as Plus, k as MapPin, o as Star, ah as Pencil, aj as Trash2 } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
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
const EMPTY = {
  full_name: "",
  mobile: "",
  address_line: "",
  city: "",
  state: "",
  pincode: "",
  is_default: false
};
function AddressesPage() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [editing, setEditing] = reactExports.useState(null);
  const {
    data: addresses = []
  } = useQuery({
    queryKey: ["addresses", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("addresses").select("*").eq("user_id", user.id).order("is_default", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const save = useMutation({
    mutationFn: async (a) => {
      if (a.id) {
        const {
          error
        } = await supabase.from("addresses").update(a).eq("id", a.id);
        if (error) throw error;
      } else {
        const {
          error
        } = await supabase.from("addresses").insert({
          ...a,
          user_id: user.id
        });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      toast.success("Saved");
      setEditing(null);
      qc.invalidateQueries({
        queryKey: ["addresses"]
      });
    },
    onError: (e) => toast.error(e.message)
  });
  const setDefault = useMutation({
    mutationFn: async (id) => {
      const {
        error
      } = await supabase.from("addresses").update({
        is_default: true
      }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({
      queryKey: ["addresses"]
    })
  });
  const remove = useMutation({
    mutationFn: async (id) => {
      const {
        error
      } = await supabase.from("addresses").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Removed");
      qc.invalidateQueries({
        queryKey: ["addresses"]
      });
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Addresses" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setEditing({
        ...EMPTY
      }), className: "bg-gold-gradient text-ink px-4 py-2 text-xs tracking-luxe inline-flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
        " Add address"
      ] })
    ] }),
    editing && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
      e.preventDefault();
      save.mutate(editing);
    }, className: "border border-gold/40 p-5 grid sm:grid-cols-2 gap-3", children: [
      ["full_name", "mobile", "address_line", "city", "state", "pincode"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: editing[k], placeholder: k.replace("_", " "), onChange: (e) => setEditing({
        ...editing,
        [k]: e.target.value
      }), className: "bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none capitalize" }, k)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: editing.is_default, onChange: (e) => setEditing({
          ...editing,
          is_default: e.target.checked
        }) }),
        "Set as default"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "bg-gold-gradient text-ink px-4 py-2 text-xs tracking-luxe", children: "Save" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setEditing(null), className: "border border-border/60 px-4 py-2 text-xs tracking-luxe", children: "Cancel" })
      ] })
    ] }),
    addresses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-10 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-8 w-8 text-gold mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "No addresses saved yet." })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-3", children: addresses.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `border p-5 ${a.is_default ? "border-gold/60" : "border-border/60"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg", children: a.full_name }),
        a.is_default && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] tracking-luxe text-gold inline-flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3 w-3" }),
          " Default"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-xs text-muted-foreground", children: a.mobile }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-sm", children: a.address_line }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm", children: [
        a.city,
        ", ",
        a.state,
        " ",
        a.pincode
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-2 text-[10px] tracking-luxe", children: [
        !a.is_default && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setDefault.mutate(a.id), className: "border border-border/60 px-3 py-1.5 hover:border-gold", children: "Make default" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setEditing(a), className: "border border-border/60 px-3 py-1.5 hover:border-gold inline-flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3 w-3" }),
          " Edit"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => confirm("Delete address?") && remove.mutate(a.id), className: "border border-destructive/40 text-destructive px-3 py-1.5 inline-flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }),
          " Delete"
        ] })
      ] })
    ] }, a.id)) })
  ] });
}
export {
  AddressesPage as component
};
