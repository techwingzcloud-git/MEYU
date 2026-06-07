import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Trash2, MapPin } from "lucide-react";

export const Route = createFileRoute("/_authenticated/account/addresses")({
  head: () => ({ meta: [{ title: "My Addresses — MEYU Signature" }] }),
  component: AddressesPage,
});

function AddressesPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    full_name: "",
    mobile: "",
    address_line: "",
    city: "",
    state: "",
    pincode: "",
  });
  const { data: addresses = [], refetch } = useQuery({
    queryKey: ["addresses", user?.id],
    queryFn: async () => {
      const { data } = await supabase
        .from("addresses")
        .select("*")
        .order("is_default", { ascending: false });
      return data || [];
    },
  });
  async function add(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase
      .from("addresses")
      .insert({ user_id: user!.id, ...form, is_default: addresses.length === 0 });
    if (error) {
      toast.error(error.message);
      return;
    }
    setForm({ full_name: "", mobile: "", address_line: "", city: "", state: "", pincode: "" });
    refetch();
    toast.success("Address saved");
  }
  async function remove(id: string) {
    await supabase.from("addresses").delete().eq("id", id);
    refetch();
  }
  return (
    <div className="container-luxe py-16">
      <div className="text-xs tracking-luxe text-gold">Account</div>
      <h1 className="mt-3 font-display text-4xl md:text-5xl">Addresses</h1>
      <div className="mt-10 grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          {addresses.length === 0 ? (
            <div className="text-muted-foreground text-sm">No addresses saved.</div>
          ) : (
            addresses.map((a: any) => (
              <div key={a.id} className="border border-border/60 p-5 flex justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-gold" />{" "}
                    <span className="font-medium">{a.full_name}</span> · {a.mobile}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {a.address_line}, {a.city}, {a.state} - {a.pincode}
                  </div>
                  {a.is_default && (
                    <span className="text-[10px] tracking-luxe text-gold mt-2 inline-block">
                      Default
                    </span>
                  )}
                </div>
                <button
                  onClick={() => remove(a.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
        <form onSubmit={add} className="border border-border/60 p-6 space-y-3">
          <h2 className="font-display text-xl mb-2">Add address</h2>
          {(["full_name", "mobile", "address_line", "city", "state", "pincode"] as const).map(
            (k) => (
              <input
                key={k}
                required
                placeholder={k.replace("_", " ")}
                value={form[k]}
                onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                className="w-full bg-transparent border border-border px-3 py-2 focus:outline-none focus:border-gold text-sm"
              />
            ),
          )}
          <button className="w-full bg-gold-gradient py-2.5 text-xs tracking-luxe text-ink">
            Save
          </button>
        </form>
      </div>
    </div>
  );
}
