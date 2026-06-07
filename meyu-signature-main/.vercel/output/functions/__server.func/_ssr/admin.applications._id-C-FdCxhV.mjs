import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { g as useParams, e as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useQueryClient, a as useQuery, b as useMutation } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { ap as ChevronLeft, _ as CircleCheck, ac as TriangleAlert, $ as CircleX, aA as Pause } from "../_libs/lucide-react.mjs";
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
import "../_libs/zod.mjs";
function ApplicationDetail() {
  const {
    id
  } = useParams({
    from: "/_authenticated/admin/applications/$id"
  });
  useNavigate();
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const {
    data: app,
    isLoading
  } = useQuery({
    queryKey: ["application", id],
    queryFn: async () => {
      const {
        data,
        error
      } = await supabase.from("vendor_applications").select("*").eq("id", id).single();
      if (error) throw error;
      return data;
    }
  });
  const {
    data: docUrls = []
  } = useQuery({
    queryKey: ["app-docs", app?.id],
    enabled: !!app && (app.document_urls?.length ?? 0) > 0,
    queryFn: async () => {
      const paths = app.document_urls ?? [];
      const out = [];
      for (const path of paths) {
        const {
          data
        } = await supabase.storage.from("kyc-documents").createSignedUrl(path, 3600);
        if (data?.signedUrl) out.push({
          path,
          url: data.signedUrl
        });
      }
      return out;
    }
  });
  const {
    data: portfolioUrls = []
  } = useQuery({
    queryKey: ["app-portfolio", app?.id],
    enabled: !!app && (app.portfolio_urls?.length ?? 0) > 0,
    queryFn: async () => {
      const paths = app.portfolio_urls ?? [];
      const out = [];
      for (const path of paths) {
        const {
          data
        } = await supabase.storage.from("kyc-documents").createSignedUrl(path, 3600);
        if (data?.signedUrl) out.push({
          path,
          url: data.signedUrl
        });
      }
      return out;
    }
  });
  const action = useMutation({
    mutationFn: async (patch) => {
      const {
        error
      } = await supabase.from("vendor_applications").update({
        status: patch.status,
        rejection_reason: patch.rejection_reason ?? null,
        admin_notes: patch.admin_notes ?? null,
        reviewed_at: (/* @__PURE__ */ new Date()).toISOString(),
        reviewed_by: user?.id
      }).eq("id", id);
      if (error) throw error;
      if (patch.grant_role && app) {
        await supabase.from("user_roles").insert({
          user_id: app.user_id,
          role: patch.grant_role
        });
      }
    },
    onSuccess: () => {
      qc.invalidateQueries();
      toast.success("Application updated.");
    },
    onError: (e) => toast.error(e.message)
  });
  const [reason, setReason] = reactExports.useState("");
  const [notes, setNotes] = reactExports.useState("");
  if (isLoading || !app) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "Loading…" });
  }
  const bank = app.bank_details ?? {};
  const social = app.social_links ?? {};
  const isFinal = app.status === "approved" || app.status === "rejected";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/admin/applications", className: "flex items-center gap-1 text-xs tracking-luxe text-muted-foreground hover:text-gold", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" }),
      " Back to applications"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between flex-wrap gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs tracking-luxe text-gold capitalize", children: [
          app.role,
          " application"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-1 font-display text-4xl text-gold-gradient", children: app.business_name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 text-xs text-muted-foreground", children: [
          "Submitted ",
          new Date(app.submitted_at).toLocaleString()
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-luxe border border-gold/40 text-gold px-3 py-1.5 capitalize", children: app.status.replace(/_/g, " ") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { title: "Applicant", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Full name", value: app.full_name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Email", value: app.email }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Phone", value: app.phone }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "City", value: app.city }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Address", value: app.address }),
        app.description && /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "About", value: app.description })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { title: "KYC verification", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Aadhaar", value: app.aadhaar, mono: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "PAN", value: app.pan, mono: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "GST", value: app.gst || "—", mono: true })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { title: "Bank details", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Holder", value: bank.holder_name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Account", value: bank.account_number, mono: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "IFSC", value: bank.ifsc, mono: true })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { title: "Online presence", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Instagram", value: social.instagram || "—" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Website", value: social.website || "—" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { title: "Documents", full: true, children: docUrls.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "No documents uploaded." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: docUrls.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: d.url, target: "_blank", rel: "noreferrer", className: "text-xs tracking-luxe text-gold hover:underline", children: [
        "📄 ",
        d.path.split("/").pop(),
        " ↗"
      ] }) }, d.path)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { title: "Portfolio / store images", full: true, children: portfolioUrls.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "No images uploaded." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3", children: portfolioUrls.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: d.url, target: "_blank", rel: "noreferrer", className: "block aspect-square overflow-hidden border border-border/60 hover:border-gold transition", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: d.url, alt: d.path.split("/").pop(), className: "h-full w-full object-cover" }) }, d.path)) }) })
    ] }),
    !isFinal && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-gold/40 bg-gold/5 p-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Admin actions" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: "Internal notes (optional)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: notes, onChange: (e) => setNotes(e.target.value), rows: 2, className: "w-full bg-transparent border border-border/60 px-3 py-2 text-sm focus:border-gold focus:outline-none" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: "Rejection reason (required to reject)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: reason, onChange: (e) => setReason(e.target.value), rows: 2, placeholder: "e.g. Document quality insufficient, please re-submit clearer scans.", className: "w-full bg-transparent border border-border/60 px-3 py-2 text-sm focus:border-gold focus:outline-none" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => action.mutate({
          status: "approved",
          admin_notes: notes,
          grant_role: app.role
        }), disabled: action.isPending, className: "flex items-center gap-2 bg-gold-gradient text-ink px-5 py-2.5 text-xs tracking-luxe hover:opacity-90", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
          " Approve"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => action.mutate({
          status: "under_verification",
          admin_notes: notes
        }), disabled: action.isPending, className: "flex items-center gap-2 border border-gold/40 text-gold px-5 py-2.5 text-xs tracking-luxe hover:bg-gold/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4" }),
          " Request more info"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
          if (!reason.trim()) return toast.error("Please provide a rejection reason.");
          action.mutate({
            status: "rejected",
            rejection_reason: reason,
            admin_notes: notes
          });
        }, disabled: action.isPending, className: "flex items-center gap-2 border border-destructive/60 text-destructive px-5 py-2.5 text-xs tracking-luxe hover:bg-destructive/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4" }),
          " Reject"
        ] })
      ] })
    ] }),
    isFinal && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6 flex flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => action.mutate({
        status: "suspended",
        admin_notes: notes
      }), className: "flex items-center gap-2 border border-destructive/60 text-destructive px-5 py-2.5 text-xs tracking-luxe hover:bg-destructive/10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-4 w-4" }),
        " Suspend"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => action.mutate({
        status: "approved",
        grant_role: app.role
      }), className: "flex items-center gap-2 border border-gold/40 text-gold px-5 py-2.5 text-xs tracking-luxe hover:bg-gold/10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
        " Reactivate"
      ] })
    ] })
  ] });
}
function Card({
  title,
  children,
  full
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `border border-border/60 p-6 ${full ? "lg:col-span-2" : ""}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold mb-4", children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children })
  ] });
}
function Row({
  label,
  value,
  mono
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[120px_1fr] gap-3 text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground pt-0.5", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: mono ? "font-mono text-xs" : "", children: value || "—" })
  ] });
}
export {
  ApplicationDetail as component
};
