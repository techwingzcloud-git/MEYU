import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Bell, Trash2, CheckCheck } from "lucide-react";

export const Route = createFileRoute("/_authenticated/customer/notifications")({
  component: NotificationsPage,
});

function NotificationsPage() {
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data: notifs = [] } = useQuery({
    queryKey: ["notifications", user?.id],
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

  const mark = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("notifications").update({ read: true }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });

  const markAll = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from("notifications")
        .update({ read: true })
        .eq("user_id", user!.id)
        .eq("read", false);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("notifications").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-gold-gradient">Notifications</h1>
        {notifs.some((n) => !n.read) && (
          <button
            onClick={() => markAll.mutate()}
            className="text-xs tracking-luxe text-gold inline-flex items-center gap-1.5"
          >
            <CheckCheck className="h-3.5 w-3.5" /> Mark all read
          </button>
        )}
      </div>

      {notifs.length === 0 ? (
        <div className="border border-border/60 p-10 text-center">
          <Bell className="h-8 w-8 text-gold mx-auto" />
          <p className="mt-3 text-sm text-muted-foreground">No notifications.</p>
        </div>
      ) : (
        <div className="border border-border/60 divide-y divide-border/60">
          {notifs.map((n) => (
            <div key={n.id} className={`p-4 flex items-start gap-3 ${!n.read ? "bg-gold/5" : ""}`}>
              <Bell className="h-4 w-4 text-gold mt-0.5 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] tracking-luxe text-gold uppercase">{n.type}</span>
                  <span className="text-[10px] text-muted-foreground">
                    {new Date(n.created_at).toLocaleString()}
                  </span>
                </div>
                <div className="mt-1 text-sm">{n.title}</div>
                {n.body && <div className="text-xs text-muted-foreground mt-0.5">{n.body}</div>}
              </div>
              <div className="flex items-center gap-2">
                {!n.read && (
                  <button
                    onClick={() => mark.mutate(n.id)}
                    className="text-[10px] tracking-luxe text-gold"
                  >
                    Mark read
                  </button>
                )}
                <button
                  onClick={() => remove.mutate(n.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
