import { createFileRoute, Link, Outlet, useMatchRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";

export const Route = createFileRoute("/_authenticated/admin/applications")({
  component: ApplicationsLayout,
});

function ApplicationsLayout() {
  const matchRoute = useMatchRoute();
  const isDetail = matchRoute({ to: "/admin/applications/$id" });
  if (isDetail) return <Outlet />;
  return <ApplicationsList />;
}

function ApplicationsList() {
  const [filter, setFilter] = useState<string>("all");
  const [role, setRole] = useState<string>("all");

  const { data: apps = [] } = useQuery({
    queryKey: ["admin-all-apps"],
    queryFn: async () => {
      const { data } = await supabase
        .from("vendor_applications")
        .select("*")
        .order("submitted_at", { ascending: false });
      return data ?? [];
    },
  });

  const filtered = apps.filter(
    (a) => (filter === "all" || a.status === filter) && (role === "all" || a.role === role),
  );

  return (
    <div>
      <h1 className="font-display text-4xl text-gold-gradient">Applications</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Review & action vendor registration requests.
      </p>

      <div className="mt-6 flex flex-wrap gap-2 items-center">
        <Pill value="all" current={filter} onClick={setFilter}>
          All
        </Pill>
        <Pill value="submitted" current={filter} onClick={setFilter}>
          Submitted
        </Pill>
        <Pill value="under_verification" current={filter} onClick={setFilter}>
          Under verification
        </Pill>
        <Pill value="approved" current={filter} onClick={setFilter}>
          Approved
        </Pill>
        <Pill value="rejected" current={filter} onClick={setFilter}>
          Rejected
        </Pill>
        <span className="mx-2 text-border">|</span>
        <Pill value="all" current={role} onClick={setRole}>
          All roles
        </Pill>
        <Pill value="boutique" current={role} onClick={setRole}>
          Boutiques
        </Pill>
        <Pill value="artist" current={role} onClick={setRole}>
          Artists
        </Pill>
        <Pill value="seller" current={role} onClick={setRole}>
          Sellers
        </Pill>
      </div>

      <div className="mt-6 border border-border/60">
        <table className="w-full text-sm">
          <thead className="text-[10px] tracking-luxe text-muted-foreground">
            <tr className="border-b border-border/60">
              <th className="text-left px-4 py-3">Business</th>
              <th className="text-left px-4 py-3">Applicant</th>
              <th className="text-left px-4 py-3">Role</th>
              <th className="text-left px-4 py-3">City</th>
              <th className="text-left px-4 py-3">Submitted</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((a) => (
              <tr key={a.id} className="border-b border-border/30">
                <td className="px-4 py-3">{a.business_name}</td>
                <td className="px-4 py-3 text-muted-foreground">{a.full_name}</td>
                <td className="px-4 py-3 capitalize text-muted-foreground">{a.role}</td>
                <td className="px-4 py-3 text-muted-foreground">{a.city}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(a.submitted_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-[10px] tracking-luxe capitalize">
                  {a.status.replace(/_/g, " ")}
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    to="/admin/applications/$id"
                    params={{ id: a.id }}
                    className="text-xs tracking-luxe text-gold"
                  >
                    Review →
                  </Link>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground text-sm">
                  No applications match.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Pill({
  value,
  current,
  onClick,
  children,
}: {
  value: string;
  current: string;
  onClick: (v: string) => void;
  children: React.ReactNode;
}) {
  const active = value === current;
  return (
    <button
      onClick={() => onClick(value)}
      className={`px-3 py-1.5 text-[10px] tracking-luxe border ${
        active
          ? "border-gold text-gold bg-gold/10"
          : "border-border/60 text-muted-foreground hover:text-gold"
      }`}
    >
      {children}
    </button>
  );
}
