import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Bell, Check } from "lucide-react";

export const Route = createFileRoute("/_authenticated/artist/notifications")({
  component: Notifications,
});

function Notifications() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const { data: notifs = [] } = useQuery({
    queryKey: ["artist-notifications", user?.id],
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
    qc.invalidateQueries({ queryKey: ["artist-notifications"] });
  }
  async function markAll() {
    await supabase
      .from("notifications")
      .update({ read: true })
      .eq("user_id", user!.id)
      .eq("read", false);
    qc.invalidateQueries({ queryKey: ["artist-notifications"] });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-gold-gradient">Notifications</h1>
        <button
          onClick={markAll}
          className="text-[10px] tracking-luxe border border-gold text-gold px-3 py-1.5 hover:bg-gold/5"
        >
          Mark all read
        </button>
      </div>

      {notifs.length === 0 ? (
        <div className="text-sm text-muted-foreground border border-border/40 p-12 text-center">
          No notifications.
        </div>
      ) : (
        <div className="space-y-2">
          {notifs.map((n) => (
            <div
              key={n.id}
              className={`border p-4 flex items-start gap-3 ${n.read ? "border-border/40 opacity-60" : "border-gold/40 bg-gold/5"}`}
            >
              <Bell className="h-4 w-4 text-gold mt-1" />
              <div className="flex-1">
                <div className="font-display text-sm">{n.title}</div>
                <div className="text-xs text-muted-foreground mt-1">{n.body}</div>
                <div className="text-[10px] tracking-luxe text-muted-foreground mt-2">
                  {new Date(n.created_at).toLocaleString()}
                </div>
              </div>
              {!n.read && (
                <button onClick={() => markRead(n.id)} className="text-gold hover:bg-gold/10 p-1">
                  <Check className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
