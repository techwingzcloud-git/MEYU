import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export type WishItemType = "product" | "boutique" | "artist" | "seller";

export function useWishlist() {
  const { user } = useAuth();
  const qc = useQueryClient();

  const query = useQuery({
    queryKey: ["wishlist", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("wishlist")
        .select("*")
        .order("created_at", { ascending: false });
      return data || [];
    },
  });

  const toggle = useMutation({
    mutationFn: async (v: {
      item_type: WishItemType;
      item_id: string;
      item_name?: string;
      item_image?: string;
      item_price?: number;
    }) => {
      if (!user) throw new Error("Please sign in to use wishlist");
      const existing = (query.data || []).find(
        (w: any) => w.item_type === v.item_type && w.item_id === v.item_id,
      );
      if (existing) {
        const { error } = await supabase.from("wishlist").delete().eq("id", existing.id);
        if (error) throw error;
        return "removed";
      }
      const { error } = await supabase.from("wishlist").insert({
        user_id: user.id,
        item_type: v.item_type,
        item_id: v.item_id,
        item_name: v.item_name,
        item_image: v.item_image,
        item_price: v.item_price,
      });
      if (error) throw error;
      return "added";
    },
    onSuccess: (r) => {
      qc.invalidateQueries({ queryKey: ["wishlist"] });
      toast.success(r === "added" ? "Added to wishlist" : "Removed");
    },
    onError: (e: any) => toast.error(e.message),
  });

  const has = (item_type: WishItemType, item_id: string) =>
    !!(query.data || []).find((w: any) => w.item_type === item_type && w.item_id === item_id);

  return { items: query.data || [], toggle, has, isLoading: query.isLoading };
}
