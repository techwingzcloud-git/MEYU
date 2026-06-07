import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { g as useParams, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useQueryClient, a as useQuery, b as useMutation } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { s as scoreApplication, b as bandClass } from "./application-score-9GVohJcH.mjs";
import { f as ShieldCheck, ap as ChevronLeft, U as User, r as Building2, a6 as FileText, l as CreditCard, a8 as Image, az as MessageSquareWarning, _ as CircleCheck, ac as TriangleAlert, $ as CircleX, aA as Pause } from "../_libs/lucide-react.mjs";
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
function AnalysisPage() {
  const {
    id
  } = useParams({
    from: "/_authenticated/group-admin/applications/$id"
  });
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const {
    data: app,
    isLoading
  } = useQuery({
    queryKey: ["group-app", id],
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
    queryKey: ["g-app-docs", app?.id],
    enabled: !!app && (app.document_urls?.length ?? 0) > 0,
    queryFn: async () => {
      const out = [];
      for (const path of app.document_urls ?? []) {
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
    queryKey: ["g-app-portfolio", app?.id],
    enabled: !!app && (app.portfolio_urls?.length ?? 0) > 0,
    queryFn: async () => {
      const out = [];
      for (const path of app.portfolio_urls ?? []) {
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
        admin_notes: patch.admin_notes ?? app?.admin_notes ?? null,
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
      await supabase.from("audit_logs").insert({
        actor_id: user?.id,
        action: patch.status,
        target_type: "vendor_application",
        target_id: id,
        metadata: {
          business_name: app?.business_name,
          role: app?.role,
          rejection_reason: patch.rejection_reason,
          notes: patch.admin_notes
        }
      });
      if (app?.user_id) {
        const title = patch.status === "approved" ? "Application approved" : patch.status === "rejected" ? "Application rejected" : patch.status === "under_verification" ? "More information needed" : "Application updated";
        await supabase.from("notifications").insert({
          user_id: app.user_id,
          title,
          body: patch.rejection_reason || patch.admin_notes || `Status: ${patch.status}`,
          type: "admin"
        });
      }
    },
    onSuccess: () => {
      qc.invalidateQueries();
      toast.success("Application updated and logged.");
    },
    onError: (e) => toast.error(e.message)
  });
  const [reason, setReason] = reactExports.useState("");
  const [notes, setNotes] = reactExports.useState("");
  const [reqInfo, setReqInfo] = reactExports.useState("");
  if (isLoading || !app) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-ink text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-[1400px] mx-auto px-6 py-10 text-sm text-muted-foreground", children: "Loading…" }) });
  }
  const bank = app.bank_details ?? {};
  const social = app.social_links ?? {};
  const score = scoreApplication(app);
  const isFinal = app.status === "approved" || app.status === "rejected";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-ink text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "border-b border-gold/20 bg-ink/95 backdrop-blur sticky top-0 z-30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5 text-gold" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-gold", children: "MEYU GROUP" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg leading-tight", children: "Application Analysis" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/group-admin/applications", className: "text-xs tracking-luxe text-muted-foreground hover:text-gold flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" }),
        " Queue"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1400px] mx-auto px-6 py-10 space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between flex-wrap gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs tracking-luxe text-gold capitalize", children: [
            app.role,
            " application"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-1 font-display text-4xl text-gold-gradient", children: app.business_name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 text-xs text-muted-foreground", children: [
            "Submitted ",
            new Date(app.submitted_at).toLocaleString(),
            " · ",
            app.full_name
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `text-[10px] tracking-luxe border px-3 py-1.5 ${bandClass(score.band)}`, children: [
            score.band.toUpperCase(),
            " · PRIORITY ",
            score.priority.toUpperCase()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-luxe border border-gold/40 text-gold px-3 py-1.5 capitalize", children: app.status.replace(/_/g, " ") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "border border-gold/40 bg-gold/5 p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline justify-between mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "VERIFICATION SCORE" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-5xl text-gold-gradient", children: [
            score.overall,
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg text-muted-foreground", children: "/100" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreBar, { label: "Documents", value: score.documentScore }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreBar, { label: "Business", value: score.businessScore }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreBar, { label: "Profile completion", value: score.profileScore }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreBar, { label: "Trust", value: score.trustScore })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "border border-border/60 p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold mb-4", children: "ANALYSIS CHECKLIST" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { ok: score.checklist.documents, label: "Documents verified" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { ok: score.checklist.bank, label: "Bank account verified" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { ok: score.checklist.businessImages, label: "Business images present" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { ok: score.checklist.contact, label: "Contact information valid" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { ok: score.checklist.social, label: "Online presence verified" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { ok: score.checklist.business, label: "Business information complete" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { title: "Personal information", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4" }), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Full name", value: app.full_name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Mobile", value: app.phone }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Email", value: app.email }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Address", value: app.address }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "City", value: app.city })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { title: "Business information", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-4 w-4" }), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Business name", value: app.business_name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Type", value: app.role }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Description", value: app.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Website", value: social.website || "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Instagram", value: social.instagram || "—" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { title: "KYC documents", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4" }), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Aadhaar", value: app.aadhaar, mono: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "PAN", value: app.pan, mono: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "GST", value: app.gst || "—", mono: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { title: "Bank account", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-4 w-4" }), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Holder", value: bank.holder_name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Account", value: bank.account_number, mono: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "IFSC", value: bank.ifsc, mono: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { title: "Uploaded documents", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4" }), full: true, children: docUrls.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "No documents uploaded." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: docUrls.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: d.url, target: "_blank", rel: "noreferrer", className: "text-xs tracking-luxe text-gold hover:underline", children: [
          "📄 ",
          d.path.split("/").pop(),
          " ↗"
        ] }) }, d.path)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { title: "Media & portfolio", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-4 w-4" }), full: true, children: portfolioUrls.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "No images uploaded." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3", children: portfolioUrls.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: d.url, target: "_blank", rel: "noreferrer", className: "block aspect-square overflow-hidden border border-border/60 hover:border-gold transition", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: d.url, alt: d.path.split("/").pop(), className: "h-full w-full object-cover" }) }, d.path)) }) })
      ] }),
      !isFinal && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "border border-gold/40 bg-gold/5 p-6 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs tracking-luxe text-gold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquareWarning, { className: "h-4 w-4" }),
          " ADMIN ACTIONS"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: "Internal admin notes (private)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: notes, onChange: (e) => setNotes(e.target.value), rows: 2, placeholder: "Verification comments, risk warnings, follow-up actions…", className: "w-full bg-transparent border border-border/60 px-3 py-2 text-sm focus:border-gold focus:outline-none" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: "Request more information (sent to applicant)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: reqInfo, onChange: (e) => setReqInfo(e.target.value), rows: 2, placeholder: "e.g. Please upload clearer scans of PAN and Aadhaar, and add at least 3 store images.", className: "w-full bg-transparent border border-border/60 px-3 py-2 text-sm focus:border-gold focus:outline-none" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: "Rejection reason (required to reject)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: reason, onChange: (e) => setReason(e.target.value), rows: 2, placeholder: "Invalid documents · Duplicate application · Incomplete information · Failed verification", className: "w-full bg-transparent border border-border/60 px-3 py-2 text-sm focus:border-gold focus:outline-none" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => action.mutate({
            status: "approved",
            admin_notes: notes,
            grant_role: app.role
          }), disabled: action.isPending, className: "flex items-center gap-2 bg-gold-gradient text-ink px-5 py-2.5 text-xs tracking-luxe hover:opacity-90", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
            " Approve & activate"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
            if (!reqInfo.trim()) return toast.error("Describe what's needed from the applicant.");
            action.mutate({
              status: "under_verification",
              admin_notes: `[Info requested] ${reqInfo}
${notes}`
            });
          }, disabled: action.isPending, className: "flex items-center gap-2 border border-gold/40 text-gold px-5 py-2.5 text-xs tracking-luxe hover:bg-gold/10", children: [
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
      isFinal && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "border border-border/60 p-6 flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => action.mutate({
          status: "suspended",
          admin_notes: notes || "Suspended by group admin"
        }), className: "flex items-center gap-2 border border-destructive/60 text-destructive px-5 py-2.5 text-xs tracking-luxe hover:bg-destructive/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-4 w-4" }),
          " Suspend account"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => action.mutate({
          status: "approved",
          grant_role: app.role
        }), className: "flex items-center gap-2 border border-gold/40 text-gold px-5 py-2.5 text-xs tracking-luxe hover:bg-gold/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
          " Reactivate"
        ] })
      ] }),
      app.rejection_reason && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "border border-destructive/40 bg-destructive/10 p-4 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-destructive mb-1", children: "Rejection reason on record" }),
        app.rejection_reason
      ] })
    ] })
  ] });
}
function ScoreBar({
  label,
  value
}) {
  const tone = value >= 75 ? "bg-emerald-400" : value >= 50 ? "bg-gold" : "bg-destructive";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-[10px] tracking-luxe text-muted-foreground mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-gold", children: [
        value,
        "/100"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-border/40 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-full ${tone}`, style: {
      width: `${value}%`
    } }) })
  ] });
}
function Check({
  ok,
  label
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center gap-2 border px-3 py-2.5 text-sm ${ok ? "border-emerald-400/40 bg-emerald-400/5" : "border-border/60"}`, children: [
    ok ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-emerald-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4 text-muted-foreground" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: ok ? "" : "text-muted-foreground", children: label })
  ] });
}
function Card({
  title,
  icon,
  children,
  full
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `border border-border/60 p-6 ${full ? "lg:col-span-2" : ""}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs tracking-luxe text-gold mb-4 flex items-center gap-2", children: [
      icon,
      title
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children })
  ] });
}
function Row({
  label,
  value,
  mono
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[140px_1fr] gap-3 text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground pt-0.5", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: mono ? "font-mono text-xs break-all" : "break-words", children: value || "—" })
  ] });
}
export {
  AnalysisPage as component
};
