import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { R as Route$1F, e as fetchProducts, c as fetchVendors, g as fetchArtists } from "./router-D7_qdocX.mjs";
import { P as ProductCard } from "./ProductCard-Ci1mIi86.mjs";
import { A as ArtistCard } from "./ArtistCard-CZW_rxXd.mjs";
import "../_libs/sonner.mjs";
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
import "../_libs/lucide-react.mjs";
import "../_libs/zod.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
function SearchPage() {
  const {
    q
  } = Route$1F.useSearch();
  const {
    data: products = []
  } = useQuery({
    queryKey: ["search-prod", q],
    queryFn: () => fetchProducts({
      search: q,
      limit: 24
    }),
    enabled: !!q
  });
  const {
    data: boutiques = []
  } = useQuery({
    queryKey: ["search-bou", q],
    queryFn: () => fetchVendors("boutique").then((d) => d.filter((b) => b.business_name.toLowerCase().includes(q.toLowerCase()))),
    enabled: !!q
  });
  const {
    data: stores = []
  } = useQuery({
    queryKey: ["search-store", q],
    queryFn: () => fetchVendors("seller").then((d) => d.filter((b) => b.business_name.toLowerCase().includes(q.toLowerCase()))),
    enabled: !!q
  });
  const {
    data: artists = []
  } = useQuery({
    queryKey: ["search-art", q],
    queryFn: () => fetchArtists().then((d) => d.filter((a) => a.display_name.toLowerCase().includes(q.toLowerCase()))),
    enabled: !!q
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-luxe py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Search results" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 font-display text-4xl", children: q ? `"${q}"` : "Start typing in the header" }),
    products.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl border-b border-border/60 pb-3", children: "Products" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10", children: products.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product: p }, p.id)) })
    ] }),
    artists.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl border-b border-border/60 pb-3", children: "Artists" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4", children: artists.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(ArtistCard, { artist: a }, a.user_id)) })
    ] }),
    boutiques.length + stores.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl border-b border-border/60 pb-3", children: "Boutiques & Stores" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: [
        boutiques.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/boutiques/$id", params: {
          id: b.user_id
        }, className: "border border-border/60 hover:border-gold/40 p-5 block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg", children: b.business_name }),
          b.city && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: b.city })
        ] }, "b" + b.user_id)),
        stores.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/stores/$id", params: {
          id: s.user_id
        }, className: "border border-border/60 hover:border-gold/40 p-5 block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg", children: s.business_name }),
          s.city && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: s.city })
        ] }, "s" + s.user_id))
      ] })
    ] }),
    q && products.length + artists.length + boutiques.length + stores.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-16 text-center text-muted-foreground py-16 border border-border/60", children: [
      'No matches for "',
      q,
      '".'
    ] })
  ] });
}
export {
  SearchPage as component
};
