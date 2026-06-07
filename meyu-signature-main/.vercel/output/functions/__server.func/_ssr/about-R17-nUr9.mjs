import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { d as Award, f as ShieldCheck, c as Sparkles } from "../_libs/lucide-react.mjs";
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
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Our story" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-4 font-display text-5xl md:text-6xl", children: [
        "The atelier of ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold-gradient", children: "Indian luxury" }),
        "."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-2xl mx-auto text-muted-foreground leading-relaxed", children: "MEYU Signature is a curated meeting place for India's finest boutiques and master makeup artists — built for the bride, the muse, and the woman who knows her worth." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "container-luxe py-20 grid md:grid-cols-3 gap-8", children: [[Award, "Vetted Boutiques", "Every atelier is reviewed by our concierge curators."], [ShieldCheck, "Authenticity Promise", "Each piece comes with verified craftsmanship."], [Sparkles, "Master Artistry", "Top 1% of India's makeup artists, bookable in minutes."]].map(([I, t, d], i) => {
      const Icon = I;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-6 w-6 text-gold" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 font-display text-xl", children: t }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: d })
      ] }, i);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "container-luxe pb-20 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", className: "inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink", children: "Discover the Edit" }) })
  ] });
}
export {
  AboutPage as component
};
