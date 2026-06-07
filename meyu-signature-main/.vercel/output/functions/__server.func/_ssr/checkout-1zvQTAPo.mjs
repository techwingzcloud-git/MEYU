import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth, b as useCart, f as formatPrice } from "./router-D7_qdocX.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { j as Check, k as MapPin, l as CreditCard, W as Wallet, L as Lock } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/zod.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
const steps = ["Address", "Shipping", "Payment", "Review"];
function CheckoutPage() {
  const {
    user
  } = useAuth();
  const navigate = useNavigate();
  const cart = useCart();
  const items = cart.items;
  const subtotal = items.reduce((s, i) => s + Number(i.product?.discount_price ?? i.product?.price ?? 0) * i.quantity, 0);
  const shipping = subtotal > 25e3 ? 0 : 800;
  const total = subtotal + shipping;
  const [step, setStep] = reactExports.useState(0);
  const [addressId, setAddressId] = reactExports.useState("");
  const [payment, setPayment] = reactExports.useState("razorpay");
  const [placing, setPlacing] = reactExports.useState(false);
  const [newAddr, setNewAddr] = reactExports.useState({
    full_name: "",
    mobile: "",
    address_line: "",
    city: "",
    state: "",
    pincode: ""
  });
  const {
    data: addresses = [],
    refetch
  } = useQuery({
    queryKey: ["addresses", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("addresses").select("*").order("is_default", {
        ascending: false
      });
      if (data && data.length && !addressId) setAddressId(data[0].id);
      return data || [];
    }
  });
  if (!user) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-32 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl", children: "Sign in to checkout" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", className: "mt-6 inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink", children: "Sign in" })
  ] });
  if (items.length === 0) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-32 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl", children: "Your bag is empty" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", className: "mt-6 inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink", children: "Discover Couture" })
  ] });
  async function addAddress(e) {
    e.preventDefault();
    const {
      data,
      error
    } = await supabase.from("addresses").insert({
      user_id: user.id,
      ...newAddr,
      is_default: addresses.length === 0
    }).select().single();
    if (error) {
      toast.error(error.message);
      return;
    }
    setAddressId(data.id);
    setNewAddr({
      full_name: "",
      mobile: "",
      address_line: "",
      city: "",
      state: "",
      pincode: ""
    });
    refetch();
    toast.success("Address saved");
  }
  async function placeOrder() {
    setPlacing(true);
    const addr = addresses.find((a) => a.id === addressId);
    if (!addr) {
      setPlacing(false);
      toast.error("Select an address");
      return;
    }
    const vendor_id = items[0]?.product?.vendor_id || null;
    const {
      data: order,
      error
    } = await supabase.from("orders").insert({
      user_id: user.id,
      subtotal,
      shipping,
      total,
      vendor_id,
      shipping_address: addr
    }).select().single();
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
      vendor_id: i.product?.vendor_id || null
    }));
    await supabase.from("order_items").insert(orderItems);
    await cart.clear.mutateAsync();
    setPlacing(false);
    toast.success(`Order ${order.order_number} placed`);
    navigate({
      to: "/account"
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-luxe py-12 md:py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Secure Checkout" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 font-display text-4xl md:text-5xl", children: "Complete your order" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 flex items-center gap-3 flex-wrap", children: steps.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 w-7 grid place-items-center text-[10px] tracking-luxe " + (i <= step ? "bg-gold-gradient text-ink" : "border border-border text-muted-foreground"), children: i < step ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5" }) : i + 1 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs tracking-luxe " + (i === step ? "text-gold" : "text-muted-foreground"), children: s }),
      i < steps.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-px bg-border" })
    ] }, s)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid lg:grid-cols-3 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
        step === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-2xl flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-gold" }),
            " Shipping address"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 space-y-3", children: addresses.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block border p-4 cursor-pointer transition " + (addressId === a.id ? "border-gold" : "border-border hover:border-gold/40"), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "radio", className: "sr-only", checked: addressId === a.id, onChange: () => setAddressId(a.id) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-medium", children: [
              a.full_name,
              " · ",
              a.mobile
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground mt-1", children: [
              a.address_line,
              ", ",
              a.city,
              ", ",
              a.state,
              " - ",
              a.pincode
            ] })
          ] }, a.id)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "mt-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { className: "cursor-pointer text-xs tracking-luxe text-gold", children: "+ Add new address" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: addAddress, className: "mt-4 grid grid-cols-2 gap-3 text-sm", children: [
              ["full_name", "mobile", "address_line", "city", "state", "pincode"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, placeholder: k.replace("_", " "), value: newAddr[k], onChange: (e) => setNewAddr({
                ...newAddr,
                [k]: e.target.value
              }), className: "bg-transparent border border-border px-3 py-2 focus:outline-none focus:border-gold col-span-2" }, k)),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "col-span-2 bg-gold-gradient py-2.5 text-xs tracking-luxe text-ink", children: "Save address" })
            ] })
          ] })
        ] }),
        step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Shipping method" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "mt-5 block border border-gold p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Standard Delivery" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: shipping === 0 ? "Complimentary" : formatPrice(shipping) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: "5–7 business days · Tracked" })
          ] })
        ] }),
        step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-2xl flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-4 w-4 text-gold" }),
            " Payment method"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 grid sm:grid-cols-2 gap-3", children: [{
            id: "razorpay",
            label: "Razorpay",
            icon: Wallet
          }, {
            id: "stripe",
            label: "Stripe",
            icon: CreditCard
          }, {
            id: "upi",
            label: "UPI",
            icon: Wallet
          }, {
            id: "card",
            label: "Card",
            icon: CreditCard
          }, {
            id: "cod",
            label: "Cash on Delivery",
            icon: Wallet
          }].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-3 border p-4 cursor-pointer transition " + (payment === p.id ? "border-gold" : "border-border hover:border-gold/40"), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "radio", className: "sr-only", checked: payment === p.id, onChange: () => setPayment(p.id) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(p.icon, { className: "h-4 w-4 text-gold" }),
            " ",
            p.label
          ] }, p.id)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-xs text-muted-foreground", children: "Live payment gateways are enabled in Phase 10. Orders are recorded for review." })
        ] }),
        step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Review your order" }),
          items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 py-2 border-b border-border/60 last:border-0", children: [
            i.product?.images?.[0] && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: i.product.images[0], alt: "", className: "h-16 w-14 object-cover" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm", children: i.product?.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                "Qty ",
                i.quantity,
                i.size ? ` · ${i.size}` : ""
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm", children: formatPrice(Number(i.product?.discount_price ?? i.product?.price ?? 0) * i.quantity) })
          ] }, i.id))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 justify-between", children: [
          step > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setStep(step - 1), className: "border border-border px-6 py-3 text-xs tracking-luxe hover:border-gold/40", children: "Back" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
          step < steps.length - 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setStep(step + 1), disabled: step === 0 && !addressId, className: "bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink disabled:opacity-50", children: "Continue" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: placeOrder, disabled: placing, className: "bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink inline-flex items-center gap-2 disabled:opacity-50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-3.5 w-3.5" }),
            " ",
            placing ? "Placing…" : "Place Order"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6 sticky top-28", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl", children: "Order summary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hairline my-5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatPrice(subtotal) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Shipping" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: shipping === 0 ? "text-gold" : "", children: shipping === 0 ? "Complimentary" : formatPrice(shipping) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border/60 pt-3 flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xl", children: formatPrice(total) })
          ] })
        ] })
      ] }) })
    ] })
  ] });
}
export {
  CheckoutPage as component
};
