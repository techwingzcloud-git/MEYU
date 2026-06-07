import { createFileRoute, Link, useParams, redirect } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { toast } from "sonner";
import {
  ChevronLeft,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Pause,
  ShieldCheck,
  FileText,
  Building2,
  User,
  CreditCard,
  Globe,
  ImageIcon,
  MessageSquareWarning,
} from "lucide-react";
import { scoreApplication, bandClass } from "@/lib/application-score";

export const Route = createFileRoute("/_authenticated/group-admin/applications/$id")({
  beforeLoad: async () => {
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) throw redirect({ to: "/auth" });
    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", u.user.id);
    if (!roles?.some((r) => r.role === "admin")) throw redirect({ to: "/account" });
  },
  component: AnalysisPage,
});

function AnalysisPage() {
  const { id } = useParams({ from: "/_authenticated/group-admin/applications/$id" });
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data: app, isLoading } = useQuery({
    queryKey: ["group-app", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("vendor_applications")
        .select("*")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data;
    },
  });

  const { data: docUrls = [] } = useQuery({
    queryKey: ["g-app-docs", app?.id],
    enabled: !!app && (app.document_urls?.length ?? 0) > 0,
    queryFn: async () => {
      const out: { path: string; url: string }[] = [];
      for (const path of app!.document_urls ?? []) {
        const { data } = await supabase.storage.from("kyc-documents").createSignedUrl(path, 3600);
        if (data?.signedUrl) out.push({ path, url: data.signedUrl });
      }
      return out;
    },
  });

  const { data: portfolioUrls = [] } = useQuery({
    queryKey: ["g-app-portfolio", app?.id],
    enabled: !!app && (app.portfolio_urls?.length ?? 0) > 0,
    queryFn: async () => {
      const out: { path: string; url: string }[] = [];
      for (const path of app!.portfolio_urls ?? []) {
        const { data } = await supabase.storage.from("kyc-documents").createSignedUrl(path, 3600);
        if (data?.signedUrl) out.push({ path, url: data.signedUrl });
      }
      return out;
    },
  });

  const action = useMutation({
    mutationFn: async (patch: {
      status: string;
      rejection_reason?: string;
      admin_notes?: string;
      grant_role?: "boutique" | "artist" | "seller";
    }) => {
      const { error } = await supabase
        .from("vendor_applications")
        .update({
          status: patch.status as any,
          rejection_reason: patch.rejection_reason ?? null,
          admin_notes: patch.admin_notes ?? app?.admin_notes ?? null,
          reviewed_at: new Date().toISOString(),
          reviewed_by: user?.id,
        })
        .eq("id", id);
      if (error) throw error;

      if (patch.grant_role && app) {
        await supabase.from("user_roles").insert({ user_id: app.user_id, role: patch.grant_role });
      }

      // Audit log
      await supabase.from("audit_logs").insert({
        actor_id: user?.id,
        action: patch.status,
        target_type: "vendor_application",
        target_id: id,
        metadata: {
          business_name: app?.business_name,
          role: app?.role,
          rejection_reason: patch.rejection_reason,
          notes: patch.admin_notes,
        },
      });

      // Notification to applicant
      if (app?.user_id) {
        const title =
          patch.status === "approved"
            ? "Application approved"
            : patch.status === "rejected"
              ? "Application rejected"
              : patch.status === "under_verification"
                ? "More information needed"
                : "Application updated";
        await supabase.from("notifications").insert({
          user_id: app.user_id,
          title,
          body: patch.rejection_reason || patch.admin_notes || `Status: ${patch.status}`,
          type: "admin",
        });
      }
    },
    onSuccess: () => {
      qc.invalidateQueries();
      toast.success("Application updated and logged.");
    },
    onError: (e: any) => toast.error(e.message),
  });

  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");
  const [reqInfo, setReqInfo] = useState("");

  if (isLoading || !app) {
    return (
      <div className="min-h-screen bg-ink text-foreground">
        <div className="max-w-[1400px] mx-auto px-6 py-10 text-sm text-muted-foreground">
          Loading…
        </div>
      </div>
    );
  }

  const bank = (app.bank_details ?? {}) as any;
  const social = (app.social_links ?? {}) as any;
  const score = scoreApplication(app as any);
  const isFinal = app.status === "approved" || app.status === "rejected";

  return (
    <div className="min-h-screen bg-ink text-foreground">
      <header className="border-b border-gold/20 bg-ink/95 backdrop-blur sticky top-0 z-30">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-gold" />
            <div>
              <div className="text-[10px] tracking-luxe text-gold">MEYU GROUP</div>
              <div className="font-display text-lg leading-tight">Application Analysis</div>
            </div>
          </div>
          <Link
            to="/group-admin/applications"
            className="text-xs tracking-luxe text-muted-foreground hover:text-gold flex items-center gap-1"
          >
            <ChevronLeft className="h-4 w-4" /> Queue
          </Link>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto px-6 py-10 space-y-8">
        {/* Header */}
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs tracking-luxe text-gold capitalize">{app.role} application</div>
            <h1 className="mt-1 font-display text-4xl text-gold-gradient">{app.business_name}</h1>
            <div className="mt-2 text-xs text-muted-foreground">
              Submitted {new Date(app.submitted_at).toLocaleString()} · {app.full_name}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`text-[10px] tracking-luxe border px-3 py-1.5 ${bandClass(score.band)}`}
            >
              {score.band.toUpperCase()} · PRIORITY {score.priority.toUpperCase()}
            </span>
            <span className="text-[10px] tracking-luxe border border-gold/40 text-gold px-3 py-1.5 capitalize">
              {app.status.replace(/_/g, " ")}
            </span>
          </div>
        </div>

        {/* Scoring panel */}
        <section className="border border-gold/40 bg-gold/5 p-6">
          <div className="flex items-baseline justify-between mb-6">
            <div className="text-xs tracking-luxe text-gold">VERIFICATION SCORE</div>
            <div className="font-display text-5xl text-gold-gradient">
              {score.overall}
              <span className="text-lg text-muted-foreground">/100</span>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <ScoreBar label="Documents" value={score.documentScore} />
            <ScoreBar label="Business" value={score.businessScore} />
            <ScoreBar label="Profile completion" value={score.profileScore} />
            <ScoreBar label="Trust" value={score.trustScore} />
          </div>
        </section>

        {/* Analysis checklist */}
        <section className="border border-border/60 p-6">
          <div className="text-xs tracking-luxe text-gold mb-4">ANALYSIS CHECKLIST</div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <Check ok={score.checklist.documents} label="Documents verified" />
            <Check ok={score.checklist.bank} label="Bank account verified" />
            <Check ok={score.checklist.businessImages} label="Business images present" />
            <Check ok={score.checklist.contact} label="Contact information valid" />
            <Check ok={score.checklist.social} label="Online presence verified" />
            <Check ok={score.checklist.business} label="Business information complete" />
          </div>
        </section>

        {/* Information grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card title="Personal information" icon={<User className="h-4 w-4" />}>
            <Row label="Full name" value={app.full_name} />
            <Row label="Mobile" value={app.phone} />
            <Row label="Email" value={app.email} />
            <Row label="Address" value={app.address} />
            <Row label="City" value={app.city} />
          </Card>

          <Card title="Business information" icon={<Building2 className="h-4 w-4" />}>
            <Row label="Business name" value={app.business_name} />
            <Row label="Type" value={app.role} />
            <Row label="Description" value={app.description} />
            <Row label="Website" value={social.website || "—"} />
            <Row label="Instagram" value={social.instagram || "—"} />
          </Card>

          <Card title="KYC documents" icon={<FileText className="h-4 w-4" />}>
            <Row label="Aadhaar" value={app.aadhaar} mono />
            <Row label="PAN" value={app.pan} mono />
            <Row label="GST" value={app.gst || "—"} mono />
          </Card>

          <Card title="Bank account" icon={<CreditCard className="h-4 w-4" />}>
            <Row label="Holder" value={bank.holder_name} />
            <Row label="Account" value={bank.account_number} mono />
            <Row label="IFSC" value={bank.ifsc} mono />
          </Card>

          <Card title="Uploaded documents" icon={<FileText className="h-4 w-4" />} full>
            {docUrls.length === 0 ? (
              <div className="text-sm text-muted-foreground">No documents uploaded.</div>
            ) : (
              <ul className="space-y-2">
                {docUrls.map((d) => (
                  <li key={d.path}>
                    <a
                      href={d.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs tracking-luxe text-gold hover:underline"
                    >
                      📄 {d.path.split("/").pop()} ↗
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card title="Media & portfolio" icon={<ImageIcon className="h-4 w-4" />} full>
            {portfolioUrls.length === 0 ? (
              <div className="text-sm text-muted-foreground">No images uploaded.</div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {portfolioUrls.map((d) => (
                  <a
                    key={d.path}
                    href={d.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block aspect-square overflow-hidden border border-border/60 hover:border-gold transition"
                  >
                    <img
                      src={d.url}
                      alt={d.path.split("/").pop()}
                      className="h-full w-full object-cover"
                    />
                  </a>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Admin notes & actions */}
        {!isFinal && (
          <section className="border border-gold/40 bg-gold/5 p-6 space-y-4">
            <div className="text-xs tracking-luxe text-gold flex items-center gap-2">
              <MessageSquareWarning className="h-4 w-4" /> ADMIN ACTIONS
            </div>

            <label className="block">
              <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">
                Internal admin notes (private)
              </div>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                placeholder="Verification comments, risk warnings, follow-up actions…"
                className="w-full bg-transparent border border-border/60 px-3 py-2 text-sm focus:border-gold focus:outline-none"
              />
            </label>

            <label className="block">
              <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">
                Request more information (sent to applicant)
              </div>
              <textarea
                value={reqInfo}
                onChange={(e) => setReqInfo(e.target.value)}
                rows={2}
                placeholder="e.g. Please upload clearer scans of PAN and Aadhaar, and add at least 3 store images."
                className="w-full bg-transparent border border-border/60 px-3 py-2 text-sm focus:border-gold focus:outline-none"
              />
            </label>

            <label className="block">
              <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">
                Rejection reason (required to reject)
              </div>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={2}
                placeholder="Invalid documents · Duplicate application · Incomplete information · Failed verification"
                className="w-full bg-transparent border border-border/60 px-3 py-2 text-sm focus:border-gold focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap gap-2 pt-2">
              <button
                onClick={() =>
                  action.mutate({
                    status: "approved",
                    admin_notes: notes,
                    grant_role: app.role as "boutique" | "artist" | "seller",
                  })
                }
                disabled={action.isPending}
                className="flex items-center gap-2 bg-gold-gradient text-ink px-5 py-2.5 text-xs tracking-luxe hover:opacity-90"
              >
                <CheckCircle2 className="h-4 w-4" /> Approve & activate
              </button>
              <button
                onClick={() => {
                  if (!reqInfo.trim())
                    return toast.error("Describe what's needed from the applicant.");
                  action.mutate({
                    status: "under_verification",
                    admin_notes: `[Info requested] ${reqInfo}\n${notes}`,
                  });
                }}
                disabled={action.isPending}
                className="flex items-center gap-2 border border-gold/40 text-gold px-5 py-2.5 text-xs tracking-luxe hover:bg-gold/10"
              >
                <AlertTriangle className="h-4 w-4" /> Request more info
              </button>
              <button
                onClick={() => {
                  if (!reason.trim()) return toast.error("Please provide a rejection reason.");
                  action.mutate({
                    status: "rejected",
                    rejection_reason: reason,
                    admin_notes: notes,
                  });
                }}
                disabled={action.isPending}
                className="flex items-center gap-2 border border-destructive/60 text-destructive px-5 py-2.5 text-xs tracking-luxe hover:bg-destructive/10"
              >
                <XCircle className="h-4 w-4" /> Reject
              </button>
            </div>
          </section>
        )}

        {isFinal && (
          <section className="border border-border/60 p-6 flex flex-wrap gap-3">
            <button
              onClick={() =>
                action.mutate({
                  status: "suspended",
                  admin_notes: notes || "Suspended by group admin",
                })
              }
              className="flex items-center gap-2 border border-destructive/60 text-destructive px-5 py-2.5 text-xs tracking-luxe hover:bg-destructive/10"
            >
              <Pause className="h-4 w-4" /> Suspend account
            </button>
            <button
              onClick={() =>
                action.mutate({
                  status: "approved",
                  grant_role: app.role as "boutique" | "artist" | "seller",
                })
              }
              className="flex items-center gap-2 border border-gold/40 text-gold px-5 py-2.5 text-xs tracking-luxe hover:bg-gold/10"
            >
              <CheckCircle2 className="h-4 w-4" /> Reactivate
            </button>
          </section>
        )}

        {app.rejection_reason && (
          <section className="border border-destructive/40 bg-destructive/10 p-4 text-sm">
            <div className="text-xs tracking-luxe text-destructive mb-1">
              Rejection reason on record
            </div>
            {app.rejection_reason}
          </section>
        )}
      </div>
    </div>
  );
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  const tone = value >= 75 ? "bg-emerald-400" : value >= 50 ? "bg-gold" : "bg-destructive";
  return (
    <div>
      <div className="flex items-center justify-between text-[10px] tracking-luxe text-muted-foreground mb-2">
        <span>{label}</span>
        <span className="text-gold">{value}/100</span>
      </div>
      <div className="h-1.5 bg-border/40 overflow-hidden">
        <div className={`h-full ${tone}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function Check({ ok, label }: { ok: boolean; label: string }) {
  return (
    <div
      className={`flex items-center gap-2 border px-3 py-2.5 text-sm ${ok ? "border-emerald-400/40 bg-emerald-400/5" : "border-border/60"}`}
    >
      {ok ? (
        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
      ) : (
        <XCircle className="h-4 w-4 text-muted-foreground" />
      )}
      <span className={ok ? "" : "text-muted-foreground"}>{label}</span>
    </div>
  );
}

function Card({
  title,
  icon,
  children,
  full,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={`border border-border/60 p-6 ${full ? "lg:col-span-2" : ""}`}>
      <div className="text-xs tracking-luxe text-gold mb-4 flex items-center gap-2">
        {icon}
        {title}
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Row({ label, value, mono }: { label: string; value?: string | null; mono?: boolean }) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-3 text-sm">
      <div className="text-[10px] tracking-luxe text-muted-foreground pt-0.5">{label}</div>
      <div className={mono ? "font-mono text-xs break-all" : "break-words"}>{value || "—"}</div>
    </div>
  );
}
