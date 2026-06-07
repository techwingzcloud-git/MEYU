import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { toast } from "sonner";
import { Plus, Copy, Trash2, Eye, EyeOff, Pencil, X } from "lucide-react";

export const Route = createFileRoute("/_authenticated/boutique/products")({
  component: ProductsPage,
});

const CATEGORIES = [
  "Sarees",
  "Kurtis",
  "Lehengas",
  "Bridal Wear",
  "Designer Collections",
  "Accessories",
];
type ProductRow = {
  id: string;
  name: string;
  category: string;
  price: number;
  discount_price: number | null;
  stock: number;
  sku: string | null;
  status: string;
  published: boolean;
  images: string[];
  sizes: string[];
  colors: string[];
  tags: string[];
  description: string | null;
  subcategory: string | null;
  brand: string | null;
  videos: string[];
  low_stock_threshold: number;
};

function ProductsPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [editing, setEditing] = useState<ProductRow | null>(null);
  const [creating, setCreating] = useState(false);
  const [filter, setFilter] = useState<string>("all");

  const { data: products = [] } = useQuery({
    queryKey: ["boutique-products", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("products")
        .select("*")
        .eq("vendor_id", user!.id)
        .order("created_at", { ascending: false });
      return (data ?? []) as ProductRow[];
    },
  });

  const filtered = filter === "all" ? products : products.filter((p) => p.status === filter);

  async function togglePublish(p: ProductRow) {
    const next = !p.published;
    await supabase
      .from("products")
      .update({
        published: next,
        status: next ? "active" : "draft",
      })
      .eq("id", p.id);
    qc.invalidateQueries({ queryKey: ["boutique-products"] });
  }
  async function duplicate(p: ProductRow) {
    const { id, ...rest } = p;
    void id;
    await supabase.from("products").insert({
      ...rest,
      vendor_id: user!.id,
      name: `${p.name} (copy)`,
      published: false,
      status: "draft",
    });
    qc.invalidateQueries({ queryKey: ["boutique-products"] });
  }
  async function remove(p: ProductRow) {
    if (!confirm(`Delete "${p.name}"?`)) return;
    await supabase.from("products").delete().eq("id", p.id);
    qc.invalidateQueries({ queryKey: ["boutique-products"] });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs tracking-luxe text-gold">Boutique</div>
          <h1 className="mt-2 font-display text-3xl text-gold-gradient">Products</h1>
        </div>
        <button
          onClick={() => setCreating(true)}
          className="bg-gold-gradient text-ink px-5 py-2.5 text-xs tracking-luxe flex items-center gap-2"
        >
          <Plus className="h-4 w-4" /> Add product
        </button>
      </div>

      <div className="flex gap-2 flex-wrap text-xs tracking-luxe">
        {["all", "draft", "active", "out_of_stock", "archived"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 border ${filter === s ? "border-gold text-gold" : "border-border/60 text-muted-foreground"}`}
          >
            {s.replace("_", " ")}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="border border-border/60 p-12 text-center text-sm text-muted-foreground">
          No products yet. Click "Add product" to create your first listing.
        </div>
      ) : (
        <div className="border border-border/60 divide-y divide-border/60">
          {filtered.map((p) => (
            <div key={p.id} className="p-4 flex items-center gap-4 flex-wrap">
              <div className="w-16 h-16 bg-muted overflow-hidden">
                {p.images[0] ? (
                  <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                ) : null}
              </div>
              <div className="flex-1 min-w-[200px]">
                <div className="font-display text-base">{p.name}</div>
                <div className="text-[10px] tracking-luxe text-muted-foreground">
                  {p.category} · SKU {p.sku || "—"}
                </div>
                <div className="text-xs mt-1">
                  ₹{p.price.toLocaleString()}
                  {p.discount_price ? (
                    <span className="text-gold ml-2">→ ₹{p.discount_price.toLocaleString()}</span>
                  ) : null}
                  <span className="ml-3 text-muted-foreground">Stock: {p.stock}</span>
                </div>
              </div>
              <span className="text-[10px] tracking-luxe border border-border/60 px-2 py-1">
                {p.status}
              </span>
              <div className="flex gap-1">
                <IconBtn
                  title={p.published ? "Unpublish" : "Publish"}
                  onClick={() => togglePublish(p)}
                >
                  {p.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </IconBtn>
                <IconBtn title="Edit" onClick={() => setEditing(p)}>
                  <Pencil className="h-4 w-4" />
                </IconBtn>
                <IconBtn title="Duplicate" onClick={() => duplicate(p)}>
                  <Copy className="h-4 w-4" />
                </IconBtn>
                <IconBtn title="Delete" onClick={() => remove(p)}>
                  <Trash2 className="h-4 w-4" />
                </IconBtn>
              </div>
            </div>
          ))}
        </div>
      )}

      {(creating || editing) && (
        <ProductDialog
          product={editing}
          onClose={() => {
            setCreating(false);
            setEditing(null);
          }}
          onSaved={() => {
            qc.invalidateQueries({ queryKey: ["boutique-products"] });
          }}
        />
      )}
    </div>
  );
}

function IconBtn({
  children,
  onClick,
  title,
}: {
  children: React.ReactNode;
  onClick: () => void;
  title: string;
}) {
  return (
    <button
      title={title}
      onClick={onClick}
      className="h-9 w-9 grid place-items-center border border-border/60 text-muted-foreground hover:text-gold hover:border-gold transition"
    >
      {children}
    </button>
  );
}

function ProductDialog({
  product,
  onClose,
  onSaved,
}: {
  product: ProductRow | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: product?.name ?? "",
    category: product?.category ?? CATEGORIES[0],
    subcategory: product?.subcategory ?? "",
    brand: product?.brand ?? "",
    description: product?.description ?? "",
    price: product?.price?.toString() ?? "",
    discount_price: product?.discount_price?.toString() ?? "",
    sku: product?.sku ?? "",
    stock: product?.stock?.toString() ?? "0",
    low_stock_threshold: product?.low_stock_threshold?.toString() ?? "5",
    sizes: product?.sizes?.join(", ") ?? "",
    colors: product?.colors?.join(", ") ?? "",
    tags: product?.tags?.join(", ") ?? "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [saving, setSaving] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const uploaded: string[] = [];
      for (const f of files) {
        const path = `${user!.id}/${Date.now()}-${f.name}`;
        const { error } = await supabase.storage.from("product-media").upload(path, f);
        if (error) throw error;
        const { data: signed } = await supabase.storage
          .from("product-media")
          .createSignedUrl(path, 60 * 60 * 24 * 365);
        if (signed?.signedUrl) uploaded.push(signed.signedUrl);
      }
      const images = [...(product?.images ?? []), ...uploaded];
      const payload = {
        vendor_id: user!.id,
        name: form.name,
        category: form.category,
        subcategory: form.subcategory || null,
        brand: form.brand || null,
        description: form.description || null,
        price: Number(form.price) || 0,
        discount_price: form.discount_price ? Number(form.discount_price) : null,
        sku: form.sku || null,
        stock: Number(form.stock) || 0,
        low_stock_threshold: Number(form.low_stock_threshold) || 5,
        sizes: form.sizes
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        colors: form.colors
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        tags: form.tags
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        images,
      };
      if (product) {
        const { error } = await supabase.from("products").update(payload).eq("id", product.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("products").insert(payload);
        if (error) throw error;
      }
      toast.success(product ? "Product updated." : "Product created (saved as draft).");
      onSaved();
      onClose();
    } catch (err: any) {
      toast.error(err.message ?? "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-background/95 overflow-y-auto">
      <div className="container-luxe py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl text-gold-gradient">
            {product ? "Edit product" : "New product"}
          </h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-gold">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4">
          <F
            label="Product name"
            v={form.name}
            on={(v) => setForm({ ...form, name: v })}
            required
          />
          <label className="block">
            <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">Category</div>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full bg-transparent border border-border/60 px-4 py-2.5 text-sm"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c} className="bg-background">
                  {c}
                </option>
              ))}
            </select>
          </label>
          <F
            label="Subcategory"
            v={form.subcategory}
            on={(v) => setForm({ ...form, subcategory: v })}
          />
          <F label="Brand" v={form.brand} on={(v) => setForm({ ...form, brand: v })} />
          <F label="SKU" v={form.sku} on={(v) => setForm({ ...form, sku: v })} />
          <F
            label="Price (₹)"
            v={form.price}
            on={(v) => setForm({ ...form, price: v })}
            type="number"
            required
          />
          <F
            label="Discount price (₹)"
            v={form.discount_price}
            on={(v) => setForm({ ...form, discount_price: v })}
            type="number"
          />
          <F
            label="Stock"
            v={form.stock}
            on={(v) => setForm({ ...form, stock: v })}
            type="number"
          />
          <F
            label="Low-stock threshold"
            v={form.low_stock_threshold}
            on={(v) => setForm({ ...form, low_stock_threshold: v })}
            type="number"
          />
          <F
            label="Sizes (comma separated)"
            v={form.sizes}
            on={(v) => setForm({ ...form, sizes: v })}
          />
          <F
            label="Colors (comma separated)"
            v={form.colors}
            on={(v) => setForm({ ...form, colors: v })}
          />
          <F
            label="Tags (comma separated)"
            v={form.tags}
            on={(v) => setForm({ ...form, tags: v })}
          />
          <label className="block sm:col-span-2">
            <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">Description</div>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full bg-transparent border border-border/60 px-4 py-2.5 text-sm resize-none"
            />
          </label>
          <label className="block sm:col-span-2">
            <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">
              Add product images {product ? "(adds to existing)" : "(required)"}
            </div>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
              className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-gold-gradient file:text-ink file:text-xs file:tracking-luxe"
            />
          </label>
          <div className="sm:col-span-2 flex gap-3">
            <button
              disabled={saving}
              className="bg-gold-gradient text-ink px-6 py-2.5 text-xs tracking-luxe disabled:opacity-50"
            >
              {saving ? "Saving…" : product ? "Save changes" : "Create product"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 text-xs tracking-luxe border border-border/60"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function F({
  label,
  v,
  on,
  type = "text",
  required,
}: {
  label: string;
  v: string;
  on: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">{label}</div>
      <input
        type={type}
        value={v}
        required={required}
        onChange={(e) => on(e.target.value)}
        className="w-full bg-transparent border border-border/60 px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
      />
    </label>
  );
}
