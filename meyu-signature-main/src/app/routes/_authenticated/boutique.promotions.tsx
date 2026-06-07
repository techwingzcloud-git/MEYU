import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { toast } from "sonner";
import { Plus, Trash2, X } from "lucide-react";

export const Route = createFileRoute("/_authenticated/boutique/promotions")({
  component: PromotionsPage,
});

function PromotionsPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);

  const { data: coupons = [] } = useQuery({
    queryKey: ["coupons", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("coupons")
        .select("*")
        .eq("vendor_id", user!.id)
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  async function remove(id: string) {
    await supabase.from("coupons").delete().eq("id", id);
    qc.invalidateQueries({ queryKey: ["coupons"] });
  }
  async function toggle(id: string, active: boolean) {
    await supabase.from("coupons").update({ active: !active }).eq("id", id);
    qc.invalidateQueries({ queryKey: ["coupons"] });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <div className="text-xs tracking-luxe text-gold">Boutique</div>
          <h1 className="mt-2 font-display text-3xl text-gold-gradient">Promotions</h1>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="bg-gold-gradient text-ink px-5 py-2.5 text-xs tracking-luxe flex items-center gap-2"
        >
          <Plus className="h-4 w-4" /> Create coupon
        </button>
      </div>

      {coupons.length === 0 ? (
        <div className="border border-border/60 p-12 text-center text-sm text-muted-foreground">
          No promotions yet. Create flash sales, discount coupons, and seasonal campaigns.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          {coupons.map((c) => (
            <div key={c.id} className="border border-border/60 p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-display text-xl text-gold-gradient">{c.code}</div>
                  <div className="text-xs text-muted-foreground mt-1">{c.description || "—"}</div>
                </div>
                <button
                  onClick={() => remove(c.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 text-sm">
                {c.discount_type === "percent"
                  ? `${c.discount_value}% off`
                  : `₹${c.discount_value} off`}
                {c.min_order_amount > 0 && (
                  <span className="text-muted-foreground"> · min ₹{c.min_order_amount}</span>
                )}
              </div>
              <div className="mt-2 text-[10px] tracking-luxe text-muted-foreground">
                {c.expires_at
                  ? `Expires ${new Date(c.expires_at).toLocaleDateString()}`
                  : "No expiry"}
                {c.usage_limit ? ` · ${c.used_count}/${c.usage_limit} used` : ""}
              </div>
              <button
                onClick={() => toggle(c.id, c.active)}
                className={`mt-3 text-[10px] tracking-luxe border px-2 py-1 ${c.active ? "border-emerald-400/40 text-emerald-400" : "border-border/60 text-muted-foreground"}`}
              >
                {c.active ? "Active" : "Paused"}
              </button>
            </div>
          ))}
        </div>
      )}

      {open && (
        <CouponDialog
          onClose={() => setOpen(false)}
          onSaved={() => qc.invalidateQueries({ queryKey: ["coupons"] })}
        />
      )}
    </div>
  );
}

function CouponDialog({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const { user } = useAuth();
  const [f, setF] = useState({
    code: "",
    description: "",
    discount_type: "percent" as "percent" | "fixed",
    discount_value: "10",
    min_order_amount: "0",
    usage_limit: "",
    expires_at: "",
  });
  const [saving, setSaving] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const { error } = await supabase.from("coupons").insert({
      vendor_id: user!.id,
      code: f.code.toUpperCase(),
      description: f.description || null,
      discount_type: f.discount_type,
      discount_value: Number(f.discount_value),
      min_order_amount: Number(f.min_order_amount) || 0,
      usage_limit: f.usage_limit ? Number(f.usage_limit) : null,
      expires_at: f.expires_at ? new Date(f.expires_at).toISOString() : null,
    });
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success("Coupon created.");
    onSaved();
    onClose();
  }
  return (
    <div className="fixed inset-0 z-50 bg-background/95 grid place-items-center p-4">
      <form
        onSubmit={submit}
        className="w-full max-w-lg border border-border/60 bg-background p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl text-gold-gradient">New coupon</h2>
          <button type="button" onClick={onClose} className="text-muted-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>
        <In label="Code" v={f.code} on={(v) => setF({ ...f, code: v })} required />
        <In label="Description" v={f.description} on={(v) => setF({ ...f, description: v })} />
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">Type</div>
            <select
              value={f.discount_type}
              onChange={(e) => setF({ ...f, discount_type: e.target.value as any })}
              className="w-full bg-transparent border border-border/60 px-3 py-2.5 text-sm"
            >
              <option value="percent" className="bg-background">
                Percent
              </option>
              <option value="fixed" className="bg-background">
                Fixed ₹
              </option>
            </select>
          </label>
          <In
            label="Value"
            v={f.discount_value}
            on={(v) => setF({ ...f, discount_value: v })}
            type="number"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <In
            label="Min order ₹"
            v={f.min_order_amount}
            on={(v) => setF({ ...f, min_order_amount: v })}
            type="number"
          />
          <In
            label="Usage limit"
            v={f.usage_limit}
            on={(v) => setF({ ...f, usage_limit: v })}
            type="number"
          />
        </div>
        <In
          label="Expires at"
          v={f.expires_at}
          on={(v) => setF({ ...f, expires_at: v })}
          type="datetime-local"
        />
        <button
          disabled={saving}
          className="bg-gold-gradient text-ink px-6 py-2.5 text-xs tracking-luxe disabled:opacity-50"
        >
          {saving ? "Saving…" : "Create coupon"}
        </button>
      </form>
    </div>
  );
}
function In({
  label,
  v,
  on,
  type = "text",
  required,
}: {
  label: string;
  v: string;
  on: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">{label}</div>
      <input
        type={type}
        value={v}
        required={required}
        onChange={(e) => on(e.target.value)}
        className="w-full bg-transparent border border-border/60 px-3 py-2.5 text-sm focus:border-gold focus:outline-none"
      />
    </label>
  );
}
