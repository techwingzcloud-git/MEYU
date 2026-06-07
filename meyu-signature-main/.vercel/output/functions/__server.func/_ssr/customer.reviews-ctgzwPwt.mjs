import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { u as useQueryClient, a as useQuery, b as useMutation } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { o as Star, aj as Trash2 } from "../_libs/lucide-react.mjs";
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
const TARGETS = ["product", "boutique", "artist", "seller"];
function ReviewsPage() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [form, setForm] = reactExports.useState({
    target_type: "product",
    target_id: "",
    target_name: "",
    rating: 5,
    comment: ""
  });
  const {
    data: reviews = []
  } = useQuery({
    queryKey: ["my-reviews", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("reviews").select("*").eq("user_id", user.id).order("created_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const create = useMutation({
    mutationFn: async () => {
      const {
        error
      } = await supabase.from("reviews").insert({
        ...form,
        user_id: user.id
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Review posted");
      setForm({
        target_type: "product",
        target_id: "",
        target_name: "",
        rating: 5,
        comment: ""
      });
      qc.invalidateQueries({
        queryKey: ["my-reviews"]
      });
    },
    onError: (e) => toast.error(e.message)
  });
  const remove = useMutation({
    mutationFn: async (id) => {
      const {
        error
      } = await supabase.from("reviews").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({
      queryKey: ["my-reviews"]
    })
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Reviews & Ratings" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
      e.preventDefault();
      create.mutate();
    }, className: "border border-border/60 p-5 grid sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: "bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none", value: form.target_type, onChange: (e) => setForm({
        ...form,
        target_type: e.target.value
      }), children: TARGETS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: t, className: "capitalize", children: t }, t)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, placeholder: "Item ID / reference", value: form.target_id, onChange: (e) => setForm({
        ...form,
        target_id: e.target.value
      }), className: "bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "Item name (optional)", value: form.target_name, onChange: (e) => setForm({
        ...form,
        target_name: e.target.value
      }), className: "bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none sm:col-span-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 sm:col-span-2", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setForm({
        ...form,
        rating: n
      }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `h-5 w-5 ${n <= form.rating ? "fill-gold text-gold" : "text-muted-foreground"}` }) }, n)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { placeholder: "Your review", value: form.comment, onChange: (e) => setForm({
        ...form,
        comment: e.target.value
      }), rows: 3, className: "sm:col-span-2 bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "sm:col-span-2 bg-gold-gradient text-ink px-4 py-2.5 text-xs tracking-luxe", children: "Post review" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: reviews.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-gold capitalize", children: r.target_type }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg", children: r.target_name || r.target_id }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `h-3.5 w-3.5 ${n <= r.rating ? "fill-gold text-gold" : "text-muted-foreground"}` }, n)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove.mutate(r.id), className: "text-muted-foreground hover:text-destructive", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" }) })
      ] }),
      r.comment && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-foreground/80", children: r.comment })
    ] }, r.id)) })
  ] });
}
export {
  ReviewsPage as component
};
