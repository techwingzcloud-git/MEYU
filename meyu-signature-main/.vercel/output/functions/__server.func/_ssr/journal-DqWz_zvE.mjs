import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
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
const posts = [{
  title: "Inside the atelier: Aabhushan's bridal couture",
  excerpt: "A day with Mumbai's heritage atelier as they craft a heirloom lehenga.",
  tag: "Atelier"
}, {
  title: "The new bridal palette: midnight & gold",
  excerpt: "Why this winter's brides are forsaking crimson for moody, regal hues.",
  tag: "Trend"
}, {
  title: "Priya Sharma on the bridal trial",
  excerpt: "MEYU's most-booked artist shares her trial-day ritual.",
  tag: "Interview"
}];
function Journal() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-luxe py-16 md:py-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold text-center", children: "The Journal" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-4 font-display text-5xl md:text-6xl text-center", children: [
      "Stories from the ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold-gradient", children: "atelier" }),
      "."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid md:grid-cols-3 gap-8", children: posts.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/journal", className: "group block border border-border/60 p-7 hover:border-gold/50 transition", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-gold", children: p.tag }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 font-display text-2xl group-hover:text-gold transition", children: p.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground leading-relaxed", children: p.excerpt }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 text-[10px] tracking-luxe text-foreground/70 group-hover:text-gold", children: "Read more →" })
    ] }, i)) })
  ] });
}
export {
  Journal as component
};
