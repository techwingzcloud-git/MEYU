import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import "../_libs/sonner.mjs";
import { Q as Bell, j as Check } from "../_libs/lucide-react.mjs";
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
function Notifications() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const {
    data: notifs = []
  } = useQuery({
    queryKey: ["artist-notifications", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("notifications").select("*").eq("user_id", user.id).order("created_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  async function markRead(id) {
    await supabase.from("notifications").update({
      read: true
    }).eq("id", id);
    qc.invalidateQueries({
      queryKey: ["artist-notifications"]
    });
  }
  async function markAll() {
    await supabase.from("notifications").update({
      read: true
    }).eq("user_id", user.id).eq("read", false);
    qc.invalidateQueries({
      queryKey: ["artist-notifications"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Notifications" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: markAll, className: "text-[10px] tracking-luxe border border-gold text-gold px-3 py-1.5 hover:bg-gold/5", children: "Mark all read" })
    ] }),
    notifs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground border border-border/40 p-12 text-center", children: "No notifications." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: notifs.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `border p-4 flex items-start gap-3 ${n.read ? "border-border/40 opacity-60" : "border-gold/40 bg-gold/5"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-4 w-4 text-gold mt-1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-sm", children: n.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: n.body }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mt-2", children: new Date(n.created_at).toLocaleString() })
      ] }),
      !n.read && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => markRead(n.id), className: "text-gold hover:bg-gold/10 p-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) })
    ] }, n.id)) })
  ] });
}
export {
  Notifications as component
};
