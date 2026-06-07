import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Upload } from "lucide-react";

export const Route = createFileRoute("/_authenticated/artist/profile")({
  component: ArtistProfile,
});

const SPECIALIZATIONS = [
  "Bridal Makeup",
  "Engagement Makeup",
  "Reception Makeup",
  "Party Makeup",
  "Fashion Makeup",
  "HD Makeup",
  "Airbrush Makeup",
  "Celebrity Makeup",
];

function ArtistProfile() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const { data: profile } = useQuery({
    queryKey: ["artist-profile", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("artist_profiles")
        .select("*")
        .eq("user_id", user!.id)
        .maybeSingle();
      return data;
    },
  });

  const [form, setForm] = useState({
    display_name: "",
    bio: "",
    experience_years: 0,
    profile_image: "",
    banner_image: "",
    city: "",
    address: "",
    instagram: "",
    facebook: "",
    website: "",
    specializations: [] as string[],
  });

  useEffect(() => {
    if (profile) {
      const social = (profile.social_links as Record<string, string>) ?? {};
      setForm({
        display_name: profile.display_name ?? "",
        bio: profile.bio ?? "",
        experience_years: profile.experience_years ?? 0,
        profile_image: profile.profile_image ?? "",
        banner_image: profile.banner_image ?? "",
        city: profile.city ?? "",
        address: profile.address ?? "",
        instagram: social.instagram ?? "",
        facebook: social.facebook ?? "",
        website: social.website ?? "",
        specializations: profile.specializations ?? [],
      });
    }
  }, [profile]);

  async function upload(field: "profile_image" | "banner_image", file: File) {
    const path = `${user!.id}/${field}-${Date.now()}-${file.name}`;
    const { error } = await supabase.storage
      .from("product-media")
      .upload(path, file, { upsert: true });
    if (error) return toast.error(error.message);
    const { data } = supabase.storage.from("product-media").getPublicUrl(path);
    setForm((f) => ({ ...f, [field]: data.publicUrl }));
  }

  async function save() {
    const payload = {
      user_id: user!.id,
      display_name: form.display_name,
      bio: form.bio,
      experience_years: Number(form.experience_years),
      profile_image: form.profile_image,
      banner_image: form.banner_image,
      city: form.city,
      address: form.address,
      specializations: form.specializations,
      social_links: { instagram: form.instagram, facebook: form.facebook, website: form.website },
    };
    const { error } = await supabase
      .from("artist_profiles")
      .upsert(payload, { onConflict: "user_id" });
    if (error) return toast.error(error.message);
    toast.success("Profile saved");
    qc.invalidateQueries({ queryKey: ["artist-profile"] });
  }

  function toggleSpec(s: string) {
    setForm((f) => ({
      ...f,
      specializations: f.specializations.includes(s)
        ? f.specializations.filter((x) => x !== s)
        : [...f.specializations, s],
    }));
  }

  return (
    <div className="space-y-8">
      <h1 className="font-display text-3xl text-gold-gradient">Artist Profile</h1>

      <div className="border border-border/60 overflow-hidden">
        <div className="h-40 bg-gold/10 relative">
          {form.banner_image && (
            <img src={form.banner_image} alt="" className="w-full h-full object-cover" />
          )}
          <label className="absolute bottom-2 right-2 bg-background/80 px-3 py-1 text-[10px] tracking-luxe text-gold cursor-pointer flex items-center gap-1">
            <Upload className="h-3 w-3" /> Banner
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && upload("banner_image", e.target.files[0])}
            />
          </label>
        </div>
        <div className="p-6 flex gap-4 items-end -mt-12">
          <div className="w-24 h-24 border border-gold bg-background overflow-hidden">
            {form.profile_image && (
              <img src={form.profile_image} alt="" className="w-full h-full object-cover" />
            )}
          </div>
          <label className="text-[10px] tracking-luxe text-gold cursor-pointer flex items-center gap-1 mb-2">
            <Upload className="h-3 w-3" /> Profile photo
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && upload("profile_image", e.target.files[0])}
            />
          </label>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field
          label="Display name"
          v={form.display_name}
          on={(v) => setForm({ ...form, display_name: v })}
        />
        <Field
          label="Experience (years)"
          v={String(form.experience_years)}
          on={(v) => setForm({ ...form, experience_years: Number(v) || 0 })}
          type="number"
        />
        <Field label="City" v={form.city} on={(v) => setForm({ ...form, city: v })} />
        <Field label="Address" v={form.address} on={(v) => setForm({ ...form, address: v })} />
        <Field
          label="Instagram"
          v={form.instagram}
          on={(v) => setForm({ ...form, instagram: v })}
        />
        <Field label="Facebook" v={form.facebook} on={(v) => setForm({ ...form, facebook: v })} />
        <Field label="Website" v={form.website} on={(v) => setForm({ ...form, website: v })} />
      </div>

      <div>
        <label className="text-[10px] tracking-luxe text-muted-foreground">Bio</label>
        <textarea
          className="mt-2 w-full bg-background border border-border/60 p-3 text-sm min-h-[120px]"
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
        />
      </div>

      <div>
        <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">Specializations</div>
        <div className="flex flex-wrap gap-2">
          {SPECIALIZATIONS.map((s) => {
            const on = form.specializations.includes(s);
            return (
              <button
                key={s}
                onClick={() => toggleSpec(s)}
                className={`text-[10px] tracking-luxe px-3 py-1 border transition ${on ? "bg-gold/10 text-gold border-gold" : "border-border/60 text-muted-foreground hover:text-gold"}`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      <button
        onClick={save}
        className="bg-gold-gradient text-background px-6 py-2 text-xs tracking-luxe"
      >
        Save Profile
      </button>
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
