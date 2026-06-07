import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { h as a1 } from "./router-D7_qdocX.mjs";
import { o as Star, k as MapPin } from "../_libs/lucide-react.mjs";
function ArtistCard({ artist }) {
  const img = artist.profile_image || artist.banner_image || a1;
  const spec = artist.specializations?.[0] || "Makeup Artist";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/artists/$id", params: { id: artist.user_id }, className: "group block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden bg-muted aspect-[4/5]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: img,
        alt: artist.display_name,
        loading: "lazy",
        className: "h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 bottom-0 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-gold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3 w-3 fill-current" }),
        " ",
        artist.rating?.toFixed(1) ?? "New",
        artist.experience_years ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground ml-1", children: [
          "· ",
          artist.experience_years,
          " yrs"
        ] }) : null
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-1 font-display text-2xl text-foreground group-hover:text-gold transition", children: artist.display_name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-center gap-1.5 text-xs text-muted-foreground", children: [
        artist.city ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3" }),
          " ",
          artist.city
        ] }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: spec })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-[10px] tracking-luxe text-gold/90", children: "View Profile →" })
    ] })
  ] }) });
}
export {
  ArtistCard as A
};
