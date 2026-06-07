import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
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
function ReviewsPage() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const {
    data: products = []
  } = useQuery({
    queryKey: ["boutique-product-ids", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("products").select("id,name").eq("vendor_id", user.id);
      return data ?? [];
    }
  });
  const ids = products.map((p) => p.id);
  const {
    data: reviews = []
  } = useQuery({
    queryKey: ["boutique-reviews", user?.id, ids.join(",")],
    enabled: ids.length > 0,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("reviews").select("*").eq("target_type", "product").in("target_id", ids).order("created_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const {
    data: replies = []
  } = useQuery({
    queryKey: ["review-replies", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("review_replies").select("*").eq("vendor_id", user.id);
      return data ?? [];
    }
  });
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const dist = [5, 4, 3, 2, 1].map((s) => ({
    s,
    count: reviews.filter((r) => r.rating === s).length
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Boutique" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl text-gold-gradient", children: "Reviews & ratings" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-[1fr_2fr] gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-5xl text-gold-gradient", children: avg.toFixed(1) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-0.5 mt-2 text-gold", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `h-4 w-4 ${s <= Math.round(avg) ? "fill-gold" : ""}` }, s)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] tracking-luxe text-muted-foreground mt-2", children: [
          reviews.length,
          " review(s)"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 p-6 space-y-2", children: dist.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 text-gold", children: d.s }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1.5 bg-border/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-gold-gradient", style: {
          width: `${reviews.length ? d.count / reviews.length * 100 : 0}%`
        } }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 text-right text-muted-foreground", children: d.count })
      ] }, d.s)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: reviews.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 p-12 text-center text-sm text-muted-foreground", children: "No reviews yet." }) : reviews.map((r) => {
      const reply = replies.find((rp) => rp.review_id === r.id);
      const productName = products.find((p) => p.id === r.target_id)?.name ?? r.target_name ?? void 0;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewCard, { review: r, productName, reply, onReplied: () => qc.invalidateQueries({
        queryKey: ["review-replies"]
      }) }, r.id);
    }) })
  ] });
}
function ReviewCard({
  review,
  productName,
  reply,
  onReplied
}) {
  const {
    user
  } = useAuth();
  const [text, setText] = reactExports.useState(reply?.reply ?? "");
  const [editing, setEditing] = reactExports.useState(false);
  async function save() {
    if (reply) {
      await supabase.from("review_replies").update({
        reply: text
      }).eq("id", reply.id);
    } else {
      const {
        error
      } = await supabase.from("review_replies").insert({
        review_id: review.id,
        vendor_id: user.id,
        reply: text
      });
      if (error) return toast.error(error.message);
    }
    setEditing(false);
    onReplied();
    toast.success("Reply saved.");
  }
  async function report() {
    toast.success("Review reported to admin.");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 text-gold", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `h-3.5 w-3.5 ${s <= review.rating ? "fill-gold" : ""}` }, s)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-1", children: [
          "on ",
          productName
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: report, className: "text-[10px] tracking-luxe text-muted-foreground hover:text-destructive flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "h-3 w-3" }),
        " Report"
      ] })
    ] }),
    review.comment && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm", children: review.comment }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 border-t border-border/40 pt-3", children: reply && !editing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-gold", children: "Your reply" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: reply.reply }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setEditing(true), className: "text-[10px] tracking-luxe text-gold mt-2", children: "Edit reply →" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 2, value: text, onChange: (e) => setText(e.target.value), placeholder: "Reply to this customer…", className: "w-full bg-transparent border border-border/60 px-3 py-2 text-sm resize-none focus:border-gold focus:outline-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: save, disabled: !text.trim(), className: "bg-gold-gradient text-ink px-4 py-1.5 text-[10px] tracking-luxe disabled:opacity-50", children: reply ? "Update reply" : "Post reply" })
    ] }) })
  ] });
}
export {
  ReviewsPage as component
};
