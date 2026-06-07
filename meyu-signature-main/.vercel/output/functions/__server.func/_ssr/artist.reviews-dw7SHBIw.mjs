import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { o as Star, ae as Flag } from "../_libs/lucide-react.mjs";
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
function Reviews() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [reply, setReply] = reactExports.useState({});
  const {
    data: reviews = []
  } = useQuery({
    queryKey: ["artist-reviews", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("reviews").select("*").eq("target_id", user.id).eq("target_type", "artist").order("created_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  async function sendReply(rid) {
    const body = reply[rid]?.trim();
    if (!body) return;
    await supabase.from("review_replies").insert({
      review_id: rid,
      vendor_id: user.id,
      reply: body
    });
    setReply({
      ...reply,
      [rid]: ""
    });
    toast.success("Reply posted");
    qc.invalidateQueries({
      queryKey: ["artist-reviews"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Reviews & Ratings" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-gold/40 bg-gold/5 p-6 flex items-center justify-between flex-wrap gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "Average rating" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-4xl text-gold-gradient mt-1", children: [
          avg.toFixed(1),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base text-muted-foreground", children: "/ 5" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: Array.from({
        length: 5
      }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `h-6 w-6 ${i < Math.round(avg) ? "fill-gold text-gold" : "text-border"}` }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: [
        reviews.length,
        " reviews"
      ] })
    ] }),
    reviews.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground border border-border/40 p-12 text-center", children: "No reviews yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: reviews.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: Array.from({
          length: 5
        }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `h-4 w-4 ${i < r.rating ? "fill-gold text-gold" : "text-border"}` }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => toast.success("Reported"), className: "text-[10px] tracking-luxe text-muted-foreground hover:text-destructive flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "h-3 w-3" }),
          " Report"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm", children: r.comment }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: reply[r.id] ?? "", onChange: (e) => setReply({
          ...reply,
          [r.id]: e.target.value
        }), placeholder: "Write a reply…", className: "flex-1 bg-background border border-border/60 px-3 py-2 text-xs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => sendReply(r.id), className: "text-xs tracking-luxe border border-gold text-gold px-4 hover:bg-gold/5", children: "Reply" })
      ] })
    ] }, r.id)) })
  ] });
}
export {
  Reviews as component
};
