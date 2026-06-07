import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { ay as Send } from "../_libs/lucide-react.mjs";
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
function AdminNotificationsPage() {
  const qc = useQueryClient();
  const [audience, setAudience] = reactExports.useState("customer");
  const [title, setTitle] = reactExports.useState("");
  const [body, setBody] = reactExports.useState("");
  const [sending, setSending] = reactExports.useState(false);
  async function send(e) {
    e.preventDefault();
    setSending(true);
    const {
      data: roles
    } = await supabase.from("user_roles").select("user_id").eq("role", audience);
    if (!roles?.length) {
      toast.error("No users in audience");
      setSending(false);
      return;
    }
    const rows = roles.map((r) => ({
      user_id: r.user_id,
      title,
      body,
      type: "admin",
      target_role: audience
    }));
    const {
      error
    } = await supabase.from("notifications").insert(rows);
    setSending(false);
    if (error) return toast.error(error.message);
    toast.success(`Sent to ${rows.length} ${audience}s.`);
    setTitle("");
    setBody("");
    qc.invalidateQueries({
      queryKey: ["notifications"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 max-w-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-gold-gradient", children: "Broadcast notifications" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Send in-app announcements. Email and SMS providers are configurable under System Settings." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: send, className: "space-y-4 border border-border/60 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "Audience" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: audience, onChange: (e) => setAudience(e.target.value), className: "w-full bg-background border border-border/60 px-3 py-2 text-sm mt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "customer", children: "Customers" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "boutique", children: "Boutiques" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "artist", children: "Makeup Artists" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "seller", children: "Store Sellers" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "Title" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: title, onChange: (e) => setTitle(e.target.value), className: "w-full bg-background border border-border/60 px-3 py-2 text-sm mt-1" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "Message" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { required: true, value: body, onChange: (e) => setBody(e.target.value), rows: 4, className: "w-full bg-background border border-border/60 px-3 py-2 text-sm mt-1" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { disabled: sending, className: "bg-gold-gradient text-ink text-xs tracking-luxe flex items-center gap-2 px-5 py-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" }),
        " ",
        sending ? "Sending…" : "Send broadcast"
      ] })
    ] })
  ] });
}
export {
  AdminNotificationsPage as component
};
