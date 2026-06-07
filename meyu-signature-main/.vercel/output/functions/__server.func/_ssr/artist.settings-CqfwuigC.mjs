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
function Settings() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [pw, setPw] = reactExports.useState("");
  const [notify, setNotify] = reactExports.useState({
    booking: true,
    payment: true,
    marketing: false
  });
  const {
    data: app
  } = useQuery({
    queryKey: ["artist-bank", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("vendor_applications").select("bank_details").eq("user_id", user.id).eq("role", "artist").maybeSingle();
      return data;
    }
  });
  const bank = app?.bank_details ?? {};
  const [bankForm, setBankForm] = reactExports.useState({
    account_name: bank.account_name ?? "",
    account_number: bank.account_number ?? "",
    ifsc: bank.ifsc ?? "",
    bank_name: bank.bank_name ?? ""
  });
  async function changePassword() {
    if (pw.length < 6) return toast.error("Password too short");
    const {
      error
    } = await supabase.auth.updateUser({
      password: pw
    });
    if (error) return toast.error(error.message);
    toast.success("Password updated");
    setPw("");
  }
  async function saveBank() {
    const {
      error
    } = await supabase.from("vendor_applications").update({
      bank_details: bankForm
    }).eq("user_id", user.id).eq("role", "artist");
    if (error) return toast.error(error.message);
    toast.success("Bank details saved");
    qc.invalidateQueries({
      queryKey: ["artist-bank"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Settings" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Change Password", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 max-w-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", placeholder: "New password", className: "flex-1 bg-background border border-border/60 px-3 py-2 text-sm", value: pw, onChange: (e) => setPw(e.target.value) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: changePassword, className: "bg-gold-gradient text-background px-4 text-xs tracking-luxe", children: "Update" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Bank / Payment Settings", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Inp, { label: "Account holder", v: bankForm.account_name, on: (v) => setBankForm({
          ...bankForm,
          account_name: v
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Inp, { label: "Account number", v: bankForm.account_number, on: (v) => setBankForm({
          ...bankForm,
          account_number: v
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Inp, { label: "IFSC", v: bankForm.ifsc, on: (v) => setBankForm({
          ...bankForm,
          ifsc: v
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Inp, { label: "Bank name", v: bankForm.bank_name, on: (v) => setBankForm({
          ...bankForm,
          bank_name: v
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: saveBank, className: "mt-3 bg-gold-gradient text-background px-6 py-2 text-xs tracking-luxe", children: "Save Bank Details" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Notification Preferences", children: [["booking", "Booking updates"], ["payment", "Payment alerts"], ["marketing", "Marketing & tips"]].map(([k, l]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-3 text-sm py-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: notify[k], onChange: (e) => setNotify({
        ...notify,
        [k]: e.target.checked
      }) }),
      l
    ] }, k)) })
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
function Inp({
  label,
  v,
  on
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-luxe text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "mt-2 w-full bg-background border border-border/60 px-3 py-2 text-sm", value: v, onChange: (e) => on(e.target.value) })
  ] });
}
export {
  Settings as component
};
