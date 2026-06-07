import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/offers")({
  component: AdminOffers,
});

function AdminOffers() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [form, setForm] = useState({
    code: "",
    discount_type: "percent" as "percent" | "fixed",
    discount_value: 10,
    min_order_amount: 0,
    expires_at: "",
  });

  const { data: rows = [] } = useQuery({
    queryKey: ["admin-offers"],
    queryFn: async () => {
      const { data } = await supabase
        .from("coupons")
        .select("*")
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    const { error } = await supabase.from("coupons").insert({
      vendor_id: user.id,
      code: form.code.toUpperCase(),
      discount_type: form.discount_type,
      discount_value: form.discount_value,
      min_order_amount: form.min_order_amount,
      expires_at: form.expires_at || null,
    });
    if (error) return toast.error(error.message);
    setForm({
      code: "",
      discount_type: "percent",
      discount_value: 10,
      min_order_amount: 0,
      expires_at: "",
    });
    toast.success("Coupon created.");
    qc.invalidateQueries({ queryKey: ["admin-offers"] });
  }

  async function toggle(id: string, active: boolean) {
    await supabase.from("coupons").update({ active: !active }).eq("id", id);
    qc.invalidateQueries({ queryKey: ["admin-offers"] });
  }

  async function remove(id: string) {
    if (!confirm("Delete coupon?")) return;
    await supabase.from("coupons").delete().eq("id", id);
    qc.invalidateQueries({ queryKey: ["admin-offers"] });
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-gold-gradient">Coupons &amp; offers</h1>
      <form onSubmit={add} className="grid sm:grid-cols-5 gap-3 border border-border/60 p-4">
        <input
          required
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
          placeholder="CODE"
          className="bg-background border border-border/60 px-3 py-2 text-sm uppercase"
        />
        <select
          value={form.discount_type}
          onChange={(e) =>
            setForm({ ...form, discount_type: e.target.value as "percent" | "fixed" })
          }
          className="bg-background border border-border/60 px-3 py-2 text-sm"
        >
          <option value="percent">% off</option>
          <option value="fixed">₹ off</option>
        </select>
        <input
          type="number"
          value={form.discount_value}
          onChange={(e) => setForm({ ...form, discount_value: Number(e.target.value) })}
          placeholder="Value"
          className="bg-background border border-border/60 px-3 py-2 text-sm"
        />
        <input
          type="number"
          value={form.min_order_amount}
          onChange={(e) => setForm({ ...form, min_order_amount: Number(e.target.value) })}
          placeholder="Min order ₹"
          className="bg-background border border-border/60 px-3 py-2 text-sm"
        />
        <input
          type="date"
          value={form.expires_at}
          onChange={(e) => setForm({ ...form, expires_at: e.target.value })}
          className="bg-background border border-border/60 px-3 py-2 text-sm"
        />
        <button className="bg-gold-gradient text-ink text-xs tracking-luxe flex items-center justify-center gap-2 px-4 py-2 sm:col-span-5">
          <Plus className="h-4 w-4" /> Create coupon
        </button>
      </form>
      <div className="border border-border/60 divide-y divide-border/60">
        {rows.map((c) => (
          <div key={c.id} className="p-4 flex items-center justify-between flex-wrap gap-3">
            <div>
              <div className="font-display tracking-luxe">{c.code}</div>
              <div className="text-[10px] tracking-luxe text-muted-foreground">
                {c.discount_type === "percent"
                  ? `${c.discount_value}% off`
                  : `₹${c.discount_value} off`}{" "}
                · min ₹{c.min_order_amount}
                {c.expires_at ? ` · expires ${new Date(c.expires_at).toLocaleDateString()}` : ""} ·
                used {c.used_count}
              </div>
            </div>
            <div className="flex gap-3 text-xs">
              <button
                onClick={() => toggle(c.id, c.active)}
                className={c.active ? "text-gold" : "text-muted-foreground"}
              >
                {c.active ? "Active" : "Inactive"}
              </button>
              <button
                onClick={() => remove(c.id)}
                className="text-destructive flex items-center gap-1"
              >
                <Trash2 className="h-3 w-3" />
                Delete
              </button>
            </div>
          </div>
        ))}
        {rows.length === 0 && (
          <div className="p-8 text-center text-sm text-muted-foreground">No coupons yet.</div>
        )}
      </div>
    </div>
  );
}
