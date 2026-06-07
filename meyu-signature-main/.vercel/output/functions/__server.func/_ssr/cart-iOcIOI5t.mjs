import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth, b as useCart, f as formatPrice } from "./router-D7_qdocX.mjs";
import "../_libs/sonner.mjs";
import { X, m as Minus, n as Plus, L as Lock } from "../_libs/lucide-react.mjs";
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
import "../_libs/tanstack__react-query.mjs";
import "./client-CTpR3cC5.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/zod.mjs";
function CartPage() {
  const {
    user
  } = useAuth();
  const cart = useCart();
  const items = cart.items;
  const subtotal = items.reduce((s, i) => {
    const p = i.product?.discount_price ?? i.product?.price ?? 0;
    return s + Number(p) * i.quantity;
  }, 0);
  const shipping = subtotal > 25e3 ? 0 : 800;
  const total = subtotal + shipping;
  if (!user) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-32 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl", children: "Sign in to view your bag" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", className: "mt-6 inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink", children: "Sign in" })
    ] });
  }
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-32 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl", children: "Your bag is empty" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", className: "mt-6 inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink", children: "Discover Couture" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-luxe py-12 md:py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Your bag" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-3 font-display text-4xl md:text-5xl", children: [
      items.length,
      " pieces"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 grid lg:grid-cols-3 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2 divide-y divide-border/60", children: items.map((it) => {
        const img = it.product?.images?.[0];
        const price = Number(it.product?.discount_price ?? it.product?.price ?? 0);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-6 flex gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 sm:w-32 aspect-[4/5] overflow-hidden bg-muted shrink-0", children: img && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img, alt: it.product?.name, className: "h-full w-full object-cover" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl", children: it.product?.name }),
                it.size && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 text-xs text-muted-foreground", children: [
                  "Size ",
                  it.size
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "aria-label": "Remove", onClick: () => cart.remove.mutate(it.id), className: "text-muted-foreground hover:text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto pt-4 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center border border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "p-2 hover:text-gold", onClick: () => cart.updateQty.mutate({
                  id: it.id,
                  quantity: Math.max(1, it.quantity - 1)
                }), "aria-label": "Decrease", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-3 w-3" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-4 text-sm", children: it.quantity }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "p-2 hover:text-gold", onClick: () => cart.updateQty.mutate({
                  id: it.id,
                  quantity: it.quantity + 1
                }), "aria-label": "Increase", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg", children: formatPrice(price * it.quantity) })
            ] })
          ] })
        ] }, it.id);
      }) }),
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
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border/60 pt-3 flex justify-between text-base", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xl", children: formatPrice(total) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/checkout", className: "mt-6 w-full inline-flex items-center justify-center gap-2 bg-gold-gradient py-4 text-xs tracking-luxe text-ink hover:opacity-90 transition", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-3.5 w-3.5" }),
          " Secure Checkout"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-xs text-muted-foreground text-center", children: "Concierge support · Authentic guarantee" })
      ] }) })
    ] })
  ] });
}
export {
  CartPage as component
};
