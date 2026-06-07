import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/categories")({
  component: AdminCategories,
});

function AdminCategories() {
  const qc = useQueryClient();
  const [form, setForm] = useState({ name: "", slug: "", type: "product" });

  const { data: rows = [] } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: async () => {
      const { data } = await supabase.from("categories").select("*").order("sort_order");
      return data ?? [];
    },
  });

  async function add(e: React.FormEvent) {
    e.preventDefault();
    const slug = form.slug || form.name.toLowerCase().replace(/\s+/g, "-");
    const { error } = await supabase
      .from("categories")
      .insert({ name: form.name, slug, type: form.type });
    if (error) return toast.error(error.message);
    setForm({ name: "", slug: "", type: "product" });
    toast.success("Category added.");
    qc.invalidateQueries({ queryKey: ["admin-categories"] });
  }

  async function remove(id: string) {
    if (!confirm("Delete category?")) return;
    await supabase.from("categories").delete().eq("id", id);
    qc.invalidateQueries({ queryKey: ["admin-categories"] });
  }

  async function toggle(id: string, active: boolean) {
    await supabase.from("categories").update({ active: !active }).eq("id", id);
    qc.invalidateQueries({ queryKey: ["admin-categories"] });
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-gold-gradient">Categories</h1>
      <form onSubmit={add} className="grid sm:grid-cols-4 gap-3 border border-border/60 p-4">
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          placeholder="Name"
          className="bg-background border border-border/60 px-3 py-2 text-sm"
        />
        <input
          value={form.slug}
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
          placeholder="Slug (auto)"
          className="bg-background border border-border/60 px-3 py-2 text-sm"
        />
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="bg-background border border-border/60 px-3 py-2 text-sm"
        >
          <option value="product">Product</option>
          <option value="service">Service</option>
        </select>
        <button className="bg-gold-gradient text-ink text-xs tracking-luxe flex items-center justify-center gap-2 px-4 py-2">
          <Plus className="h-4 w-4" /> Add
        </button>
      </form>
      <div className="border border-border/60 divide-y divide-border/60">
        {rows.map((c) => (
          <div key={c.id} className="p-4 flex items-center justify-between flex-wrap gap-3">
            <div>
              <div className="font-display">{c.name}</div>
              <div className="text-[10px] tracking-luxe text-muted-foreground">
                {c.slug} · {c.type}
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
          <div className="p-8 text-center text-sm text-muted-foreground">No categories yet.</div>
        )}
      </div>
    </div>
  );
}
