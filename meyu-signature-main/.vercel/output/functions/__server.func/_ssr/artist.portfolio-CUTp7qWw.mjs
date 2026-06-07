import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { ax as Upload, aj as Trash2 } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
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
import "../_libs/zod.mjs";
const CATEGORIES = ["Bridal Looks", "Engagement Looks", "Reception Looks", "Party Makeup", "Fashion Shoots", "Before & After"];
function Portfolio() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const [category, setCategory] = reactExports.useState(CATEGORIES[0]);
  const [items, setItems] = reactExports.useState({});
  const {
    data: profile
  } = useQuery({
    queryKey: ["artist-profile-portfolio", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("artist_profiles").select("social_links").eq("user_id", user.id).maybeSingle();
      return data;
    }
  });
  reactExports.useEffect(() => {
    const links = profile?.social_links ?? {};
    const folio = links.portfolio ?? {};
    setItems(folio);
  }, [profile]);
  async function persist(next) {
    setItems(next);
    const links = profile?.social_links ?? {};
    await supabase.from("artist_profiles").upsert({
      user_id: user.id,
      social_links: {
        ...links,
        portfolio: next
      }
    }, {
      onConflict: "user_id"
    });
    qc.invalidateQueries({
      queryKey: ["artist-profile-portfolio"]
    });
  }
  async function upload(file) {
    const path = `${user.id}/portfolio/${Date.now()}-${file.name}`;
    const {
      error
    } = await supabase.storage.from("product-media").upload(path, file);
    if (error) return toast.error(error.message);
    const {
      data
    } = supabase.storage.from("product-media").getPublicUrl(path);
    const next = {
      ...items,
      [category]: [...items[category] ?? [], data.publicUrl]
    };
    await persist(next);
    toast.success("Uploaded");
  }
  async function remove(url) {
    const next = {
      ...items,
      [category]: (items[category] ?? []).filter((x) => x !== url)
    };
    await persist(next);
  }
  const current = items[category] ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Portfolio" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "border border-gold text-gold text-xs tracking-luxe px-4 py-2 cursor-pointer flex items-center gap-2 hover:bg-gold/5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-4 w-4" }),
        " Upload to ",
        category,
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "image/*,video/*", className: "hidden", onChange: (e) => e.target.files?.[0] && upload(e.target.files[0]) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setCategory(c), className: `text-[10px] tracking-luxe px-3 py-1 border ${category === c ? "bg-gold/10 text-gold border-gold" : "border-border/60 text-muted-foreground"}`, children: [
      c,
      " (",
      (items[c] ?? []).length,
      ")"
    ] }, c)) }),
    current.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground border border-border/40 p-12 text-center", children: [
      "No items in ",
      category,
      "."
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3", children: current.map((url) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group aspect-square border border-border/60 overflow-hidden", children: [
      url.match(/\.(mp4|webm|mov)$/i) ? /* @__PURE__ */ jsxRuntimeExports.jsx("video", { src: url, className: "w-full h-full object-cover", controls: true }) : /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: url, alt: "", className: "w-full h-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(url), className: "absolute top-2 right-2 bg-destructive/80 p-1.5 opacity-0 group-hover:opacity-100 transition", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3 text-white" }) })
    ] }, url)) })
  ] });
}
export {
  Portfolio as component
};
