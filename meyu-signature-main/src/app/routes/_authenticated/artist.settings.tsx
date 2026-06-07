import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/artist/settings")({
  component: Settings,
});

function Settings() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [pw, setPw] = useState("");
  const [notify, setNotify] = useState({ booking: true, payment: true, marketing: false });

  const { data: app } = useQuery({
    queryKey: ["artist-bank", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("vendor_applications")
        .select("bank_details")
        .eq("user_id", user!.id)
        .eq("role", "artist")
        .maybeSingle();
      return data;
    },
  });

  const bank = (app?.bank_details as Record<string, string>) ?? {};
  const [bankForm, setBankForm] = useState({
    account_name: bank.account_name ?? "",
    account_number: bank.account_number ?? "",
    ifsc: bank.ifsc ?? "",
    bank_name: bank.bank_name ?? "",
  });

  async function changePassword() {
    if (pw.length < 6) return toast.error("Password too short");
    const { error } = await supabase.auth.updateUser({ password: pw });
    if (error) return toast.error(error.message);
    toast.success("Password updated");
    setPw("");
  }
  async function saveBank() {
    const { error } = await supabase
      .from("vendor_applications")
      .update({ bank_details: bankForm })
      .eq("user_id", user!.id)
      .eq("role", "artist");
    if (error) return toast.error(error.message);
    toast.success("Bank details saved");
    qc.invalidateQueries({ queryKey: ["artist-bank"] });
  }

  return (
    <div className="space-y-8">
      <h1 className="font-display text-3xl text-gold-gradient">Settings</h1>

      <Section title="Change Password">
        <div className="flex gap-2 max-w-md">
          <input
            type="password"
            placeholder="New password"
            className="flex-1 bg-background border border-border/60 px-3 py-2 text-sm"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
          />
          <button
            onClick={changePassword}
            className="bg-gold-gradient text-background px-4 text-xs tracking-luxe"
          >
            Update
          </button>
        </div>
      </Section>

      <Section title="Bank / Payment Settings">
        <div className="grid md:grid-cols-2 gap-3">
          <Inp
            label="Account holder"
            v={bankForm.account_name}
            on={(v) => setBankForm({ ...bankForm, account_name: v })}
          />
          <Inp
            label="Account number"
            v={bankForm.account_number}
            on={(v) => setBankForm({ ...bankForm, account_number: v })}
          />
          <Inp label="IFSC" v={bankForm.ifsc} on={(v) => setBankForm({ ...bankForm, ifsc: v })} />
          <Inp
            label="Bank name"
            v={bankForm.bank_name}
            on={(v) => setBankForm({ ...bankForm, bank_name: v })}
          />
        </div>
        <button
          onClick={saveBank}
          className="mt-3 bg-gold-gradient text-background px-6 py-2 text-xs tracking-luxe"
        >
          Save Bank Details
        </button>
      </Section>

      <Section title="Notification Preferences">
        {(
          [
            ["booking", "Booking updates"],
            ["payment", "Payment alerts"],
            ["marketing", "Marketing & tips"],
          ] as const
        ).map(([k, l]) => (
          <label key={k} className="flex items-center gap-3 text-sm py-2">
            <input
              type="checkbox"
              checked={notify[k]}
              onChange={(e) => setNotify({ ...notify, [k]: e.target.checked })}
            />
            {l}
          </label>
        ))}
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
function Inp({ label, v, on }: { label: string; v: string; on: (v: string) => void }) {
  return (
    <div>
      <label className="text-[10px] tracking-luxe text-muted-foreground">{label}</label>
      <input
        className="mt-2 w-full bg-background border border-border/60 px-3 py-2 text-sm"
        value={v}
        onChange={(e) => on(e.target.value)}
      />
    </div>
  );
}
