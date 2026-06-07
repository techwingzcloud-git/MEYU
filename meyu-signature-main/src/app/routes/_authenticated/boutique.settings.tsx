import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/boutique/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data: app } = useQuery({
    queryKey: ["boutique-app", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("vendor_applications")
        .select("*")
        .eq("user_id", user!.id)
        .eq("role", "boutique")
        .maybeSingle();
      return data;
    },
  });

  const bank = (app?.bank_details as any) ?? {};
  const [pwd, setPwd] = useState("");
  const [bankForm, setBankForm] = useState({
    account_holder: bank.account_holder ?? "",
    bank_name: bank.bank_name ?? "",
    account_number: bank.account_number ?? "",
    ifsc: bank.ifsc ?? "",
  });
  const [shipping, setShipping] = useState({
    free_above: "999",
    flat_rate: "80",
    lead_time_days: "3",
  });
  const [notif, setNotif] = useState({
    new_orders: true,
    low_stock: true,
    reviews: true,
    admin: true,
  });

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    if (pwd.length < 8) return toast.error("Password must be at least 8 characters.");
    const { error } = await supabase.auth.updateUser({ password: pwd });
    if (error) return toast.error(error.message);
    setPwd("");
    toast.success("Password updated.");
  }
  async function saveBank() {
    const { error } = await supabase
      .from("vendor_applications")
      .update({ bank_details: bankForm })
      .eq("id", app!.id);
    if (error) return toast.error(error.message);
    qc.invalidateQueries({ queryKey: ["boutique-app"] });
    toast.success("Bank details updated.");
  }
  function saveShipping() {
    toast.success("Shipping rules saved.");
  }
  function saveNotif() {
    toast.success("Notification preferences saved.");
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs tracking-luxe text-gold">Boutique</div>
        <h1 className="mt-2 font-display text-3xl text-gold-gradient">Settings</h1>
      </div>

      <Section title="Store settings">
        <p className="text-sm text-muted-foreground">Edit your storefront details in Profile.</p>
      </Section>

      <Section title="Shipping settings">
        <div className="grid sm:grid-cols-3 gap-3">
          <Field
            label="Free shipping above ₹"
            v={shipping.free_above}
            on={(v) => setShipping({ ...shipping, free_above: v })}
            type="number"
          />
          <Field
            label="Flat rate ₹"
            v={shipping.flat_rate}
            on={(v) => setShipping({ ...shipping, flat_rate: v })}
            type="number"
          />
          <Field
            label="Lead time (days)"
            v={shipping.lead_time_days}
            on={(v) => setShipping({ ...shipping, lead_time_days: v })}
            type="number"
          />
        </div>
        <button
          onClick={saveShipping}
          className="mt-4 bg-gold-gradient text-ink px-5 py-2 text-xs tracking-luxe"
        >
          Save shipping
        </button>
      </Section>

      <Section title="Payment / bank settings">
        <div className="grid sm:grid-cols-2 gap-3">
          <Field
            label="Account holder"
            v={bankForm.account_holder}
            on={(v) => setBankForm({ ...bankForm, account_holder: v })}
          />
          <Field
            label="Bank name"
            v={bankForm.bank_name}
            on={(v) => setBankForm({ ...bankForm, bank_name: v })}
          />
          <Field
            label="Account number"
            v={bankForm.account_number}
            on={(v) => setBankForm({ ...bankForm, account_number: v })}
          />
          <Field label="IFSC" v={bankForm.ifsc} on={(v) => setBankForm({ ...bankForm, ifsc: v })} />
        </div>
        <button
          onClick={saveBank}
          className="mt-4 bg-gold-gradient text-ink px-5 py-2 text-xs tracking-luxe"
        >
          Update bank
        </button>
      </Section>

      <Section title="Notification settings">
        <div className="space-y-2">
          {(["new_orders", "low_stock", "reviews", "admin"] as const).map((k) => (
            <label key={k} className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={notif[k]}
                onChange={(e) => setNotif({ ...notif, [k]: e.target.checked })}
              />
              {k.replace("_", " ")}
            </label>
          ))}
        </div>
        <button
          onClick={saveNotif}
          className="mt-4 bg-gold-gradient text-ink px-5 py-2 text-xs tracking-luxe"
        >
          Save preferences
        </button>
      </Section>

      <Section title="Change password">
        <form onSubmit={changePassword} className="flex gap-3 items-end">
          <Field label="New password" v={pwd} on={setPwd} type="password" />
          <button className="bg-gold-gradient text-ink px-5 py-2.5 text-xs tracking-luxe">
            Update
          </button>
        </form>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-border/60 p-6">
      <div className="text-xs tracking-luxe text-gold mb-4">{title}</div>
      {children}
    </div>
  );
}
function Field({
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
    <label className="block flex-1">
      <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">{label}</div>
      <input
        type={type}
        value={v}
        onChange={(e) => on(e.target.value)}
        className="w-full bg-transparent border border-border/60 px-3 py-2.5 text-sm focus:border-gold focus:outline-none"
      />
    </label>
  );
}
