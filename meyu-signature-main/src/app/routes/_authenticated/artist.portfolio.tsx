import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Upload, Trash2 } from "lucide-react";

export const Route = createFileRoute("/_authenticated/artist/portfolio")({
  component: Portfolio,
});

const CATEGORIES = [
  "Bridal Looks",
  "Engagement Looks",
  "Reception Looks",
  "Party Makeup",
  "Fashion Shoots",
  "Before & After",
];

function Portfolio() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [items, setItems] = useState<Record<string, string[]>>({});

  const { data: profile } = useQuery({
    queryKey: ["artist-profile-portfolio", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("artist_profiles")
        .select("social_links")
        .eq("user_id", user!.id)
        .maybeSingle();
      return data;
    },
  });

  useEffect(() => {
    const links = (profile?.social_links as Record<string, unknown>) ?? {};
    const folio = (links.portfolio as Record<string, string[]>) ?? {};
    setItems(folio);
  }, [profile]);

  async function persist(next: Record<string, string[]>) {
    setItems(next);
    const links = (profile?.social_links as Record<string, unknown>) ?? {};
    await supabase.from("artist_profiles").upsert(
      {
        user_id: user!.id,
        social_links: { ...links, portfolio: next },
      },
      { onConflict: "user_id" },
    );
    qc.invalidateQueries({ queryKey: ["artist-profile-portfolio"] });
  }

  async function upload(file: File) {
    const path = `${user!.id}/portfolio/${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from("product-media").upload(path, file);
    if (error) return toast.error(error.message);
    const { data } = supabase.storage.from("product-media").getPublicUrl(path);
    const next = { ...items, [category]: [...(items[category] ?? []), data.publicUrl] };
    await persist(next);
    toast.success("Uploaded");
  }

  async function remove(url: string) {
    const next = { ...items, [category]: (items[category] ?? []).filter((x) => x !== url) };
    await persist(next);
  }

  const current = items[category] ?? [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="font-display text-3xl text-gold-gradient">Portfolio</h1>
        <label className="border border-gold text-gold text-xs tracking-luxe px-4 py-2 cursor-pointer flex items-center gap-2 hover:bg-gold/5">
          <Upload className="h-4 w-4" /> Upload to {category}
          <input
            type="file"
            accept="image/*,video/*"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`text-[10px] tracking-luxe px-3 py-1 border ${category === c ? "bg-gold/10 text-gold border-gold" : "border-border/60 text-muted-foreground"}`}
          >
            {c} ({(items[c] ?? []).length})
          </button>
        ))}
      </div>

      {current.length === 0 ? (
        <div className="text-sm text-muted-foreground border border-border/40 p-12 text-center">
          No items in {category}.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {current.map((url) => (
            <div
              key={url}
              className="relative group aspect-square border border-border/60 overflow-hidden"
            >
              {url.match(/\.(mp4|webm|mov)$/i) ? (
                <video src={url} className="w-full h-full object-cover" controls />
              ) : (
                <img src={url} alt="" className="w-full h-full object-cover" />
              )}
              <button
                onClick={() => remove(url)}
                className="absolute top-2 right-2 bg-destructive/80 p-1.5 opacity-0 group-hover:opacity-100 transition"
              >
                <Trash2 className="h-3 w-3 text-white" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
