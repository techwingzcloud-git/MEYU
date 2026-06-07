import { createFileRoute, Link, Outlet, useMatchRoute, redirect } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useMemo, useState } from "react";
import {
  ShieldCheck,
  Inbox,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Sparkles,
  Brush,
  Store,
  Truck,
  Plane,
  ArrowRight,
  ChevronLeft,
} from "lucide-react";
import { scoreApplication, bandClass } from "@/lib/application-score";

export const Route = createFileRoute("/_authenticated/group-admin/applications")({
  beforeLoad: async () => {
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) throw redirect({ to: "/auth" });
    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", u.user.id);
    if (!roles?.some((r) => r.role === "admin")) throw redirect({ to: "/account" });
  },
  component: Layout,
});

function Layout() {
  const m = useMatchRoute();
  if (m({ to: "/group-admin/applications/$id" })) return <Outlet />;
  return <Center />;
}

const ROLE_META: Record<string, { icon: any; label: string }> = {
  boutique: { icon: Sparkles, label: "Boutique" },
  artist: { icon: Brush, label: "Makeup Artist" },
  seller: { icon: Store, label: "Store Seller" },
  transport: { icon: Truck, label: "Transport" },
  holidays: { icon: Plane, label: "Holiday Partner" },
};

function Center() {
  const [role, setRole] = useState<string>("all");
  const [status, setStatus] = useState<string>("queue");

  const { data: apps = [], isLoading } = useQuery({
    queryKey: ["group-apps"],
    queryFn: async () => {
      const { data } = await supabase
        .from("vendor_applications")
        .select("*")
        .order("submitted_at", { ascending: false });
      return data ?? [];
    },
  });

  const enriched = useMemo(
    () => apps.map((a) => ({ ...a, score: scoreApplication(a as any) })),
    [apps],
  );

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const kpis = useMemo(() => {
    const pendingStatuses = ["submitted", "pending_review", "under_verification"];
    return {
      total: enriched.length,
      pending: enriched.filter((a) => pendingStatuses.includes(a.status)).length,
      approved: enriched.filter((a) => a.status === "approved").length,
      rejected: enriched.filter((a) => a.status === "rejected").length,
      highRisk: enriched.filter(
        (a) => a.score.priority === "high" && pendingStatuses.includes(a.status),
      ).length,
      todayCount: enriched.filter((a) => new Date(a.submitted_at) >= today).length,
    };
  }, [enriched]);

  const filtered = useMemo(() => {
    let list = enriched;
    if (role !== "all") list = list.filter((a) => a.role === role);
    if (status === "queue") {
      list = list.filter((a) =>
        ["submitted", "pending_review", "under_verification"].includes(a.status),
      );
      // Sort by priority (high first), then date asc
      const order = { high: 0, medium: 1, low: 2 } as const;
      list = [...list].sort(
        (a, b) =>
          order[a.score.priority] - order[b.score.priority] ||
          new Date(a.submitted_at).getTime() - new Date(b.submitted_at).getTime(),
      );
    } else if (status !== "all") {
      list = list.filter((a) => a.status === status);
    }
    return list;
  }, [enriched, role, status]);

  return (
    <div className="min-h-screen bg-ink text-foreground">
      <header className="border-b border-gold/20 bg-ink/95 backdrop-blur sticky top-0 z-30">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-gold" />
            <div>
              <div className="text-[10px] tracking-luxe text-gold">MEYU GROUP</div>
              <div className="font-display text-lg leading-tight">Approval Center</div>
            </div>
          </div>
          <Link
            to="/group-admin"
            className="text-xs tracking-luxe text-muted-foreground hover:text-gold flex items-center gap-1"
          >
            <ChevronLeft className="h-4 w-4" /> Console
          </Link>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto px-6 py-10 space-y-10">
        <div>
          <h1 className="font-display text-4xl text-gold-gradient">Partner Applications</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Every business partner must be verified before dashboard access. Customers are
            auto-approved.
          </p>
        </div>

        <section className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          <Stat icon={<Inbox />} label="Total" value={kpis.total} />
          <Stat
            icon={<Clock />}
            label="Pending"
            value={kpis.pending}
            highlight={kpis.pending > 0}
          />
          <Stat icon={<CheckCircle2 />} label="Approved" value={kpis.approved} />
          <Stat icon={<XCircle />} label="Rejected" value={kpis.rejected} />
          <Stat
            icon={<AlertTriangle />}
            label="High risk"
            value={kpis.highRisk}
            danger={kpis.highRisk > 0}
          />
          <Stat icon={<Sparkles />} label="Today" value={kpis.todayCount} />
        </section>

        <section className="flex flex-wrap gap-2 items-center">
          <Pill v="queue" c={status} on={setStatus}>
            Live queue
          </Pill>
          <Pill v="all" c={status} on={setStatus}>
            All
          </Pill>
          <Pill v="submitted" c={status} on={setStatus}>
            Submitted
          </Pill>
          <Pill v="under_verification" c={status} on={setStatus}>
            Under verification
          </Pill>
          <Pill v="approved" c={status} on={setStatus}>
            Approved
          </Pill>
          <Pill v="rejected" c={status} on={setStatus}>
            Rejected
          </Pill>
          <Pill v="suspended" c={status} on={setStatus}>
            Suspended
          </Pill>
          <span className="mx-2 text-border">|</span>
          <Pill v="all" c={role} on={setRole}>
            All categories
          </Pill>
          <Pill v="boutique" c={role} on={setRole}>
            Boutiques
          </Pill>
          <Pill v="artist" c={role} on={setRole}>
            Artists
          </Pill>
          <Pill v="seller" c={role} on={setRole}>
            Sellers
          </Pill>
          <Pill v="transport" c={role} on={setRole}>
            Transport
          </Pill>
          <Pill v="holidays" c={role} on={setRole}>
            Holidays
          </Pill>
        </section>

        <section className="border border-border/60">
          <table className="w-full text-sm">
            <thead className="text-[10px] tracking-luxe text-muted-foreground">
              <tr className="border-b border-border/60">
                <th className="text-left px-4 py-3">Priority</th>
                <th className="text-left px-4 py-3">Business</th>
                <th className="text-left px-4 py-3">Category</th>
                <th className="text-left px-4 py-3">Submitted</th>
                <th className="text-left px-4 py-3">Trust score</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                    Loading…
                  </td>
                </tr>
              )}
              {!isLoading && filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-muted-foreground">
                    No applications.
                  </td>
                </tr>
              )}
              {filtered.map((a) => {
                const meta = ROLE_META[a.role] ?? { icon: Store, label: a.role };
                const Icon = meta.icon;
                const prio = a.score.priority;
                return (
                  <tr key={a.id} className="border-b border-border/30 hover:bg-gold/5">
                    <td className="px-4 py-3">
                      <span
                        className={`text-[10px] tracking-luxe px-2 py-1 border capitalize ${
                          prio === "high"
                            ? "border-destructive/60 text-destructive bg-destructive/5"
                            : prio === "medium"
                              ? "border-amber-400/40 text-amber-400 bg-amber-400/5"
                              : "border-border text-muted-foreground"
                        }`}
                      >
                        {prio}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium">{a.business_name || "—"}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {a.full_name} · {a.city || "—"}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Icon className="h-3.5 w-3.5 text-gold" /> {meta.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">
                      {new Date(a.submitted_at).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-border/40 overflow-hidden">
                          <div
                            className="h-full bg-gold-gradient"
                            style={{ width: `${a.score.overall}%` }}
                          />
                        </div>
                        <span
                          className={`text-[10px] tracking-luxe px-1.5 py-0.5 border ${bandClass(a.score.band)}`}
                        >
                          {a.score.overall} · {a.score.band}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[10px] tracking-luxe capitalize text-muted-foreground">
                      {a.status.replace(/_/g, " ")}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        to="/group-admin/applications/$id"
                        params={{ id: a.id }}
                        className="text-xs tracking-luxe text-gold inline-flex items-center gap-1"
                      >
                        Analyze <ArrowRight className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  highlight,
  danger,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  highlight?: boolean;
  danger?: boolean;
}) {
  return (
    <div
      className={`border p-4 ${danger ? "border-destructive/40 bg-destructive/5" : highlight ? "border-gold/60 bg-gold/5" : "border-border/60"}`}
    >
      <div className="flex items-center gap-2 text-[10px] tracking-luxe text-muted-foreground">
        <span
          className={`[&_svg]:h-3.5 [&_svg]:w-3.5 ${danger ? "text-destructive" : "text-gold"}`}
        >
          {icon}
        </span>
        {label}
      </div>
      <div className="mt-2 font-display text-2xl text-gold-gradient">{value.toLocaleString()}</div>
    </div>
  );
}

function Pill({
  v,
  c,
  on,
  children,
}: {
  v: string;
  c: string;
  on: (v: string) => void;
  children: React.ReactNode;
}) {
  const active = v === c;
  return (
    <button
      onClick={() => on(v)}
      className={`px-3 py-1.5 text-[10px] tracking-luxe border transition ${
        active
          ? "border-gold text-gold bg-gold/10"
          : "border-border/60 text-muted-foreground hover:text-gold"
      }`}
    >
      {children}
    </button>
  );
}
