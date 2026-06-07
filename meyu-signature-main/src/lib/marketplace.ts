import { supabase } from "@/integrations/supabase/client";
import bridal from "@/assets/cat-bridal.jpg";
import saree from "@/assets/cat-saree.jpg";
import kurti from "@/assets/cat-kurti.jpg";
import lehenga from "@/assets/cat-lehenga.jpg";

export type MarketProduct = {
  id: string;
  name: string;
  vendor_id: string;
  vendor_name: string;
  vendor_role: "boutique" | "seller" | string;
  price: number;
  mrp: number;
  image: string;
  images?: string[];
  category?: string;
  description?: string;
  sizes?: string[];
  colors?: string[];
  stock?: number;
  badge?: string;
  rating?: number;
};

export type MarketVendor = {
  user_id: string;
  role: "boutique" | "artist" | "seller" | string;
  business_name: string;
  city?: string;
  description?: string;
  banner?: string;
  logo?: string;
};

export type MarketArtist = {
  user_id: string;
  display_name: string;
  bio?: string;
  city?: string;
  experience_years?: number;
  profile_image?: string;
  banner_image?: string;
  specializations?: string[];
  rating?: number;
};

export type MarketPackage = {
  id: string;
  artist_id: string;
  name: string;
  category?: string;
  description?: string;
  price: number;
  duration_minutes: number;
  included: string[];
  images?: string[];
};

const fallbackImg = (cat?: string) => {
  const c = (cat || "").toLowerCase();
  if (c.includes("bridal")) return bridal;
  if (c.includes("lehenga")) return lehenga;
  if (c.includes("kurti")) return kurti;
  return saree;
};

export const formatPrice = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

export async function fetchVendorMap(ids: string[]) {
  if (!ids.length) return new Map<string, MarketVendor>();
  const { data } = await supabase
    .from("vendor_applications")
    .select("user_id, role, business_name, city, description")
    .in("user_id", ids)
    .eq("status", "approved");
  const m = new Map<string, MarketVendor>();
  (data || []).forEach((v: any) => m.set(v.user_id, v));
  return m;
}

function mapProduct(p: any, vendor?: MarketVendor): MarketProduct {
  const price = Number(p.discount_price ?? p.price);
  const mrp = Number(p.price);
  return {
    id: p.id,
    name: p.name,
    vendor_id: p.vendor_id,
    vendor_role: p.vendor_role,
    vendor_name: vendor?.business_name || (p.vendor_role === "boutique" ? "Atelier" : "MEYU Store"),
    price,
    mrp,
    image: (p.images && p.images[0]) || fallbackImg(p.category),
    images: p.images && p.images.length ? p.images : [fallbackImg(p.category)],
    category: p.category,
    description: p.description,
    sizes: p.sizes || [],
    colors: p.colors || [],
    stock: p.stock,
    badge: p.featured ? "Featured" : undefined,
  };
}

export async function fetchProducts(
  opts: {
    vendorRole?: "boutique" | "seller";
    vendorId?: string;
    featured?: boolean;
    category?: string;
    search?: string;
    limit?: number;
  } = {},
): Promise<MarketProduct[]> {
  let q = supabase
    .from("products")
    .select(
      "id, name, vendor_id, vendor_role, price, discount_price, category, images, stock, sizes, colors, featured, description",
    )
    .eq("status", "active")
    .eq("published", true)
    .eq("admin_status", "approved");
  if (opts.vendorRole) q = q.eq("vendor_role", opts.vendorRole);
  if (opts.vendorId) q = q.eq("vendor_id", opts.vendorId);
  if (opts.featured) q = q.eq("featured", true);
  if (opts.category) q = q.ilike("category", opts.category);
  if (opts.search) q = q.ilike("name", `%${opts.search}%`);
  q = q.order("created_at", { ascending: false }).limit(opts.limit ?? 60);
  const { data, error } = await q;
  if (error) throw error;
  const vendorIds = Array.from(new Set((data || []).map((d: any) => d.vendor_id)));
  const vmap = await fetchVendorMap(vendorIds);
  return (data || []).map((p: any) => mapProduct(p, vmap.get(p.vendor_id)));
}

export async function fetchProductById(id: string): Promise<MarketProduct | null> {
  const { data } = await supabase
    .from("products")
    .select(
      "id, name, vendor_id, vendor_role, price, discount_price, category, images, stock, sizes, colors, featured, description",
    )
    .eq("id", id)
    .maybeSingle();
  if (!data) return null;
  const vmap = await fetchVendorMap([data.vendor_id]);
  return mapProduct(data, vmap.get(data.vendor_id));
}

export async function fetchVendors(role: "boutique" | "seller"): Promise<MarketVendor[]> {
  const { data } = await supabase
    .from("vendor_directory")
    .select("user_id, role, business_name, city, description")
    .eq("role", role);
  return (data || []) as MarketVendor[];
}

export async function fetchVendorById(id: string): Promise<MarketVendor | null> {
  const { data } = await supabase
    .from("vendor_directory")
    .select("user_id, role, business_name, city, description")
    .eq("user_id", id)
    .maybeSingle();
  return data as MarketVendor | null;
}

export async function fetchArtists(): Promise<MarketArtist[]> {
  const { data: profiles } = await supabase
    .from("artist_profiles")
    .select(
      "user_id, display_name, bio, city, experience_years, profile_image, banner_image, specializations",
    );
  if (!profiles?.length) return [];
  // restrict to approved artists
  const ids = profiles.map((p: any) => p.user_id);
  const { data: approved } = await supabase
    .from("vendor_directory")
    .select("user_id, business_name")
    .in("user_id", ids)
    .eq("role", "artist");
  const okIds = new Set((approved || []).map((a: any) => a.user_id));
  const nameMap = new Map((approved || []).map((a: any) => [a.user_id, a.business_name]));
  return profiles
    .filter((p: any) => okIds.has(p.user_id))
    .map((p: any) => ({
      ...p,
      display_name: p.display_name || nameMap.get(p.user_id) || "Artist",
    }));
}

export async function fetchArtistById(id: string) {
  const { data: profile } = await supabase
    .from("artist_profiles")
    .select("*")
    .eq("user_id", id)
    .maybeSingle();
  const { data: packages } = await supabase
    .from("service_packages")
    .select("*")
    .eq("artist_id", id)
    .eq("status", "active")
    .order("price", { ascending: true });
  return {
    profile: profile as MarketArtist | null,
    packages: (packages || []) as MarketPackage[],
  };
}

export async function fetchActiveBanners(placement = "hero") {
  const { data } = await supabase
    .from("banners")
    .select("*")
    .eq("placement", placement)
    .eq("active", true)
    .order("sort_order", { ascending: true });
  return data || [];
}

export async function fetchAverageRating(
  target_type: "product" | "artist" | "boutique" | "seller",
  target_id: string,
) {
  const { data } = await supabase
    .from("reviews")
    .select("rating")
    .eq("target_type", target_type)
    .eq("target_id", target_id);
  const list = data || [];
  if (!list.length) return { avg: 0, count: 0 };
  const avg = list.reduce((s: number, r: any) => s + r.rating, 0) / list.length;
  return { avg, count: list.length };
}
