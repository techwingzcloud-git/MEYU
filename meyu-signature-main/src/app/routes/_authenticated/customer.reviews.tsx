import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Star, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/customer/reviews")({
  component: ReviewsPage,
});

const TARGETS = ["product", "boutique", "artist", "seller"] as const;

function ReviewsPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [form, setForm] = useState({
    target_type: "product" as (typeof TARGETS)[number],
    target_id: "",
    target_name: "",
    rating: 5,
    comment: "",
  });

  const { data: reviews = [] } = useQuery({
    queryKey: ["my-reviews", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("reviews")
        .select("*")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const create = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("reviews").insert({ ...form, user_id: user!.id });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Review posted");
      setForm({ target_type: "product", target_id: "", target_name: "", rating: 5, comment: "" });
      qc.invalidateQueries({ queryKey: ["my-reviews"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("reviews").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["my-reviews"] }),
  });

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-gold-gradient">Reviews & Ratings</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          create.mutate();
        }}
        className="border border-border/60 p-5 grid sm:grid-cols-2 gap-3"
      >
        <select
          className="bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none"
          value={form.target_type}
          onChange={(e) =>
            setForm({ ...form, target_type: e.target.value as (typeof TARGETS)[number] })
          }
        >
          {TARGETS.map((t) => (
            <option key={t} value={t} className="capitalize">
              {t}
            </option>
          ))}
        </select>
        <input
          required
          placeholder="Item ID / reference"
          value={form.target_id}
          onChange={(e) => setForm({ ...form, target_id: e.target.value })}
          className="bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none"
        />
        <input
          placeholder="Item name (optional)"
          value={form.target_name}
          onChange={(e) => setForm({ ...form, target_name: e.target.value })}
          className="bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none sm:col-span-2"
        />
        <div className="flex items-center gap-1 sm:col-span-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" onClick={() => setForm({ ...form, rating: n })}>
              <Star
                className={`h-5 w-5 ${n <= form.rating ? "fill-gold text-gold" : "text-muted-foreground"}`}
              />
            </button>
          ))}
        </div>
        <textarea
          placeholder="Your review"
          value={form.comment}
          onChange={(e) => setForm({ ...form, comment: e.target.value })}
          rows={3}
          className="sm:col-span-2 bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none"
        />
        <button className="sm:col-span-2 bg-gold-gradient text-ink px-4 py-2.5 text-xs tracking-luxe">
          Post review
        </button>
      </form>

      <div className="space-y-3">
        {reviews.map((r) => (
          <div key={r.id} className="border border-border/60 p-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[10px] tracking-luxe text-gold capitalize">
                  {r.target_type}
                </div>
                <div className="font-display text-lg">{r.target_name || r.target_id}</div>
                <div className="mt-1 flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`h-3.5 w-3.5 ${n <= r.rating ? "fill-gold text-gold" : "text-muted-foreground"}`}
                    />
                  ))}
                </div>
              </div>
              <button
                onClick={() => remove.mutate(r.id)}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            {r.comment && <p className="mt-3 text-sm text-foreground/80">{r.comment}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
