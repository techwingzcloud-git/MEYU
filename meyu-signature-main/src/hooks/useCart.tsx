import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export type CartRow = {
  id: string;
  product_id: string;
  quantity: number;
  size: string | null;
  color: string | null;
  product?: {
    id: string;
    name: string;
    images: string[];
    price: number;
    discount_price: number | null;
    vendor_id: string;
    vendor_role: string;
    stock: number;
  } | null;
};

export function useCart() {
  const { user } = useAuth();
  const qc = useQueryClient();

  const query = useQuery({
    queryKey: ["cart", user?.id],
    enabled: !!user,
    queryFn: async (): Promise<CartRow[]> => {
      const { data, error } = await supabase
        .from("cart_items")
        .select(
          "id, product_id, quantity, size, color, product:product_id (id, name, images, price, discount_price, vendor_id, vendor_role, stock)",
        )
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data || []) as any;
    },
  });

  const add = useMutation({
    mutationFn: async (v: {
      product_id: string;
      quantity?: number;
      size?: string | null;
      color?: string | null;
    }) => {
      if (!user) throw new Error("Please sign in");
      const { error } = await supabase.from("cart_items").upsert(
        {
          user_id: user.id,
          product_id: v.product_id,
          quantity: v.quantity ?? 1,
          size: v.size ?? null,
          color: v.color ?? null,
        },
        { onConflict: "user_id,product_id,size,color" },
      );
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Added to bag");
      qc.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (e: any) => toast.error(e.message ?? "Could not add"),
  });

  const updateQty = useMutation({
    mutationFn: async (v: { id: string; quantity: number }) => {
      const { error } = await supabase
        .from("cart_items")
        .update({ quantity: v.quantity })
        .eq("id", v.id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("cart_items").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] }),
  });

  const clear = useMutation({
    mutationFn: async () => {
      if (!user) return;
      const { error } = await supabase.from("cart_items").delete().eq("user_id", user.id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] }),
  });

  return { ...query, items: query.data || [], add, updateQty, remove, clear };
}
