import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Bell, Archive, Check } from "lucide-react";

export const Route = createFileRoute("/_authenticated/boutique/notifications")({
  component: NotificationsPage,
});

function NotificationsPage() {
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data: notifs = [] } = useQuery({
    queryKey: ["boutique-notifications", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  async function markRead(id: string) {
    await supabase.from("notifications").update({ read: true }).eq("id", id);
    qc.invalidateQueries({ queryKey: ["boutique-notifications"] });
  }
  async function archive(id: string) {
    await supabase.from("notifications").delete().eq("id", id);
    qc.invalidateQueries({ queryKey: ["boutique-notifications"] });
  }
  async function markAllRead() {
    await supabase
      .from("notifications")
      .update({ read: true })
      .eq("user_id", user!.id)
      .eq("read", false);
    qc.invalidateQueries({ queryKey: ["boutique-notifications"] });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <div className="text-xs tracking-luxe text-gold">Boutique</div>
          <h1 className="mt-2 font-display text-3xl text-gold-gradient">Notifications</h1>
        </div>
        <button
          onClick={markAllRead}
          className="text-xs tracking-luxe border border-border/60 px-3 py-1.5 hover:border-gold"
        >
          Mark all read
        </button>
      </div>

      {notifs.length === 0 ? (
        <div className="border border-border/60 p-12 text-center text-sm text-muted-foreground">
          No notifications.
        </div>
      ) : (
        <div className="border border-border/60 divide-y divide-border/60">
          {notifs.map((n) => (
            <div key={n.id} className={`p-4 flex items-start gap-3 ${!n.read ? "bg-gold/5" : ""}`}>
              <Bell className="h-4 w-4 text-gold mt-0.5" />
              <div className="flex-1 min-w-0">
                <div className="text-sm">{n.title}</div>
                {n.body && <div className="text-xs text-muted-foreground mt-0.5">{n.body}</div>}
                <div className="text-[10px] tracking-luxe text-muted-foreground mt-1">
                  {new Date(n.created_at).toLocaleString()} · {n.type}
                </div>
              </div>
              <div className="flex gap-1">
                {!n.read && (
                  <button
                    title="Mark read"
                    onClick={() => markRead(n.id)}
                    className="text-muted-foreground hover:text-gold"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                )}
                <button
                  title="Archive"
                  onClick={() => archive(n.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Archive className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
