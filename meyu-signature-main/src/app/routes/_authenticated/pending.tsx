import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { StatusBadge } from "./account";
import { Clock, ShieldCheck, XCircle, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/_authenticated/pending")({
  component: PendingPage,
});

function PendingPage() {
  const { user } = useAuth();
  const { data: apps = [], isLoading } = useQuery({
    queryKey: ["apps", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("vendor_applications")
        .select("*")
        .eq("user_id", user!.id)
        .order("submitted_at", { ascending: false });
      return data ?? [];
    },
  });

  return (
    <div className="container-luxe py-16 md:py-20 max-w-3xl">
      <div className="text-xs tracking-luxe text-gold">Application status</div>
      <h1 className="mt-2 font-display text-4xl md:text-5xl text-gold-gradient">
        Verification in progress
      </h1>
      <p className="mt-4 text-sm text-muted-foreground max-w-2xl">
        Your application is currently under review by the MEYU Signature verification team. You will
        receive a notification once your account is approved.
      </p>

      {isLoading ? (
        <p className="mt-10 text-sm text-muted-foreground">Loading…</p>
      ) : apps.length === 0 ? (
        <div className="mt-10 border border-border/60 p-8 text-center">
          <p className="text-sm text-muted-foreground">No applications submitted yet.</p>
          <Link to="/account" className="mt-4 inline-block text-xs tracking-luxe text-gold">
            Go to account →
          </Link>
        </div>
      ) : (
        <div className="mt-10 space-y-4">
          {apps.map((app) => (
            <div key={app.id} className="border border-border/60 p-6">
              <div className="flex items-start justify-between flex-wrap gap-3">
                <div>
                  <div className="text-xs tracking-luxe text-gold capitalize">{app.role}</div>
                  <div className="mt-1 font-display text-2xl">{app.business_name}</div>
                </div>
                <StatusBadge status={app.status} />
              </div>

              <Timeline status={app.status} />

              {app.status === "rejected" && app.rejection_reason && (
                <div className="mt-4 border border-destructive/40 bg-destructive/10 p-4 text-sm">
                  <div className="text-xs tracking-luxe text-destructive mb-1">Reason</div>
                  {app.rejection_reason}
                </div>
              )}
              {app.status === "approved" && (
                <div className="mt-4 text-xs tracking-luxe text-gold">
                  ✓ Approved — dashboard access enabled
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Timeline({ status }: { status: string }) {
  const steps = [
    { key: "submitted", label: "Submitted", icon: CheckCircle2 },
    { key: "under_verification", label: "Under verification", icon: ShieldCheck },
    { key: "approved", label: "Approved", icon: CheckCircle2 },
  ];
  const order = ["submitted", "pending_review", "under_verification", "approved"];
  const currentIdx = order.indexOf(status);
  const rejected = status === "rejected" || status === "suspended";

  return (
    <div className="mt-6 flex items-center gap-2">
      {steps.map((s, i) => {
        const active = currentIdx >= order.indexOf(s.key);
        const Icon = rejected ? XCircle : active ? CheckCircle2 : Clock;
        return (
          <div key={s.key} className="flex items-center gap-2 flex-1">
            <div
              className={`flex items-center gap-2 ${active && !rejected ? "text-gold" : "text-muted-foreground"}`}
            >
              <Icon className="h-4 w-4" />
              <span className="text-[10px] tracking-luxe">{s.label}</span>
            </div>
            {i < steps.length - 1 && <div className="flex-1 h-px bg-border/60" />}
          </div>
        );
      })}
    </div>
  );
}
