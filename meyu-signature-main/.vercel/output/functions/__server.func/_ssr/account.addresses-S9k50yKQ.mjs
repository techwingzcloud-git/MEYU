import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { k as MapPin, aj as Trash2 } from "../_libs/lucide-react.mjs";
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
function AddressesPage() {
  const {
    user
  } = useAuth();
  const [form, setForm] = reactExports.useState({
    full_name: "",
    mobile: "",
    address_line: "",
    city: "",
    state: "",
    pincode: ""
  });
  const {
    data: addresses = [],
    refetch
  } = useQuery({
    queryKey: ["addresses", user?.id],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("addresses").select("*").order("is_default", {
        ascending: false
      });
      return data || [];
    }
  });
  async function add(e) {
    e.preventDefault();
    const {
      error
    } = await supabase.from("addresses").insert({
      user_id: user.id,
      ...form,
      is_default: addresses.length === 0
    });
    if (error) {
      toast.error(error.message);
      return;
    }
    setForm({
      full_name: "",
      mobile: "",
      address_line: "",
      city: "",
      state: "",
      pincode: ""
    });
    refetch();
    toast.success("Address saved");
  }
  async function remove(id) {
    await supabase.from("addresses").delete().eq("id", id);
    refetch();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Account" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 font-display text-4xl md:text-5xl", children: "Addresses" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid lg:grid-cols-2 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: addresses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-sm", children: "No addresses saved." }) : addresses.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5 flex justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 text-gold" }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: a.full_name }),
            " · ",
            a.mobile
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground mt-1", children: [
            a.address_line,
            ", ",
            a.city,
            ", ",
            a.state,
            " - ",
            a.pincode
          ] }),
          a.is_default && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-luxe text-gold mt-2 inline-block", children: "Default" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(a.id), className: "text-muted-foreground hover:text-destructive", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" }) })
      ] }, a.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: add, className: "border border-border/60 p-6 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl mb-2", children: "Add address" }),
        ["full_name", "mobile", "address_line", "city", "state", "pincode"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, placeholder: k.replace("_", " "), value: form[k], onChange: (e) => setForm({
          ...form,
          [k]: e.target.value
        }), className: "w-full bg-transparent border border-border px-3 py-2 focus:outline-none focus:border-gold text-sm" }, k)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "w-full bg-gold-gradient py-2.5 text-xs tracking-luxe text-ink", children: "Save" })
      ] })
    ] })
  ] });
}
export {
  AddressesPage as component
};
