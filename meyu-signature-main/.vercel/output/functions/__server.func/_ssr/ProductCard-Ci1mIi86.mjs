import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as useWishlist, b as useCart, f as formatPrice } from "./router-D7_qdocX.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { H as Heart, a as ShoppingBag } from "../_libs/lucide-react.mjs";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
function ProductCard({ product }) {
  const off = product.mrp > product.price ? Math.round((product.mrp - product.price) / product.mrp * 100) : 0;
  const wishlist = useWishlist();
  const cart = useCart();
  const active = wishlist.has("product", product.id);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products/$id", params: { id: product.id }, className: "group block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden bg-muted aspect-[4/5]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: product.image,
          alt: product.name,
          loading: "lazy",
          className: "h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        }
      ),
      product.badge && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-3 left-3 px-2.5 py-1 text-[10px] tracking-luxe bg-background/85 border border-gold/40 text-gold", children: product.badge }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          "aria-label": "Wishlist",
          className: cn(
            "absolute top-3 right-3 h-9 w-9 grid place-items-center rounded-full bg-background/85 transition hover:text-gold",
            active ? "text-gold opacity-100" : "text-foreground/70 opacity-0 group-hover:opacity-100"
          ),
          onClick: (e) => {
            e.preventDefault();
            wishlist.toggle.mutate({
              item_type: "product",
              item_id: product.id,
              item_name: product.name,
              item_image: product.image,
              item_price: product.price
            });
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: cn("h-4 w-4", active && "fill-current") })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          className: "absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-background/90 backdrop-blur border-t border-gold/30 px-4 py-3 text-center text-xs tracking-luxe text-gold hover:bg-gold/10 inline-flex items-center justify-center gap-2 w-full",
          onClick: (e) => {
            e.preventDefault();
            cart.add.mutate({ product_id: product.id });
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-3 w-3" }),
            " Add to Bag"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: product.vendor_name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-1.5 font-display text-lg leading-snug text-foreground/95 group-hover:text-gold transition-colors", children: product.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-baseline gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: formatPrice(product.price) }),
        off > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground line-through", children: formatPrice(product.mrp) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-gold", children: [
            "−",
            off,
            "%"
          ] })
        ] })
      ] })
    ] })
  ] });
}
export {
  ProductCard as P
};
