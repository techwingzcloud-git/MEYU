import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { Star, Flag } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/artist/reviews")({
  component: Reviews,
});

function Reviews() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [reply, setReply] = useState<Record<string, string>>({});

  const { data: reviews = [] } = useQuery({
    queryKey: ["artist-reviews", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("reviews")
        .select("*")
        .eq("target_id", user!.id)
        .eq("target_type", "artist")
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;

  async function sendReply(rid: string) {
    const body = reply[rid]?.trim();
    if (!body) return;
    await supabase
      .from("review_replies")
      .insert({ review_id: rid, vendor_id: user!.id, reply: body });
    setReply({ ...reply, [rid]: "" });
    toast.success("Reply posted");
    qc.invalidateQueries({ queryKey: ["artist-reviews"] });
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-gold-gradient">Reviews & Ratings</h1>

      <div className="border border-gold/40 bg-gold/5 p-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="text-[10px] tracking-luxe text-muted-foreground">Average rating</div>
          <div className="font-display text-4xl text-gold-gradient mt-1">
            {avg.toFixed(1)} <span className="text-base text-muted-foreground">/ 5</span>
          </div>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-6 w-6 ${i < Math.round(avg) ? "fill-gold text-gold" : "text-border"}`}
            />
          ))}
        </div>
        <div className="text-[10px] tracking-luxe text-muted-foreground">
          {reviews.length} reviews
        </div>
      </div>

      {reviews.length === 0 ? (
        <div className="text-sm text-muted-foreground border border-border/40 p-12 text-center">
          No reviews yet.
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((r) => (
            <div key={r.id} className="border border-border/60 p-5">
              <div className="flex justify-between items-start">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < r.rating ? "fill-gold text-gold" : "text-border"}`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => toast.success("Reported")}
                  className="text-[10px] tracking-luxe text-muted-foreground hover:text-destructive flex items-center gap-1"
                >
                  <Flag className="h-3 w-3" /> Report
                </button>
              </div>
              <p className="mt-3 text-sm">{r.comment}</p>
              <div className="mt-4 flex gap-2">
                <input
                  value={reply[r.id] ?? ""}
                  onChange={(e) => setReply({ ...reply, [r.id]: e.target.value })}
                  placeholder="Write a reply…"
                  className="flex-1 bg-background border border-border/60 px-3 py-2 text-xs"
                />
                <button
                  onClick={() => sendReply(r.id)}
                  className="text-xs tracking-luxe border border-gold text-gold px-4 hover:bg-gold/5"
                >
                  Reply
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
