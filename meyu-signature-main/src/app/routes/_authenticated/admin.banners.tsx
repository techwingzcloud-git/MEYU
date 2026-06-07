import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/banners")({
  component: AdminBanners,
});

function AdminBanners() {
  const qc = useQueryClient();
  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    image_url: "",
    link_url: "",
    placement: "hero",
    starts_at: "",
    ends_at: "",
  });

  const { data: rows = [] } = useQuery({
    queryKey: ["admin-banners"],
    queryFn: async () => {
      const { data } = await supabase.from("banners").select("*").order("sort_order");
      return data ?? [];
    },
  });

  async function add(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.from("banners").insert({
      title: form.title,
      subtitle: form.subtitle || null,
      image_url: form.image_url,
      link_url: form.link_url || null,
      placement: form.placement,
      starts_at: form.starts_at || null,
      ends_at: form.ends_at || null,
    });
    if (error) return toast.error(error.message);
    setForm({
      title: "",
      subtitle: "",
      image_url: "",
      link_url: "",
      placement: "hero",
      starts_at: "",
      ends_at: "",
    });
    toast.success("Banner created.");
    qc.invalidateQueries({ queryKey: ["admin-banners"] });
  }

  async function toggle(id: string, active: boolean) {
    await supabase.from("banners").update({ active: !active }).eq("id", id);
    qc.invalidateQueries({ queryKey: ["admin-banners"] });
  }

  async function remove(id: string) {
    if (!confirm("Delete banner?")) return;
    await supabase.from("banners").delete().eq("id", id);
    qc.invalidateQueries({ queryKey: ["admin-banners"] });
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-gold-gradient">Banners</h1>
      <form onSubmit={add} className="grid sm:grid-cols-2 gap-3 border border-border/60 p-4">
        <input
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Title"
          className="bg-background border border-border/60 px-3 py-2 text-sm"
        />
        <input
          value={form.subtitle}
          onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
          placeholder="Subtitle"
          className="bg-background border border-border/60 px-3 py-2 text-sm"
        />
        <input
          required
          value={form.image_url}
          onChange={(e) => setForm({ ...form, image_url: e.target.value })}
          placeholder="Image URL"
          className="bg-background border border-border/60 px-3 py-2 text-sm sm:col-span-2"
        />
        <input
          value={form.link_url}
          onChange={(e) => setForm({ ...form, link_url: e.target.value })}
          placeholder="Link URL"
          className="bg-background border border-border/60 px-3 py-2 text-sm"
        />
        <select
          value={form.placement}
          onChange={(e) => setForm({ ...form, placement: e.target.value })}
          className="bg-background border border-border/60 px-3 py-2 text-sm"
        >
          <option value="hero">Hero</option>
          <option value="promo">Promo</option>
          <option value="category">Category</option>
        </select>
        <input
          type="date"
          value={form.starts_at}
          onChange={(e) => setForm({ ...form, starts_at: e.target.value })}
          className="bg-background border border-border/60 px-3 py-2 text-sm"
        />
        <input
          type="date"
          value={form.ends_at}
          onChange={(e) => setForm({ ...form, ends_at: e.target.value })}
          className="bg-background border border-border/60 px-3 py-2 text-sm"
        />
        <button className="bg-gold-gradient text-ink text-xs tracking-luxe flex items-center justify-center gap-2 px-4 py-2 sm:col-span-2">
          <Plus className="h-4 w-4" /> Add banner
        </button>
      </form>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {rows.map((b) => (
          <div key={b.id} className="border border-border/60 overflow-hidden">
            <div className="aspect-[16/9] bg-muted">
              {b.image_url && (
                <img src={b.image_url} alt="" className="w-full h-full object-cover" />
              )}
            </div>
            <div className="p-4">
              <div className="font-display">{b.title}</div>
              <div className="text-[10px] tracking-luxe text-muted-foreground uppercase">
                {b.placement}
              </div>
              <div className="mt-3 flex justify-between text-xs">
                <button
                  onClick={() => toggle(b.id, b.active)}
                  className={b.active ? "text-gold" : "text-muted-foreground"}
                >
                  {b.active ? "Active" : "Inactive"}
                </button>
                <button
                  onClick={() => remove(b.id)}
                  className="text-destructive flex items-center gap-1"
                >
                  <Trash2 className="h-3 w-3" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {rows.length === 0 && (
          <div className="border border-border/60 p-8 text-center text-sm text-muted-foreground sm:col-span-2 lg:col-span-3">
            No banners yet.
          </div>
        )}
      </div>
    </div>
  );
}
