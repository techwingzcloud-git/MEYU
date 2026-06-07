import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { AlertTriangle, AlertOctagon } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/boutique/inventory")({
  component: InventoryPage,
});

function InventoryPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [edits, setEdits] = useState<Record<string, number>>({});

  const { data: products = [] } = useQuery({
    queryKey: ["boutique-inventory", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("products")
        .select("id,name,sku,stock,reserved_stock,low_stock_threshold,status")
        .eq("vendor_id", user!.id)
        .order("name");
      return data ?? [];
    },
  });

  async function saveAll() {
    const updates = Object.entries(edits);
    if (!updates.length) return;
    for (const [id, stock] of updates) {
      await supabase
        .from("products")
        .update({
          stock,
          status: stock === 0 ? "out_of_stock" : "active",
        })
        .eq("id", id);
    }
    setEdits({});
    qc.invalidateQueries({ queryKey: ["boutique-inventory"] });
    qc.invalidateQueries({ queryKey: ["boutique-products"] });
    toast.success(`Updated ${updates.length} item(s).`);
  }

  const lowStock = products.filter((p) => p.stock > 0 && p.stock <= (p.low_stock_threshold ?? 5));
  const outOfStock = products.filter((p) => p.stock === 0);

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs tracking-luxe text-gold">Boutique</div>
        <h1 className="mt-2 font-display text-3xl text-gold-gradient">Inventory</h1>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <Alert color="amber" icon={AlertTriangle} title="Low stock" count={lowStock.length} />
        <Alert color="red" icon={AlertOctagon} title="Out of stock" count={outOfStock.length} />
      </div>

      <div className="border border-border/60">
        <div className="grid grid-cols-[1fr_120px_100px_100px_120px] gap-3 p-3 text-[10px] tracking-luxe text-muted-foreground border-b border-border/60">
          <div>Product</div>
          <div>SKU</div>
          <div>Available</div>
          <div>Reserved</div>
          <div>Update stock</div>
        </div>
        {products.length === 0 ? (
          <div className="p-8 text-center text-sm text-muted-foreground">No products to track.</div>
        ) : (
          products.map((p) => {
            const low = p.stock > 0 && p.stock <= (p.low_stock_threshold ?? 5);
            const out = p.stock === 0;
            return (
              <div
                key={p.id}
                className="grid grid-cols-[1fr_120px_100px_100px_120px] gap-3 p-3 text-sm border-b border-border/40 last:border-0 items-center"
              >
                <div>
                  <div>{p.name}</div>
                  {(low || out) && (
                    <div
                      className={`text-[10px] tracking-luxe mt-0.5 ${out ? "text-destructive" : "text-amber-400"}`}
                    >
                      {out ? "Out of stock" : "Low stock"}
                    </div>
                  )}
                </div>
                <div className="text-xs text-muted-foreground">{p.sku || "—"}</div>
                <div>{p.stock}</div>
                <div className="text-muted-foreground">{p.reserved_stock}</div>
                <input
                  type="number"
                  min={0}
                  defaultValue={p.stock}
                  onChange={(e) => setEdits({ ...edits, [p.id]: Number(e.target.value) })}
                  className="bg-transparent border border-border/60 px-2 py-1 text-sm w-full"
                />
              </div>
            );
          })
        )}
      </div>

      {Object.keys(edits).length > 0 && (
        <div className="sticky bottom-4 flex justify-end">
          <button
            onClick={saveAll}
            className="bg-gold-gradient text-ink px-6 py-2.5 text-xs tracking-luxe"
          >
            Save {Object.keys(edits).length} change(s)
          </button>
        </div>
      )}
    </div>
  );
}

function Alert({
  color,
  icon: Icon,
  title,
  count,
}: {
  color: string;
  icon: typeof AlertTriangle;
  title: string;
  count: number;
}) {
  const cls =
    color === "red"
      ? "border-destructive/40 text-destructive"
      : "border-amber-500/40 text-amber-400";
  return (
    <div className={`border p-5 ${cls}`}>
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5" />
        <div>
          <div className="text-xs tracking-luxe">{title}</div>
          <div className="font-display text-2xl mt-1">{count}</div>
        </div>
      </div>
    </div>
  );
}
