import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { u as useQueryClient, a as useQuery, b as useMutation } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { a2 as LifeBuoy, C as ChevronDown } from "../_libs/lucide-react.mjs";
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
const CATEGORIES = ["orders", "payments", "bookings", "returns", "account"];
const FAQ = [{
  q: "How do I track my order?",
  a: "Open the Order Tracking module from the sidebar to see live status, courier, and ETA."
}, {
  q: "When will I be refunded?",
  a: "Refunds are issued within 5–7 business days after we receive returned items."
}, {
  q: "Can I reschedule a makeup booking?",
  a: "Yes — open the booking from the Bookings module and choose Reschedule, up to 24h before the slot."
}, {
  q: "How do I become a verified buyer?",
  a: "Verify your email and mobile number from My Profile to unlock concierge support."
}];
function SupportPage() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [form, setForm] = reactExports.useState({
    category: "orders",
    subject: "",
    description: ""
  });
  const [openFaq, setOpenFaq] = reactExports.useState(0);
  const {
    data: tickets = []
  } = useQuery({
    queryKey: ["tickets", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("support_tickets").select("*").eq("user_id", user.id).order("created_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const create = useMutation({
    mutationFn: async () => {
      const {
        error
      } = await supabase.from("support_tickets").insert({
        ...form,
        user_id: user.id
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Ticket raised");
      setForm({
        category: "orders",
        subject: "",
        description: ""
      });
      qc.invalidateQueries({
        queryKey: ["tickets"]
      });
    },
    onError: (e) => toast.error(e.message)
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Support Center" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LifeBuoy, { className: "h-4 w-4 text-gold" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg", children: "Raise a support ticket" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
        e.preventDefault();
        create.mutate();
      }, className: "mt-4 grid sm:grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.category, onChange: (e) => setForm({
          ...form,
          category: e.target.value
        }), className: "bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none capitalize", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c, children: c }, c)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, placeholder: "Subject", value: form.subject, onChange: (e) => setForm({
          ...form,
          subject: e.target.value
        }), className: "bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { required: true, rows: 3, placeholder: "Describe the issue", value: form.description, onChange: (e) => setForm({
          ...form,
          description: e.target.value
        }), className: "sm:col-span-2 bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "sm:col-span-2 bg-gold-gradient text-ink px-4 py-2.5 text-xs tracking-luxe w-fit", children: "Submit ticket" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground mb-3", children: "My tickets" }),
      tickets.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 p-6 text-sm text-muted-foreground text-center", children: "No tickets yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 divide-y divide-border/60", children: tickets.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: [
              t.ticket_number,
              " · ",
              t.category
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-sm", children: t.subject })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[10px] tracking-luxe border px-2 py-1 ${t.status === "resolved" || t.status === "closed" ? "text-emerald-400 border-emerald-400/40" : "text-gold border-gold/40"}`, children: t.status.replace("_", " ") })
        ] }),
        t.admin_response && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 bg-gold/5 border border-gold/20 p-3 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-gold mb-1", children: "Support reply" }),
          t.admin_response
        ] })
      ] }, t.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground mb-3", children: "FAQ" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 divide-y divide-border/60", children: FAQ.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setOpenFaq(openFaq === i ? null : i), className: "w-full text-left p-4 hover:bg-gold/5 transition", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: f.q }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: `h-4 w-4 text-gold transition ${openFaq === i ? "rotate-180" : ""}` })
        ] }),
        openFaq === i && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-muted-foreground", children: f.a })
      ] }, i)) })
    ] })
  ] });
}
export {
  SupportPage as component
};
