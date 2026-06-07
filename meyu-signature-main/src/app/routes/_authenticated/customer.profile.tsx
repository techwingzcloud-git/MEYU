import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Check, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/_authenticated/customer/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("*").eq("id", user!.id).maybeSingle();
      return data;
    },
  });

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    date_of_birth: "",
    gender: "",
    avatar_url: "",
  });

  useEffect(() => {
    if (profile) {
      setForm({
        full_name: profile.full_name ?? "",
        email: profile.email ?? "",
        phone: profile.phone ?? "",
        date_of_birth: profile.date_of_birth ?? "",
        gender: profile.gender ?? "",
        avatar_url: profile.avatar_url ?? "",
      });
    }
  }, [profile]);

  const save = useMutation({
    mutationFn: async () => {
      const payload = {
        ...form,
        date_of_birth: form.date_of_birth || null,
      };
      const { error } = await supabase.from("profiles").update(payload).eq("id", user!.id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Profile updated");
      qc.invalidateQueries({ queryKey: ["profile"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const uploadAvatar = async (file: File) => {
    const path = `${user!.id}/avatar-${Date.now()}-${file.name}`;
    const { error } = await supabase.storage
      .from("kyc-documents")
      .upload(path, file, { upsert: true });
    if (error) return toast.error(error.message);
    const { data } = supabase.storage.from("kyc-documents").getPublicUrl(path);
    setForm((f) => ({ ...f, avatar_url: data.publicUrl }));
    toast.success("Photo selected — click save");
  };

  if (isLoading) return <p className="text-sm text-muted-foreground">Loading…</p>;

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-gold-gradient">My Profile</h1>

      <div className="border border-border/60 p-6">
        <div className="flex items-center gap-5">
          <div className="h-20 w-20 rounded-full bg-muted overflow-hidden border border-gold/40">
            {form.avatar_url ? (
              <img src={form.avatar_url} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full grid place-items-center text-xl font-display text-gold">
                {(form.full_name || form.email || "?")[0]?.toUpperCase()}
              </div>
            )}
          </div>
          <label className="text-xs tracking-luxe text-gold cursor-pointer hover:underline">
            Change photo
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && uploadAvatar(e.target.files[0])}
            />
          </label>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          save.mutate();
        }}
        className="grid sm:grid-cols-2 gap-4"
      >
        <Field
          label="Full name"
          value={form.full_name}
          onChange={(v) => setForm({ ...form, full_name: v })}
        />
        <Field
          label="Email"
          type="email"
          value={form.email}
          onChange={(v) => setForm({ ...form, email: v })}
          badge={profile?.email_verified ? <Verified /> : <NotVerified />}
        />
        <Field
          label="Mobile"
          value={form.phone}
          onChange={(v) => setForm({ ...form, phone: v })}
          badge={profile?.mobile_verified ? <Verified /> : <NotVerified />}
        />
        <Field
          label="Date of birth"
          type="date"
          value={form.date_of_birth}
          onChange={(v) => setForm({ ...form, date_of_birth: v })}
        />
        <div>
          <label className="text-[10px] tracking-luxe text-muted-foreground">Gender</label>
          <select
            className="mt-1 w-full bg-background border border-border/60 px-3 py-2.5 text-sm focus:border-gold outline-none"
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
          >
            <option value="">Prefer not to say</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={save.isPending}
            className="bg-gold-gradient px-6 py-3 text-xs tracking-luxe text-ink disabled:opacity-50"
          >
            {save.isPending ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  badge,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  badge?: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="text-[10px] tracking-luxe text-muted-foreground">{label}</label>
        {badge}
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full bg-background border border-border/60 px-3 py-2.5 text-sm focus:border-gold outline-none"
      />
    </div>
  );
}

const Verified = () => (
  <span className="text-[9px] tracking-luxe text-emerald-400 flex items-center gap-1">
    <Check className="h-3 w-3" /> Verified
  </span>
);
const NotVerified = () => (
  <span className="text-[9px] tracking-luxe text-muted-foreground flex items-center gap-1">
    <ShieldAlert className="h-3 w-3" /> Unverified
  </span>
);
