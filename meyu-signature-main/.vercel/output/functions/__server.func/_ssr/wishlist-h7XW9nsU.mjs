import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth, a as useWishlist, b as useCart, f as formatPrice } from "./router-D7_qdocX.mjs";
import "../_libs/sonner.mjs";
import { H as Heart, X } from "../_libs/lucide-react.mjs";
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
function WishlistPage() {
  const {
    user
  } = useAuth();
  const wishlist = useWishlist();
  const cart = useCart();
  if (!user) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-32 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl", children: "Sign in to view your wishlist" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", className: "mt-6 inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink", children: "Sign in" })
  ] });
  const items = wishlist.items;
  if (items.length === 0) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-32 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-10 w-10 mx-auto text-gold mb-6" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl", children: "Your wishlist is empty" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", className: "mt-6 inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink", children: "Discover Pieces" })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-luxe py-12 md:py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Saved" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-3 font-display text-4xl md:text-5xl", children: [
      items.length,
      " pieces"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6", children: items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group relative border border-border/60 hover:border-gold/40 transition", children: [
      it.item_image && it.item_type === "product" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products/$id", params: {
        id: it.item_id
      }, className: "block aspect-[4/5] overflow-hidden bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: it.item_image, alt: it.item_name, className: "h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" }) }) : it.item_image ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "block aspect-[4/5] overflow-hidden bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: it.item_image, alt: it.item_name, className: "h-full w-full object-cover" }) }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => wishlist.toggle.mutate({
        item_type: it.item_type,
        item_id: it.item_id
      }), className: "absolute top-2 right-2 h-8 w-8 grid place-items-center bg-background/80 text-foreground/70 hover:text-gold", "aria-label": "Remove", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-base", children: it.item_name }),
        it.item_price && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gold mt-1", children: formatPrice(Number(it.item_price)) }),
        it.item_type === "product" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => cart.add.mutate({
          product_id: it.item_id
        }), className: "mt-3 w-full bg-gold-gradient py-2.5 text-[10px] tracking-luxe text-ink", children: "Add to Bag" })
      ] })
    ] }, it.id)) })
  ] });
}
export {
  WishlistPage as component
};
