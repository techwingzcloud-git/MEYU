import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { e as fetchProducts } from "./router-D7_qdocX.mjs";
import { P as ProductCard } from "./ProductCard-Ci1mIi86.mjs";
import "../_libs/sonner.mjs";
import { g as SlidersHorizontal } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-router.mjs";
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
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
const categoryOptions = ["All", "Sarees", "Kurtis", "Lehengas", "Bridal", "Jewelry", "Accessories", "Beauty"];
function ShopPage() {
  const [cat, setCat] = reactExports.useState("All");
  const [sort, setSort] = reactExports.useState("latest");
  const {
    data: products = [],
    isLoading
  } = useQuery({
    queryKey: ["shop", cat],
    queryFn: () => fetchProducts({
      category: cat === "All" ? void 0 : cat,
      limit: 120
    })
  });
  const sorted = [...products].sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "The Edit" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-4 font-display text-5xl md:text-6xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold-gradient", children: "Shop" }),
        " all pieces"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-xl mx-auto text-muted-foreground", children: "Every garment, jewel, and beauty essential — vetted, curated, ready to ship." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-luxe py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: categoryOptions.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCat(c), className: "px-4 py-2 text-xs tracking-luxe border transition " + (cat === c ? "border-gold text-ink bg-gold-gradient" : "border-border text-foreground/70 hover:border-gold/60 hover:text-gold"), children: c }, c)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs tracking-luxe", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "h-3.5 w-3.5 text-gold" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: sort, onChange: (e) => setSort(e.target.value), className: "bg-transparent border border-border px-3 py-2 focus:outline-none focus:border-gold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "latest", children: "Latest" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "low", children: "Price: Low to High" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "high", children: "Price: High to Low" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12", children: isLoading ? null : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2 lg:col-span-4 text-center text-muted-foreground py-16 border border-border/60", children: "No pieces published in this category yet." }) : sorted.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product: p }, p.id)) })
    ] })
  ] });
}
export {
  ShopPage as component
};
