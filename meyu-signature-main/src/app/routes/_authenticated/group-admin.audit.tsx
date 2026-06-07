import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { FileText, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/_authenticated/group-admin/audit")({
  component: AuditLogs,
});

function AuditLogs() {
  const { data: logs = [] } = useQuery({
    queryKey: ["group-audit-logs"],
    queryFn: async () => {
      const { data } = await supabase
        .from("audit_logs")
        .select("id,action,actor_id,target_type,target_id,created_at,metadata")
        .order("created_at", { ascending: false })
        .limit(200);
      return data ?? [];
    },
  });

  return (
    <div className="min-h-screen bg-ink">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <Link
          to="/group-admin"
          className="inline-flex items-center gap-2 text-xs tracking-luxe text-muted-foreground hover:text-gold mb-8"
        >
          <ArrowLeft className="h-3 w-3" /> Back to Group Console
        </Link>
        <div className="flex items-center gap-4 mb-8">
          <div className="h-12 w-12 grid place-items-center border border-gold/60 text-gold">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <div className="text-[10px] tracking-luxe text-gold">SECURITY</div>
            <h1 className="font-display text-4xl text-gold-gradient">Audit Logs</h1>
          </div>
        </div>

        <div className="border border-border/60 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-[10px] tracking-luxe text-muted-foreground">
              <tr className="border-b border-border/60">
                <th className="text-left px-4 py-3">Timestamp</th>
                <th className="text-left px-4 py-3">Action</th>
                <th className="text-left px-4 py-3">Entity</th>
                <th className="text-left px-4 py-3">Actor</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((l) => (
                <tr key={l.id} className="border-b border-border/30">
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {new Date(l.created_at).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-[10px] tracking-luxe text-gold uppercase">
                    {l.action}
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {l.target_type ?? "—"}
                    {l.target_id ? ` · ${String(l.target_id).slice(0, 8)}` : ""}
                  </td>
                  <td className="px-4 py-3 text-xs font-mono text-muted-foreground">
                    {l.actor_id ? String(l.actor_id).slice(0, 8) : "—"}
                  </td>
                </tr>
              ))}
              {logs.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-12 text-center text-muted-foreground text-sm">
                    No audit activity yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
