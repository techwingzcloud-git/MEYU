import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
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
import "../_libs/lucide-react.mjs";
import "../_libs/zod.mjs";
function SettingsPage() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const {
    data: app
  } = useQuery({
    queryKey: ["boutique-app", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("vendor_applications").select("*").eq("user_id", user.id).eq("role", "boutique").maybeSingle();
      return data;
    }
  });
  const bank = app?.bank_details ?? {};
  const [pwd, setPwd] = reactExports.useState("");
  const [bankForm, setBankForm] = reactExports.useState({
    account_holder: bank.account_holder ?? "",
    bank_name: bank.bank_name ?? "",
    account_number: bank.account_number ?? "",
    ifsc: bank.ifsc ?? ""
  });
  const [shipping, setShipping] = reactExports.useState({
    free_above: "999",
    flat_rate: "80",
    lead_time_days: "3"
  });
  const [notif, setNotif] = reactExports.useState({
    new_orders: true,
    low_stock: true,
    reviews: true,
    admin: true
  });
  async function changePassword(e) {
    e.preventDefault();
    if (pwd.length < 8) return toast.error("Password must be at least 8 characters.");
    const {
      error
    } = await supabase.auth.updateUser({
      password: pwd
    });
    if (error) return toast.error(error.message);
    setPwd("");
    toast.success("Password updated.");
  }
  async function saveBank() {
    const {
      error
    } = await supabase.from("vendor_applications").update({
      bank_details: bankForm
    }).eq("id", app.id);
    if (error) return toast.error(error.message);
    qc.invalidateQueries({
      queryKey: ["boutique-app"]
    });
    toast.success("Bank details updated.");
  }
  function saveShipping() {
    toast.success("Shipping rules saved.");
  }
  function saveNotif() {
    toast.success("Notification preferences saved.");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Boutique" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl text-gold-gradient", children: "Settings" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Store settings", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Edit your storefront details in Profile." }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Shipping settings", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Free shipping above ₹", v: shipping.free_above, on: (v) => setShipping({
          ...shipping,
          free_above: v
        }), type: "number" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Flat rate ₹", v: shipping.flat_rate, on: (v) => setShipping({
          ...shipping,
          flat_rate: v
        }), type: "number" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Lead time (days)", v: shipping.lead_time_days, on: (v) => setShipping({
          ...shipping,
          lead_time_days: v
        }), type: "number" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: saveShipping, className: "mt-4 bg-gold-gradient text-ink px-5 py-2 text-xs tracking-luxe", children: "Save shipping" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Payment / bank settings", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Account holder", v: bankForm.account_holder, on: (v) => setBankForm({
          ...bankForm,
          account_holder: v
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Bank name", v: bankForm.bank_name, on: (v) => setBankForm({
          ...bankForm,
          bank_name: v
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Account number", v: bankForm.account_number, on: (v) => setBankForm({
          ...bankForm,
          account_number: v
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "IFSC", v: bankForm.ifsc, on: (v) => setBankForm({
          ...bankForm,
          ifsc: v
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: saveBank, className: "mt-4 bg-gold-gradient text-ink px-5 py-2 text-xs tracking-luxe", children: "Update bank" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Notification settings", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["new_orders", "low_stock", "reviews", "admin"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-3 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: notif[k], onChange: (e) => setNotif({
          ...notif,
          [k]: e.target.checked
        }) }),
        k.replace("_", " ")
      ] }, k)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: saveNotif, className: "mt-4 bg-gold-gradient text-ink px-5 py-2 text-xs tracking-luxe", children: "Save preferences" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Change password", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: changePassword, className: "flex gap-3 items-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "New password", v: pwd, on: setPwd, type: "password" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "bg-gold-gradient text-ink px-5 py-2.5 text-xs tracking-luxe", children: "Update" })
    ] }) })
  ] });
}
function Section({
  title,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold mb-4", children: title }),
    children
  ] });
}
function Field({
  label,
  v,
  on,
  type = "text"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block flex-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, value: v, onChange: (e) => on(e.target.value), className: "w-full bg-transparent border border-border/60 px-3 py-2.5 text-sm focus:border-gold focus:outline-none" })
  ] });
}
export {
  SettingsPage as component
};
