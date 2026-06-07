import { createFileRoute } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useState } from "react";
import { Send } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/notifications")({
  component: AdminNotificationsPage,
});

function AdminNotificationsPage() {
  const qc = useQueryClient();
  const [audience, setAudience] = useState<"customer" | "boutique" | "artist" | "seller">(
    "customer",
  );
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    const { data: roles } = await supabase
      .from("user_roles")
      .select("user_id")
      .eq("role", audience);
    if (!roles?.length) {
      toast.error("No users in audience");
      setSending(false);
      return;
    }
    const rows = roles.map((r) => ({
      user_id: r.user_id,
      title,
      body,
      type: "admin" as const,
      target_role: audience,
    }));
    const { error } = await supabase.from("notifications").insert(rows);
    setSending(false);
    if (error) return toast.error(error.message);
    toast.success(`Sent to ${rows.length} ${audience}s.`);
    setTitle("");
    setBody("");
    qc.invalidateQueries({ queryKey: ["notifications"] });
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="font-display text-4xl text-gold-gradient">Broadcast notifications</h1>
      <p className="text-sm text-muted-foreground">
        Send in-app announcements. Email and SMS providers are configurable under System Settings.
      </p>
      <form onSubmit={send} className="space-y-4 border border-border/60 p-6">
        <div>
          <label className="text-[10px] tracking-luxe text-muted-foreground">Audience</label>
          <select
            value={audience}
            onChange={(e) => setAudience(e.target.value as typeof audience)}
            className="w-full bg-background border border-border/60 px-3 py-2 text-sm mt-1"
          >
            <option value="customer">Customers</option>
            <option value="boutique">Boutiques</option>
            <option value="artist">Makeup Artists</option>
            <option value="seller">Store Sellers</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] tracking-luxe text-muted-foreground">Title</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-background border border-border/60 px-3 py-2 text-sm mt-1"
          />
        </div>
        <div>
          <label className="text-[10px] tracking-luxe text-muted-foreground">Message</label>
          <textarea
            required
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            className="w-full bg-background border border-border/60 px-3 py-2 text-sm mt-1"
          />
        </div>
        <button
          disabled={sending}
          className="bg-gold-gradient text-ink text-xs tracking-luxe flex items-center gap-2 px-5 py-2.5"
        >
          <Send className="h-4 w-4" /> {sending ? "Sending…" : "Send broadcast"}
        </button>
      </form>
    </div>
  );
}
