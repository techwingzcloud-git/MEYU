import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useState } from "react";

export const Route = createFileRoute("/_authenticated/admin/support")({
  component: AdminSupport,
});

function AdminSupport() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState("all");

  const { data: rows = [] } = useQuery({
    queryKey: ["admin-support"],
    queryFn: async () => {
      const { data } = await supabase
        .from("support_tickets")
        .select("*")
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  async function reply(id: string) {
    const message = prompt("Reply:");
    if (!message) return;
    const { error } = await supabase
      .from("support_tickets")
      .update({ admin_response: message, status: "resolved" })
      .eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Reply sent");
    qc.invalidateQueries({ queryKey: ["admin-support"] });
  }

  async function close(id: string) {
    await supabase.from("support_tickets").update({ status: "closed" }).eq("id", id);
    qc.invalidateQueries({ queryKey: ["admin-support"] });
  }

  const filtered = filter === "all" ? rows : rows.filter((r) => r.status === filter);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-gold-gradient">Support tickets</h1>
      <div className="flex gap-2 text-xs tracking-luxe">
        {["all", "open", "in_progress", "resolved", "closed"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 border ${filter === s ? "border-gold text-gold" : "border-border/60 text-muted-foreground"}`}
          >
            {s.replace("_", " ")}
          </button>
        ))}
      </div>
      <div className="border border-border/60 divide-y divide-border/60">
        {filtered.map((t) => (
          <div key={t.id} className="p-4">
            <div className="flex justify-between flex-wrap gap-2">
              <div>
                <div className="font-display">{t.subject}</div>
                <div className="text-[10px] tracking-luxe text-muted-foreground">
                  {t.ticket_number} · {t.category} · {new Date(t.created_at).toLocaleDateString()} ·{" "}
                  <span className="text-gold uppercase">{t.status}</span>
                </div>
              </div>
              <div className="flex gap-2 text-xs">
                {t.status !== "closed" && (
                  <button onClick={() => reply(t.id)} className="text-gold">
                    Reply
                  </button>
                )}
                {t.status !== "closed" && (
                  <button onClick={() => close(t.id)} className="text-muted-foreground">
                    Close
                  </button>
                )}
              </div>
            </div>
            <div className="mt-2 text-sm whitespace-pre-wrap">{t.description}</div>
            {t.admin_response && (
              <div className="mt-3 border-l-2 border-gold pl-3 text-sm text-muted-foreground whitespace-pre-wrap">
                {t.admin_response}
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="p-8 text-center text-sm text-muted-foreground">No tickets.</div>
        )}
      </div>
    </div>
  );
}
