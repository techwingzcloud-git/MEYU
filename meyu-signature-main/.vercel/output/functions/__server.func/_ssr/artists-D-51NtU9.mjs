import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { g as fetchArtists } from "./router-D7_qdocX.mjs";
import { A as ArtistCard } from "./ArtistCard-CZW_rxXd.mjs";
import "../_libs/sonner.mjs";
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
import "../_libs/lucide-react.mjs";
import "../_libs/zod.mjs";
function ArtistsPage() {
  const [city, setCity] = reactExports.useState("All cities");
  const [q, setQ] = reactExports.useState("");
  const {
    data: artists = [],
    isLoading
  } = useQuery({
    queryKey: ["artists"],
    queryFn: fetchArtists
  });
  const cities = ["All cities", ...Array.from(new Set(artists.map((a) => a.city).filter(Boolean)))];
  const list = artists.filter((a) => city === "All cities" || a.city === city).filter((a) => !q || a.display_name.toLowerCase().includes(q.toLowerCase()));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-16 md:py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "The Beauty House" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-4 font-display text-5xl md:text-6xl", children: [
        "Master ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold-gradient", children: "makeup artists" }),
        "."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-xl mx-auto text-muted-foreground", children: "Book trials, weddings, and editorial sessions with India's most coveted talent — verified, vetted, and ranked by patrons." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-luxe py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: cities.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCity(c), className: "px-4 py-2 text-xs tracking-luxe border transition " + (city === c ? "border-gold text-ink bg-gold-gradient" : "border-border text-foreground/70 hover:border-gold/60 hover:text-gold"), children: c }, c)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Search artists", className: "w-full md:max-w-sm bg-background border border-border px-4 py-2.5 text-sm focus:outline-none focus:border-gold" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: isLoading ? null : list.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-3 text-center text-muted-foreground py-16 border border-border/60", children: "No artists found." }) : list.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(ArtistCard, { artist: a }, a.user_id)) })
    ] })
  ] });
}
export {
  ArtistsPage as component
};
