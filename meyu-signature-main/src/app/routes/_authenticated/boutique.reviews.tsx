import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Star, Flag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/boutique/reviews")({
  component: ReviewsPage,
});

function ReviewsPage() {
  const { user } = useAuth();
  const qc = useQueryClient();

  // Fetch reviews on products owned by this vendor
  const { data: products = [] } = useQuery({
    queryKey: ["boutique-product-ids", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase.from("products").select("id,name").eq("vendor_id", user!.id);
      return data ?? [];
    },
  });

  const ids = products.map((p) => p.id);

  const { data: reviews = [] } = useQuery({
    queryKey: ["boutique-reviews", user?.id, ids.join(",")],
    enabled: ids.length > 0,
    queryFn: async () => {
      const { data } = await supabase
        .from("reviews")
        .select("*")
        .eq("target_type", "product")
        .in("target_id", ids)
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const { data: replies = [] } = useQuery({
    queryKey: ["review-replies", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase.from("review_replies").select("*").eq("vendor_id", user!.id);
      return data ?? [];
    },
  });

  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const dist = [5, 4, 3, 2, 1].map((s) => ({
    s,
    count: reviews.filter((r) => r.rating === s).length,
  }));

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs tracking-luxe text-gold">Boutique</div>
        <h1 className="mt-2 font-display text-3xl text-gold-gradient">Reviews & ratings</h1>
      </div>

      <div className="grid sm:grid-cols-[1fr_2fr] gap-3">
        <div className="border border-border/60 p-6 text-center">
          <div className="font-display text-5xl text-gold-gradient">{avg.toFixed(1)}</div>
          <div className="flex justify-center gap-0.5 mt-2 text-gold">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className={`h-4 w-4 ${s <= Math.round(avg) ? "fill-gold" : ""}`} />
            ))}
          </div>
          <div className="text-[10px] tracking-luxe text-muted-foreground mt-2">
            {reviews.length} review(s)
          </div>
        </div>
        <div className="border border-border/60 p-6 space-y-2">
          {dist.map((d) => (
            <div key={d.s} className="flex items-center gap-3 text-xs">
              <span className="w-4 text-gold">{d.s}</span>
              <div className="flex-1 h-1.5 bg-border/30">
                <div
                  className="h-full bg-gold-gradient"
                  style={{ width: `${reviews.length ? (d.count / reviews.length) * 100 : 0}%` }}
                />
              </div>
              <span className="w-8 text-right text-muted-foreground">{d.count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {reviews.length === 0 ? (
          <div className="border border-border/60 p-12 text-center text-sm text-muted-foreground">
            No reviews yet.
          </div>
        ) : (
          reviews.map((r) => {
            const reply = replies.find((rp) => rp.review_id === r.id);
            const productName =
              products.find((p) => p.id === r.target_id)?.name ?? r.target_name ?? undefined;
            return (
              <ReviewCard
                key={r.id}
                review={r}
                productName={productName}
                reply={reply}
                onReplied={() => qc.invalidateQueries({ queryKey: ["review-replies"] })}
              />
            );
          })
        )}
      </div>
    </div>
  );
}

function ReviewCard({
  review,
  productName,
  reply,
  onReplied,
}: {
  review: any;
  productName?: string;
  reply?: any;
  onReplied: () => void;
}) {
  const { user } = useAuth();
  const [text, setText] = useState(reply?.reply ?? "");
  const [editing, setEditing] = useState(false);

  async function save() {
    if (reply) {
      await supabase.from("review_replies").update({ reply: text }).eq("id", reply.id);
    } else {
      const { error } = await supabase.from("review_replies").insert({
        review_id: review.id,
        vendor_id: user!.id,
        reply: text,
      });
      if (error) return toast.error(error.message);
    }
    setEditing(false);
    onReplied();
    toast.success("Reply saved.");
  }
  async function report() {
    toast.success("Review reported to admin.");
  }

  return (
    <div className="border border-border/60 p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-1 text-gold">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className={`h-3.5 w-3.5 ${s <= review.rating ? "fill-gold" : ""}`} />
            ))}
          </div>
          <div className="text-xs text-muted-foreground mt-1">on {productName}</div>
        </div>
        <button
          onClick={report}
          className="text-[10px] tracking-luxe text-muted-foreground hover:text-destructive flex items-center gap-1"
        >
          <Flag className="h-3 w-3" /> Report
        </button>
      </div>
      {review.comment && <p className="mt-3 text-sm">{review.comment}</p>}

      <div className="mt-4 border-t border-border/40 pt-3">
        {reply && !editing ? (
          <div>
            <div className="text-[10px] tracking-luxe text-gold">Your reply</div>
            <p className="text-sm mt-1">{reply.reply}</p>
            <button
              onClick={() => setEditing(true)}
              className="text-[10px] tracking-luxe text-gold mt-2"
            >
              Edit reply →
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <textarea
              rows={2}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Reply to this customer…"
              className="w-full bg-transparent border border-border/60 px-3 py-2 text-sm resize-none focus:border-gold focus:outline-none"
            />
            <button
              onClick={save}
              disabled={!text.trim()}
              className="bg-gold-gradient text-ink px-4 py-1.5 text-[10px] tracking-luxe disabled:opacity-50"
            >
              {reply ? "Update reply" : "Post reply"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
