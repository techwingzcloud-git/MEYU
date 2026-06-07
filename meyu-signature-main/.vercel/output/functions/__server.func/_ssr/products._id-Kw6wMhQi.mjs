import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { j as Route$1n, e as fetchProducts, b as useCart, a as useWishlist, f as formatPrice } from "./router-D7_qdocX.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import "../_libs/sonner.mjs";
import { o as Star, a as ShoppingBag, H as Heart, w as Share2, x as Truck, f as ShieldCheck, c as Sparkles } from "../_libs/lucide-react.mjs";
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
function ProductPage() {
  const {
    product
  } = Route$1n.useLoaderData();
  const off = product.mrp > product.price ? Math.round((product.mrp - product.price) / product.mrp * 100) : 0;
  const {
    data: related = []
  } = useQuery({
    queryKey: ["related", product.id],
    queryFn: () => fetchProducts({
      category: product.category,
      limit: 5
    }),
    select: (rows) => rows.filter((r) => r.id !== product.id).slice(0, 4)
  });
  const cart = useCart();
  const wishlist = useWishlist();
  const [size, setSize] = reactExports.useState("");
  const wished = wishlist.has("product", product.id);
  const imgs = product.images && product.images.length ? product.images : [product.image];
  const [activeImg, setActiveImg] = reactExports.useState(imgs[0]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-luxe pt-10 pb-20 grid lg:grid-cols-2 gap-10 lg:gap-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-5 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:flex col-span-1 flex-col gap-3", children: imgs.map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setActiveImg(src), className: "aspect-[4/5] overflow-hidden border transition cursor-pointer " + (activeImg === src ? "border-gold" : "border-border hover:border-gold/60"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: "", loading: "lazy", className: "h-full w-full object-cover" }) }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-5 md:col-span-4 aspect-[4/5] overflow-hidden bg-muted relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: activeImg, alt: product.name, className: "h-full w-full object-cover" }),
          product.badge && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-4 left-4 px-3 py-1.5 text-[10px] tracking-luxe bg-background/85 border border-gold/40 text-gold", children: product.badge })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: product.vendor_role === "seller" ? "/stores/$id" : "/boutiques/$id", params: {
          id: product.vendor_id
        }, className: "text-[10px] tracking-luxe text-gold hover:text-gold-soft", children: product.vendor_name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 font-display text-4xl md:text-5xl leading-tight", children: product.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center gap-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex text-gold", children: Array.from({
            length: 5
          }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3.5 w-3.5 fill-current" }, i)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "4.9 · 217 reviews" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-7 flex items-baseline gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-3xl text-foreground", children: formatPrice(product.price) }),
          off > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground line-through", children: formatPrice(product.mrp) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-gold", children: [
              "Save ",
              off,
              "%"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2", children: "Inclusive of all taxes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hairline mt-8" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-foreground/80 mb-3", children: "Size" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: (product.sizes && product.sizes.length ? product.sizes : ["XS", "S", "M", "L", "XL", "Custom"]).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSize(s), className: "min-w-12 px-4 py-2.5 text-xs tracking-luxe border transition " + (size === s ? "border-gold text-gold" : "border-border hover:border-gold hover:text-gold"), children: s }, s)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "mt-3 text-xs text-gold underline-offset-4 hover:underline", children: "Request bespoke measurements" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-col sm:flex-row gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { disabled: cart.add.isPending, onClick: () => cart.add.mutate({
            product_id: product.id,
            size: size || null
          }), className: "flex-1 inline-flex items-center justify-center gap-2 bg-gold-gradient py-4 text-xs tracking-luxe text-ink hover:opacity-90 transition disabled:opacity-60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-3.5 w-3.5" }),
            " Add to Bag"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => wishlist.toggle.mutate({
            item_type: "product",
            item_id: product.id,
            item_name: product.name,
            item_image: product.image,
            item_price: product.price
          }), className: "sm:w-14 grid place-items-center border " + (wished ? "border-gold text-gold bg-gold/10" : "border-gold/40 text-gold hover:bg-gold/10"), "aria-label": "Wishlist", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-4 w-4 " + (wished ? "fill-current" : "") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "sm:w-14 grid place-items-center border border-border hover:border-gold/40 text-foreground/70 hover:text-gold", "aria-label": "Share", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "h-4 w-4" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid grid-cols-3 gap-4 text-xs", children: [[Truck, "Free shipping", "Worldwide"], [ShieldCheck, "Authentic", "Atelier verified"], [Sparkles, "Concierge", "Styling on call"]].map(([I, a, b], i) => {
          const Icon = I;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-3 flex flex-col items-center text-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 text-gold" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground", children: a }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground tracking-luxe", children: b })
          ] }, i);
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 border-t border-border/60 pt-6 text-sm text-muted-foreground leading-relaxed", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: product.description || `A signature piece from ${product.vendor_name}. Each garment is finished by master artisans and dispatched in MEYU's signature presentation box.` }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-luxe pb-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl border-b border-border/60 pb-5", children: "You may also love" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10", children: related.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products/$id", params: {
        id: p.id
      }, className: "group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/5] overflow-hidden bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.image, alt: p.name, loading: "lazy", className: "h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-[10px] tracking-luxe text-muted-foreground", children: p.vendor_name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg mt-1 group-hover:text-gold transition", children: p.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm mt-1", children: formatPrice(p.price) })
      ] }, p.id)) })
    ] })
  ] });
}
export {
  ProductPage as component
};
