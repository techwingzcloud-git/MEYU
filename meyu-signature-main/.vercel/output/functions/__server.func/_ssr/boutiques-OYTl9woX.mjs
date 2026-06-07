import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { c as fetchVendors } from "./router-D7_qdocX.mjs";
import "../_libs/sonner.mjs";
import { b as Store } from "../_libs/lucide-react.mjs";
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
function BoutiquesPage() {
  const [q, setQ] = reactExports.useState("");
  const {
    data: boutiques = []
  } = useQuery({
    queryKey: ["boutiques"],
    queryFn: () => fetchVendors("boutique")
  });
  const list = boutiques.filter((b) => !q || b.business_name.toLowerCase().includes(q.toLowerCase()));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-16 md:py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "The Atelier" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-4 font-display text-5xl md:text-6xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold-gradient", children: "Boutiques" }),
        ", curated."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-xl mx-auto text-muted-foreground", children: "Every piece below is handpicked from India's most discerning ateliers — vetted for craft, character, and couture finish." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-luxe py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Search boutiques", className: "w-full md:max-w-sm bg-background border border-border px-4 py-2.5 text-sm focus:outline-none focus:border-gold" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: list.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-3 text-center text-muted-foreground py-16 border border-border/60", children: "Boutiques are joining the atelier. Check back soon." }) : list.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/boutiques/$id", params: {
        id: b.user_id
      }, className: "group border border-border/60 hover:border-gold/40 transition p-6 block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-14 bg-gold-gradient grid place-items-center text-ink", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { className: "h-6 w-6" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl group-hover:text-gold transition", children: b.business_name }),
            b.city && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: b.city })
          ] })
        ] }),
        b.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-muted-foreground line-clamp-2", children: b.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 text-[10px] tracking-luxe text-gold", children: "Visit Boutique →" })
      ] }, b.user_id)) })
    ] })
  ] });
}
export {
  BoutiquesPage as component
};
