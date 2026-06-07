import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/boutique/profile")({
  component: BoutiqueProfile,
});

function BoutiqueProfile() {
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

  const [form, setForm] = useState({
    business_name: "",
    full_name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    description: "",
    instagram: "",
    website: "",
  });

  useEffect(() => {
    if (!app) return;
    const social = (app.social_links as any) ?? {};
    setForm({
      business_name: app.business_name ?? "",
      full_name: app.full_name ?? "",
      phone: app.phone ?? "",
      email: app.email ?? "",
      address: app.address ?? "",
      city: app.city ?? "",
      description: app.description ?? "",
      instagram: social.instagram ?? "",
      website: social.website ?? "",
    });
  }, [app]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!app) return;
    const { error } = await supabase
      .from("vendor_applications")
      .update({
        business_name: form.business_name,
        full_name: form.full_name,
        phone: form.phone,
        email: form.email,
        address: form.address,
        city: form.city,
        description: form.description,
        social_links: { instagram: form.instagram, website: form.website },
      })
      .eq("id", app.id);
    if (error) return toast.error(error.message);
    toast.success("Profile updated.");
    qc.invalidateQueries({ queryKey: ["boutique-app"] });
  }

  async function uploadMedia(kind: "logo" | "banner", file: File) {
    const path = `${user!.id}/boutique/${kind}/${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from("kyc-documents").upload(path, file);
    if (error) return toast.error(error.message);
    const newDocs = [...(app?.document_urls ?? []), path];
    await supabase.from("vendor_applications").update({ document_urls: newDocs }).eq("id", app!.id);
    toast.success(`${kind} updated.`);
    qc.invalidateQueries({ queryKey: ["boutique-app"] });
  }

  const bank = (app?.bank_details as any) ?? {};

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs tracking-luxe text-gold">Boutique</div>
        <h1 className="mt-2 font-display text-3xl text-gold-gradient">Profile</h1>
      </div>

      <form onSubmit={save} className="grid sm:grid-cols-2 gap-4 border border-border/60 p-6">
        <Input
          label="Boutique name"
          value={form.business_name}
          onChange={(v) => setForm({ ...form, business_name: v })}
        />
        <Input
          label="Owner name"
          value={form.full_name}
          onChange={(v) => setForm({ ...form, full_name: v })}
        />
        <Input label="Mobile" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
        <Input label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
        <Input label="City" value={form.city} onChange={(v) => setForm({ ...form, city: v })} />
        <Input
          label="Instagram"
          value={form.instagram}
          onChange={(v) => setForm({ ...form, instagram: v })}
        />
        <Input
          label="Website"
          value={form.website}
          onChange={(v) => setForm({ ...form, website: v })}
        />
        <Textarea
          label="Address"
          value={form.address}
          onChange={(v) => setForm({ ...form, address: v })}
        />
        <Textarea
          label="Description"
          value={form.description}
          onChange={(v) => setForm({ ...form, description: v })}
        />
        <div className="sm:col-span-2">
          <button className="bg-gold-gradient text-ink px-6 py-2.5 text-xs tracking-luxe">
            Save changes
          </button>
        </div>
      </form>

      <div className="grid sm:grid-cols-2 gap-4">
        <Upload label="Update logo" onPick={(f) => uploadMedia("logo", f)} />
        <Upload label="Update banner" onPick={(f) => uploadMedia("banner", f)} />
      </div>

      <div className="border border-border/60 p-6">
        <div className="text-xs tracking-luxe text-muted-foreground mb-4">Documents on file</div>
        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <Info label="Aadhaar" value={app?.aadhaar} />
          <Info label="PAN" value={app?.pan} />
          <Info label="Bank holder" value={bank.account_holder} />
          <Info label="Bank name" value={bank.bank_name} />
          <Info label="Account number" value={bank.account_number} />
          <Info label="IFSC" value={bank.ifsc} />
        </div>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">{label}</div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border border-border/60 px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
      />
    </label>
  );
}
function Textarea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block sm:col-span-2">
      <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">{label}</div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        className="w-full bg-transparent border border-border/60 px-4 py-2.5 text-sm focus:border-gold focus:outline-none resize-none"
      />
    </label>
  );
}
function Upload({ label, onPick }: { label: string; onPick: (f: File) => void }) {
  return (
    <label className="border border-border/60 p-5 cursor-pointer hover:border-gold transition block">
      <div className="text-xs tracking-luxe text-gold">{label}</div>
      <div className="mt-2 text-[10px] text-muted-foreground">Choose an image to upload</div>
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onPick(f);
        }}
      />
    </label>
  );
}
function Info({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <div className="text-[10px] tracking-luxe text-muted-foreground">{label}</div>
      <div className="mt-1">{value || "—"}</div>
    </div>
  );
}
