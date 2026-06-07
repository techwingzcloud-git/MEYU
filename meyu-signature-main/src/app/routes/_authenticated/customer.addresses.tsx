import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { MapPin, Plus, Star, Trash2, Pencil } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/customer/addresses")({
  component: AddressesPage,
});

type Addr = {
  id?: string;
  full_name: string;
  mobile: string;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
  is_default: boolean;
};

const EMPTY: Addr = {
  full_name: "",
  mobile: "",
  address_line: "",
  city: "",
  state: "",
  pincode: "",
  is_default: false,
};

function AddressesPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Addr | null>(null);

  const { data: addresses = [] } = useQuery({
    queryKey: ["addresses", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("addresses")
        .select("*")
        .eq("user_id", user!.id)
        .order("is_default", { ascending: false });
      return data ?? [];
    },
  });

  const save = useMutation({
    mutationFn: async (a: Addr) => {
      if (a.id) {
        const { error } = await supabase.from("addresses").update(a).eq("id", a.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("addresses").insert({ ...a, user_id: user!.id });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      toast.success("Saved");
      setEditing(null);
      qc.invalidateQueries({ queryKey: ["addresses"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const setDefault = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("addresses").update({ is_default: true }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["addresses"] }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("addresses").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Removed");
      qc.invalidateQueries({ queryKey: ["addresses"] });
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-gold-gradient">Addresses</h1>
        <button
          onClick={() => setEditing({ ...EMPTY })}
          className="bg-gold-gradient text-ink px-4 py-2 text-xs tracking-luxe inline-flex items-center gap-1.5"
        >
          <Plus className="h-3.5 w-3.5" /> Add address
        </button>
      </div>

      {editing && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            save.mutate(editing);
          }}
          className="border border-gold/40 p-5 grid sm:grid-cols-2 gap-3"
        >
          {(["full_name", "mobile", "address_line", "city", "state", "pincode"] as const).map(
            (k) => (
              <input
                key={k}
                required
                value={editing[k] as string}
                placeholder={k.replace("_", " ")}
                onChange={(e) => setEditing({ ...editing, [k]: e.target.value })}
                className="bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none capitalize"
              />
            ),
          )}
          <label className="flex items-center gap-2 text-xs">
            <input
              type="checkbox"
              checked={editing.is_default}
              onChange={(e) => setEditing({ ...editing, is_default: e.target.checked })}
            />
            Set as default
          </label>
          <div className="sm:col-span-2 flex gap-2">
            <button className="bg-gold-gradient text-ink px-4 py-2 text-xs tracking-luxe">
              Save
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="border border-border/60 px-4 py-2 text-xs tracking-luxe"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {addresses.length === 0 ? (
        <div className="border border-border/60 p-10 text-center">
          <MapPin className="h-8 w-8 text-gold mx-auto" />
          <p className="mt-3 text-sm text-muted-foreground">No addresses saved yet.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          {addresses.map((a) => (
            <div
              key={a.id}
              className={`border p-5 ${a.is_default ? "border-gold/60" : "border-border/60"}`}
            >
              <div className="flex items-start justify-between">
                <div className="font-display text-lg">{a.full_name}</div>
                {a.is_default && (
                  <span className="text-[10px] tracking-luxe text-gold inline-flex items-center gap-1">
                    <Star className="h-3 w-3" /> Default
                  </span>
                )}
              </div>
              <div className="mt-2 text-xs text-muted-foreground">{a.mobile}</div>
              <div className="mt-2 text-sm">{a.address_line}</div>
              <div className="text-sm">
                {a.city}, {a.state} {a.pincode}
              </div>
              <div className="mt-4 flex gap-2 text-[10px] tracking-luxe">
                {!a.is_default && (
                  <button
                    onClick={() => setDefault.mutate(a.id)}
                    className="border border-border/60 px-3 py-1.5 hover:border-gold"
                  >
                    Make default
                  </button>
                )}
                <button
                  onClick={() => setEditing(a)}
                  className="border border-border/60 px-3 py-1.5 hover:border-gold inline-flex items-center gap-1"
                >
                  <Pencil className="h-3 w-3" /> Edit
                </button>
                <button
                  onClick={() => confirm("Delete address?") && remove.mutate(a.id)}
                  className="border border-destructive/40 text-destructive px-3 py-1.5 inline-flex items-center gap-1"
                >
                  <Trash2 className="h-3 w-3" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
