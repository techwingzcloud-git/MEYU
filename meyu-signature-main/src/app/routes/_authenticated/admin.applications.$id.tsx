import { createFileRoute, Link, useParams, useNavigate } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { toast } from "sonner";
import { ChevronLeft, CheckCircle2, XCircle, AlertTriangle, Pause } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/applications/$id")({
  component: ApplicationDetail,
});

function ApplicationDetail() {
  const { id } = useParams({ from: "/_authenticated/admin/applications/$id" });
  const nav = useNavigate();
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data: app, isLoading } = useQuery({
    queryKey: ["application", id],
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
    queryKey: ["app-docs", app?.id],
    enabled: !!app && (app.document_urls?.length ?? 0) > 0,
    queryFn: async () => {
      const paths = app!.document_urls ?? [];
      const out: { path: string; url: string }[] = [];
      for (const path of paths) {
        const { data } = await supabase.storage.from("kyc-documents").createSignedUrl(path, 3600);
        if (data?.signedUrl) out.push({ path, url: data.signedUrl });
      }
      return out;
    },
  });

  const { data: portfolioUrls = [] } = useQuery({
    queryKey: ["app-portfolio", app?.id],
    enabled: !!app && (app.portfolio_urls?.length ?? 0) > 0,
    queryFn: async () => {
      const paths = app!.portfolio_urls ?? [];
      const out: { path: string; url: string }[] = [];
      for (const path of paths) {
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
          admin_notes: patch.admin_notes ?? null,
          reviewed_at: new Date().toISOString(),
          reviewed_by: user?.id,
        })
        .eq("id", id);
      if (error) throw error;
      if (patch.grant_role && app) {
        await supabase.from("user_roles").insert({ user_id: app.user_id, role: patch.grant_role });
      }
    },
    onSuccess: () => {
      qc.invalidateQueries();
      toast.success("Application updated.");
    },
    onError: (e: any) => toast.error(e.message),
  });

  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");

  if (isLoading || !app) {
    return <div className="text-sm text-muted-foreground">Loading…</div>;
  }

  const bank = (app.bank_details as any) ?? {};
  const social = (app.social_links as any) ?? {};
  const isFinal = app.status === "approved" || app.status === "rejected";

  return (
    <div className="space-y-8">
      <Link
        to="/admin/applications"
        className="flex items-center gap-1 text-xs tracking-luxe text-muted-foreground hover:text-gold"
      >
        <ChevronLeft className="h-4 w-4" /> Back to applications
      </Link>

      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs tracking-luxe text-gold capitalize">{app.role} application</div>
          <h1 className="mt-1 font-display text-4xl text-gold-gradient">{app.business_name}</h1>
          <div className="mt-2 text-xs text-muted-foreground">
            Submitted {new Date(app.submitted_at).toLocaleString()}
          </div>
        </div>
        <span className="text-[10px] tracking-luxe border border-gold/40 text-gold px-3 py-1.5 capitalize">
          {app.status.replace(/_/g, " ")}
        </span>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="Applicant">
          <Row label="Full name" value={app.full_name} />
          <Row label="Email" value={app.email} />
          <Row label="Phone" value={app.phone} />
          <Row label="City" value={app.city} />
          <Row label="Address" value={app.address} />
          {app.description && <Row label="About" value={app.description} />}
        </Card>

        <Card title="KYC verification">
          <Row label="Aadhaar" value={app.aadhaar} mono />
          <Row label="PAN" value={app.pan} mono />
          <Row label="GST" value={app.gst || "—"} mono />
        </Card>

        <Card title="Bank details">
          <Row label="Holder" value={bank.holder_name} />
          <Row label="Account" value={bank.account_number} mono />
          <Row label="IFSC" value={bank.ifsc} mono />
        </Card>

        <Card title="Online presence">
          <Row label="Instagram" value={social.instagram || "—"} />
          <Row label="Website" value={social.website || "—"} />
        </Card>

        <Card title="Documents" full>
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

        <Card title="Portfolio / store images" full>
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

      {!isFinal && (
        <div className="border border-gold/40 bg-gold/5 p-6 space-y-4">
          <div className="text-xs tracking-luxe text-gold">Admin actions</div>

          <label className="block">
            <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">
              Internal notes (optional)
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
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
              placeholder="e.g. Document quality insufficient, please re-submit clearer scans."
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
              <CheckCircle2 className="h-4 w-4" /> Approve
            </button>
            <button
              onClick={() => action.mutate({ status: "under_verification", admin_notes: notes })}
              disabled={action.isPending}
              className="flex items-center gap-2 border border-gold/40 text-gold px-5 py-2.5 text-xs tracking-luxe hover:bg-gold/10"
            >
              <AlertTriangle className="h-4 w-4" /> Request more info
            </button>
            <button
              onClick={() => {
                if (!reason.trim()) return toast.error("Please provide a rejection reason.");
                action.mutate({ status: "rejected", rejection_reason: reason, admin_notes: notes });
              }}
              disabled={action.isPending}
              className="flex items-center gap-2 border border-destructive/60 text-destructive px-5 py-2.5 text-xs tracking-luxe hover:bg-destructive/10"
            >
              <XCircle className="h-4 w-4" /> Reject
            </button>
          </div>
        </div>
      )}

      {isFinal && (
        <div className="border border-border/60 p-6 flex flex-wrap gap-3">
          <button
            onClick={() => action.mutate({ status: "suspended", admin_notes: notes })}
            className="flex items-center gap-2 border border-destructive/60 text-destructive px-5 py-2.5 text-xs tracking-luxe hover:bg-destructive/10"
          >
            <Pause className="h-4 w-4" /> Suspend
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
        </div>
      )}
    </div>
  );
}

function Card({
  title,
  children,
  full,
}: {
  title: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={`border border-border/60 p-6 ${full ? "lg:col-span-2" : ""}`}>
      <div className="text-xs tracking-luxe text-gold mb-4">{title}</div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
function Row({ label, value, mono }: { label: string; value?: string | null; mono?: boolean }) {
  return (
    <div className="grid grid-cols-[120px_1fr] gap-3 text-sm">
      <div className="text-[10px] tracking-luxe text-muted-foreground pt-0.5">{label}</div>
      <div className={mono ? "font-mono text-xs" : ""}>{value || "—"}</div>
    </div>
  );
}
