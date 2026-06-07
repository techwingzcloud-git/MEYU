import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Heart, ShoppingBag, Share2, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/customer/wishlist")({
  component: WishlistPage,
});

function WishlistPage() {
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data: items = [] } = useQuery({
    queryKey: ["wishlist", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("wishlist")
        .select("*")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("wishlist").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Removed");
      qc.invalidateQueries({ queryKey: ["wishlist"] });
    },
  });

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ url, title: "My MEYU wishlist" });
      } catch {
        /* ignored */
      }
    } else {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-gold-gradient">Wishlist</h1>
        {items.length > 0 && (
          <button
            onClick={share}
            className="text-xs tracking-luxe text-gold inline-flex items-center gap-1.5"
          >
            <Share2 className="h-3.5 w-3.5" /> Share
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="border border-border/60 p-10 text-center">
          <Heart className="h-8 w-8 text-gold mx-auto" />
          <p className="mt-3 text-sm text-muted-foreground">Your wishlist is empty.</p>
          <Link
            to="/"
            className="mt-4 inline-block bg-gold-gradient px-6 py-2.5 text-xs tracking-luxe text-ink"
          >
            Discover pieces
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((w) => (
            <div key={w.id} className="border border-border/60 group">
              <div className="aspect-[4/5] bg-muted overflow-hidden">
                {w.item_image && (
                  <img
                    src={w.item_image}
                    alt={w.item_name ?? ""}
                    className="h-full w-full object-cover group-hover:scale-105 transition"
                  />
                )}
              </div>
              <div className="p-4">
                <div className="text-[10px] tracking-luxe text-gold capitalize">{w.item_type}</div>
                <div className="mt-1 font-display text-lg truncate">{w.item_name}</div>
                {w.item_price && (
                  <div className="mt-1 text-sm text-muted-foreground">
                    ₹{Number(w.item_price).toLocaleString("en-IN")}
                  </div>
                )}
                <div className="mt-3 flex gap-2">
                  <Link
                    to="/cart"
                    className="flex-1 text-center bg-gold-gradient text-ink py-2 text-[10px] tracking-luxe inline-flex items-center justify-center gap-1"
                  >
                    <ShoppingBag className="h-3 w-3" /> Move to cart
                  </Link>
                  <button
                    onClick={() => remove.mutate(w.id)}
                    className="border border-border/60 px-2 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
