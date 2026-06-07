import { j as jsxRuntimeExports } from "../_libs/react.mjs";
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
const SECTIONS = [{
  key: "general",
  label: "General"
}, {
  key: "payment",
  label: "Payment Gateways"
}, {
  key: "email",
  label: "Email"
}, {
  key: "sms",
  label: "SMS"
}, {
  key: "security",
  label: "Security"
}];
function AdminSettings() {
  const qc = useQueryClient();
  const {
    data: rows = []
  } = useQuery({
    queryKey: ["admin-settings"],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("platform_settings").select("*");
      return data ?? [];
    }
  });
  async function save(key, value) {
    let parsed;
    try {
      parsed = JSON.parse(value);
    } catch {
      return toast.error("Invalid JSON");
    }
    const {
      error
    } = await supabase.from("platform_settings").upsert({
      key,
      value: parsed
    });
    if (error) return toast.error(error.message);
    toast.success("Saved");
    qc.invalidateQueries({
      queryKey: ["admin-settings"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-gold-gradient", children: "System settings" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: SECTIONS.map((s) => {
      const row = rows.find((r) => r.key === s.key);
      const initial = JSON.stringify(row?.value ?? {}, null, 2);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        save(s.key, String(fd.get("value")));
      }, className: "border border-border/60 p-5 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg", children: s.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { name: "value", defaultValue: initial, rows: 6, className: "w-full bg-background border border-border/60 px-3 py-2 text-xs font-mono" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "bg-gold-gradient text-ink text-xs tracking-luxe px-4 py-1.5", children: "Save" })
      ] }, s.key);
    }) })
  ] });
}
export {
  AdminSettings as component
};
