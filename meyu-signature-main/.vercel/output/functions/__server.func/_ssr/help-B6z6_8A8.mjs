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
const faqs = [["How do I track my order?", "Sign in and visit your Account → Orders."], ["Do you ship internationally?", "Yes, MEYU ships worldwide. Duties may apply."], ["How do I book a makeup artist?", "Visit any artist profile and choose a package."], ["Can I customize a piece?", "Most ateliers accept bespoke requests. Message concierge."]];
const SplitComponent = () => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-luxe py-16", children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl", children: "Help Center" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 divide-y divide-border/60 max-w-2xl", children: faqs.map(([q, a]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "py-5 group", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { className: "font-display text-lg cursor-pointer group-hover:text-gold", children: q }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: a })
  ] }, q)) }),
  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "mt-10 inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink", children: "Contact Concierge" })
] });
export {
  SplitComponent as component
};
