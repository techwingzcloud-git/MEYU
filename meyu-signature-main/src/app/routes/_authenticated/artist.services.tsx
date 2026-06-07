import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Power } from "lucide-react";

export const Route = createFileRoute("/_authenticated/artist/services")({
  component: Services,
});

type Pkg = {
  id?: string;
  name: string;
  category: string;
  description: string;
  price: number;
  duration_minutes: number;
  artists_count: number;
  travel_charges: number;
  included: string[];
  status: string;
};

const EMPTY: Pkg = {
  name: "",
  category: "Bridal",
  description: "",
  price: 0,
  duration_minutes: 60,
  artists_count: 1,
  travel_charges: 0,
  included: [],
  status: "active",
};

function Services() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Pkg | null>(null);

  const { data: packages = [] } = useQuery({
    queryKey: ["service-packages", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("service_packages")
        .select("*")
        .eq("artist_id", user!.id)
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  async function save() {
    if (!editing) return;
    const payload = { ...editing, artist_id: user!.id };
    const op = editing.id
      ? supabase.from("service_packages").update(payload).eq("id", editing.id)
      : supabase.from("service_packages").insert(payload);
    const { error } = await op;
    if (error) return toast.error(error.message);
    toast.success("Saved");
    setEditing(null);
    qc.invalidateQueries({ queryKey: ["service-packages"] });
  }

  async function remove(id: string) {
    if (!confirm("Delete this package?")) return;
    await supabase.from("service_packages").delete().eq("id", id);
    qc.invalidateQueries({ queryKey: ["service-packages"] });
  }

  async function toggle(p: { id: string; status: string }) {
    await supabase
      .from("service_packages")
      .update({ status: p.status === "active" ? "inactive" : "active" })
      .eq("id", p.id);
    qc.invalidateQueries({ queryKey: ["service-packages"] });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="font-display text-3xl text-gold-gradient">Service Packages</h1>
        <button
          onClick={() => setEditing({ ...EMPTY })}
          className="bg-gold-gradient text-background px-4 py-2 text-xs tracking-luxe flex items-center gap-2"
        >
          <Plus className="h-4 w-4" /> Add package
        </button>
      </div>

      {packages.length === 0 ? (
        <div className="text-sm text-muted-foreground border border-border/40 p-12 text-center">
          No service packages yet.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {packages.map((p) => (
            <div key={p.id} className="border border-border/60 p-5 flex flex-col">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-[10px] tracking-luxe text-gold">{p.category}</div>
                  <div className="font-display text-lg mt-1">{p.name}</div>
                </div>
                <span
                  className={`text-[10px] tracking-luxe px-2 py-1 border ${p.status === "active" ? "text-emerald-400 border-emerald-400/40" : "text-muted-foreground border-border/60"}`}
                >
                  {p.status}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-2 flex-1">{p.description}</p>
              <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] tracking-luxe text-muted-foreground">
                <div>
                  Price <div className="text-gold text-sm">₹{Number(p.price).toLocaleString()}</div>
                </div>
                <div>
                  Duration <div className="text-foreground text-sm">{p.duration_minutes}m</div>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => setEditing(p as Pkg)}
                  className="text-[10px] tracking-luxe border border-border/60 px-3 py-1.5 flex items-center gap-1 hover:border-gold"
                >
                  <Pencil className="h-3 w-3" /> Edit
                </button>
                <button
                  onClick={() => toggle(p as { id: string; status: string })}
                  className="text-[10px] tracking-luxe border border-border/60 px-3 py-1.5 flex items-center gap-1 hover:border-gold"
                >
                  <Power className="h-3 w-3" />
                </button>
                <button
                  onClick={() => remove(p.id)}
                  className="text-[10px] tracking-luxe border border-border/60 px-3 py-1.5 flex items-center gap-1 hover:border-destructive"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div
          className="fixed inset-0 bg-background/90 z-50 flex items-center justify-center p-4"
          onClick={() => setEditing(null)}
        >
          <div
            className="bg-background border border-gold/40 p-6 max-w-2xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-display text-2xl text-gold-gradient mb-4">
              {editing.id ? "Edit" : "New"} Package
            </h2>
            <div className="grid md:grid-cols-2 gap-3">
              <Inp label="Name" v={editing.name} on={(v) => setEditing({ ...editing, name: v })} />
              <Inp
                label="Category"
                v={editing.category}
                on={(v) => setEditing({ ...editing, category: v })}
              />
              <Inp
                label="Price (₹)"
                type="number"
                v={String(editing.price)}
                on={(v) => setEditing({ ...editing, price: Number(v) || 0 })}
              />
              <Inp
                label="Duration (min)"
                type="number"
                v={String(editing.duration_minutes)}
                on={(v) => setEditing({ ...editing, duration_minutes: Number(v) || 0 })}
              />
              <Inp
                label="Number of artists"
                type="number"
                v={String(editing.artists_count)}
                on={(v) => setEditing({ ...editing, artists_count: Number(v) || 1 })}
              />
              <Inp
                label="Travel charges (₹)"
                type="number"
                v={String(editing.travel_charges)}
                on={(v) => setEditing({ ...editing, travel_charges: Number(v) || 0 })}
              />
            </div>
            <div className="mt-3">
              <label className="text-[10px] tracking-luxe text-muted-foreground">Description</label>
              <textarea
                className="mt-2 w-full bg-background border border-border/60 p-3 text-sm"
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              />
            </div>
            <div className="mt-3">
              <label className="text-[10px] tracking-luxe text-muted-foreground">
                Included services (comma separated)
              </label>
              <input
                className="mt-2 w-full bg-background border border-border/60 px-3 py-2 text-sm"
                value={editing.included.join(", ")}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    included: e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
              />
            </div>
            <div className="mt-6 flex gap-3 justify-end">
              <button
                onClick={() => setEditing(null)}
                className="text-xs tracking-luxe text-muted-foreground px-4 py-2"
              >
                Cancel
              </button>
              <button
                onClick={save}
                className="bg-gold-gradient text-background text-xs tracking-luxe px-6 py-2"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Inp({
  label,
  v,
  on,
  type = "text",
}: {
  label: string;
  v: string;
  on: (v: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="text-[10px] tracking-luxe text-muted-foreground">{label}</label>
      <input
        type={type}
        className="mt-2 w-full bg-background border border-border/60 px-3 py-2 text-sm"
        value={v}
        onChange={(e) => on(e.target.value)}
      />
    </div>
  );
}
