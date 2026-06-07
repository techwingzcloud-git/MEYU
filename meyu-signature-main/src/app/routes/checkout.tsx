import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { formatPrice } from "@/lib/marketplace";
import { toast } from "sonner";
import { Lock, Check, MapPin, CreditCard, Wallet } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — MEYU Signature" },
      { name: "description", content: "Secure checkout for your luxury order." },
    ],
  }),
  component: CheckoutPage,
});

const steps = ["Address", "Shipping", "Payment", "Review"] as const;

function CheckoutPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const cart = useCart();
  const items = cart.items;
  const subtotal = items.reduce(
    (s, i) => s + Number(i.product?.discount_price ?? i.product?.price ?? 0) * i.quantity,
    0,
  );
  const shipping = subtotal > 25000 ? 0 : 800;
  const total = subtotal + shipping;

  const [step, setStep] = useState(0);
  const [addressId, setAddressId] = useState<string>("");
  const [payment, setPayment] = useState<"razorpay" | "stripe" | "upi" | "card" | "cod">(
    "razorpay",
  );
  const [placing, setPlacing] = useState(false);
  const [newAddr, setNewAddr] = useState({
    full_name: "",
    mobile: "",
    address_line: "",
    city: "",
    state: "",
    pincode: "",
  });

  const { data: addresses = [], refetch } = useQuery({
    queryKey: ["addresses", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("addresses")
        .select("*")
        .order("is_default", { ascending: false });
      if (data && data.length && !addressId) setAddressId(data[0].id);
      return data || [];
    },
  });

  if (!user)
    return (
      <div className="container-luxe py-32 text-center">
        <h1 className="font-display text-4xl">Sign in to checkout</h1>
        <Link
          to="/auth"
          className="mt-6 inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink"
        >
          Sign in
        </Link>
      </div>
    );

  if (items.length === 0)
    return (
      <div className="container-luxe py-32 text-center">
        <h1 className="font-display text-4xl">Your bag is empty</h1>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink"
        >
          Discover Couture
        </Link>
      </div>
    );

  async function addAddress(e: React.FormEvent) {
    e.preventDefault();
    const { data, error } = await supabase
      .from("addresses")
      .insert({
        user_id: user!.id,
        ...newAddr,
        is_default: addresses.length === 0,
      })
      .select()
      .single();
    if (error) {
      toast.error(error.message);
      return;
    }
    setAddressId(data.id);
    setNewAddr({ full_name: "", mobile: "", address_line: "", city: "", state: "", pincode: "" });
    refetch();
    toast.success("Address saved");
  }

  async function placeOrder() {
    setPlacing(true);
    const addr = addresses.find((a: any) => a.id === addressId);
    if (!addr) {
      setPlacing(false);
      toast.error("Select an address");
      return;
    }
    const vendor_id = items[0]?.product?.vendor_id || null;
    const { data: order, error } = await supabase
      .from("orders")
      .insert({
        user_id: user!.id,
        subtotal,
        shipping,
        total,
        vendor_id,
        shipping_address: addr,
      })
      .select()
      .single();
    if (error) {
      setPlacing(false);
      toast.error(error.message);
      return;
    }
    const orderItems = items.map((i) => ({
      order_id: order.id,
      product_id: i.product_id,
      product_name: i.product?.name || "Item",
      product_image: i.product?.images?.[0] || null,
      quantity: i.quantity,
      price: Number(i.product?.discount_price ?? i.product?.price ?? 0),
      vendor_id: i.product?.vendor_id || null,
    }));
    await supabase.from("order_items").insert(orderItems);
    await cart.clear.mutateAsync();
    setPlacing(false);
    toast.success(`Order ${order.order_number} placed`);
    navigate({ to: "/account" });
  }

  return (
    <section className="container-luxe py-12 md:py-16">
      <div className="text-xs tracking-luxe text-gold">Secure Checkout</div>
      <h1 className="mt-3 font-display text-4xl md:text-5xl">Complete your order</h1>
      <div className="mt-10 flex items-center gap-3 flex-wrap">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-3">
            <div
              className={
                "h-7 w-7 grid place-items-center text-[10px] tracking-luxe " +
                (i <= step
                  ? "bg-gold-gradient text-ink"
                  : "border border-border text-muted-foreground")
              }
            >
              {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </div>
            <span
              className={
                "text-xs tracking-luxe " + (i === step ? "text-gold" : "text-muted-foreground")
              }
            >
              {s}
            </span>
            {i < steps.length - 1 && <div className="w-8 h-px bg-border" />}
          </div>
        ))}
      </div>
      <div className="mt-10 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          {step === 0 && (
            <div className="border border-border/60 p-6">
              <h2 className="font-display text-2xl flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold" /> Shipping address
              </h2>
              <div className="mt-5 space-y-3">
                {addresses.map((a: any) => (
                  <label
                    key={a.id}
                    className={
                      "block border p-4 cursor-pointer transition " +
                      (addressId === a.id ? "border-gold" : "border-border hover:border-gold/40")
                    }
                  >
                    <input
                      type="radio"
                      className="sr-only"
                      checked={addressId === a.id}
                      onChange={() => setAddressId(a.id)}
                    />
                    <div className="font-medium">
                      {a.full_name} · {a.mobile}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {a.address_line}, {a.city}, {a.state} - {a.pincode}
                    </div>
                  </label>
                ))}
              </div>
              <details className="mt-5">
                <summary className="cursor-pointer text-xs tracking-luxe text-gold">
                  + Add new address
                </summary>
                <form onSubmit={addAddress} className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  {(
                    ["full_name", "mobile", "address_line", "city", "state", "pincode"] as const
                  ).map((k) => (
                    <input
                      key={k}
                      required
                      placeholder={k.replace("_", " ")}
                      value={newAddr[k]}
                      onChange={(e) => setNewAddr({ ...newAddr, [k]: e.target.value })}
                      className="bg-transparent border border-border px-3 py-2 focus:outline-none focus:border-gold col-span-2"
                    />
                  ))}
                  <button className="col-span-2 bg-gold-gradient py-2.5 text-xs tracking-luxe text-ink">
                    Save address
                  </button>
                </form>
              </details>
            </div>
          )}
          {step === 1 && (
            <div className="border border-border/60 p-6">
              <h2 className="font-display text-2xl">Shipping method</h2>
              <label className="mt-5 block border border-gold p-4">
                <div className="flex justify-between">
                  <span>Standard Delivery</span>
                  <span className="text-gold">
                    {shipping === 0 ? "Complimentary" : formatPrice(shipping)}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  5–7 business days · Tracked
                </div>
              </label>
            </div>
          )}
          {step === 2 && (
            <div className="border border-border/60 p-6">
              <h2 className="font-display text-2xl flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-gold" /> Payment method
              </h2>
              <div className="mt-5 grid sm:grid-cols-2 gap-3">
                {[
                  { id: "razorpay", label: "Razorpay", icon: Wallet },
                  { id: "stripe", label: "Stripe", icon: CreditCard },
                  { id: "upi", label: "UPI", icon: Wallet },
                  { id: "card", label: "Card", icon: CreditCard },
                  { id: "cod", label: "Cash on Delivery", icon: Wallet },
                ].map((p) => (
                  <label
                    key={p.id}
                    className={
                      "flex items-center gap-3 border p-4 cursor-pointer transition " +
                      (payment === p.id ? "border-gold" : "border-border hover:border-gold/40")
                    }
                  >
                    <input
                      type="radio"
                      className="sr-only"
                      checked={payment === p.id}
                      onChange={() => setPayment(p.id as any)}
                    />
                    <p.icon className="h-4 w-4 text-gold" /> {p.label}
                  </label>
                ))}
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Live payment gateways are enabled in Phase 10. Orders are recorded for review.
              </p>
            </div>
          )}
          {step === 3 && (
            <div className="border border-border/60 p-6 space-y-4">
              <h2 className="font-display text-2xl">Review your order</h2>
              {items.map((i) => (
                <div key={i.id} className="flex gap-4 py-2 border-b border-border/60 last:border-0">
                  {i.product?.images?.[0] && (
                    <img src={i.product.images[0]} alt="" className="h-16 w-14 object-cover" />
                  )}
                  <div className="flex-1">
                    <div className="text-sm">{i.product?.name}</div>
                    <div className="text-xs text-muted-foreground">
                      Qty {i.quantity}
                      {i.size ? ` · ${i.size}` : ""}
                    </div>
                  </div>
                  <div className="text-sm">
                    {formatPrice(
                      Number(i.product?.discount_price ?? i.product?.price ?? 0) * i.quantity,
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="flex gap-3 justify-between">
            {step > 0 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="border border-border px-6 py-3 text-xs tracking-luxe hover:border-gold/40"
              >
                Back
              </button>
            ) : (
              <span />
            )}
            {step < steps.length - 1 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={step === 0 && !addressId}
                className="bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink disabled:opacity-50"
              >
                Continue
              </button>
            ) : (
              <button
                onClick={placeOrder}
                disabled={placing}
                className="bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink inline-flex items-center gap-2 disabled:opacity-50"
              >
                <Lock className="h-3.5 w-3.5" /> {placing ? "Placing…" : "Place Order"}
              </button>
            )}
          </div>
        </div>
        <aside className="lg:col-span-1">
          <div className="border border-border/60 p-6 sticky top-28">
            <h2 className="font-display text-2xl">Order summary</h2>
            <div className="hairline my-5" />
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className={shipping === 0 ? "text-gold" : ""}>
                  {shipping === 0 ? "Complimentary" : formatPrice(shipping)}
                </span>
              </div>
              <div className="border-t border-border/60 pt-3 flex justify-between">
                <span>Total</span>
                <span className="font-display text-xl">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
