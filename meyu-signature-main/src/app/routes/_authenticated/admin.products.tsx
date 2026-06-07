import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useState } from "react";
import { Star, Check, X, Trash2 } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/products")({
  component: AdminProducts,
});

function AdminProducts() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState("all");

  const { data: rows = [] } = useQuery({
    queryKey: ["admin-products"],
    queryFn: async () => {
      const { data } = await supabase
        .from("products")
        .select("id,name,category,price,stock,status,admin_status,featured,images,vendor_id")
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const filtered = rows.filter((r) => filter === "all" || r.admin_status === filter);

  async function update(id: string, patch: { admin_status?: string; featured?: boolean }) {
    const { error } = await supabase.from("products").update(patch).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Product updated.");
    qc.invalidateQueries({ queryKey: ["admin-products"] });
  }

  async function remove(id: string) {
    if (!confirm("Delete this product?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted.");
    qc.invalidateQueries({ queryKey: ["admin-products"] });
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-gold-gradient">Products</h1>
      <div className="flex gap-2 text-xs tracking-luxe">
        {["all", "pending", "approved", "rejected"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 border ${filter === s ? "border-gold text-gold" : "border-border/60 text-muted-foreground"}`}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="border border-border/60 divide-y divide-border/60">
        {filtered.map((p) => (
          <div key={p.id} className="p-4 flex items-center gap-4 flex-wrap">
            <div className="w-14 h-14 bg-muted overflow-hidden">
              {p.images?.[0] && (
                <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
              )}
            </div>
            <div className="flex-1 min-w-[200px]">
              <div className="font-display">{p.name}</div>
              <div className="text-[10px] tracking-luxe text-muted-foreground">
                {p.category} · ₹{Number(p.price).toLocaleString()} · stock {p.stock} ·{" "}
                <span className="text-gold uppercase">{p.admin_status}</span>
                {p.featured && <span className="ml-2 text-gold">★ featured</span>}
              </div>
            </div>
            <div className="flex gap-2 text-xs">
              <button
                onClick={() => update(p.id, { admin_status: "approved" })}
                className="border border-gold/60 text-gold px-2 py-1 flex items-center gap-1"
              >
                <Check className="h-3 w-3" />
                Approve
              </button>
              <button
                onClick={() => update(p.id, { admin_status: "rejected" })}
                className="border border-border/60 text-muted-foreground px-2 py-1 flex items-center gap-1"
              >
                <X className="h-3 w-3" />
                Reject
              </button>
              <button
                onClick={() => update(p.id, { featured: !p.featured })}
                className="border border-border/60 px-2 py-1 flex items-center gap-1 hover:text-gold"
              >
                <Star className="h-3 w-3" />
                {p.featured ? "Unfeature" : "Feature"}
              </button>
              <button
                onClick={() => remove(p.id)}
                className="border border-border/60 text-destructive px-2 py-1 flex items-center gap-1"
              >
                <Trash2 className="h-3 w-3" />
                Delete
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="p-8 text-center text-sm text-muted-foreground">No products.</div>
        )}
      </div>
    </div>
  );
}
