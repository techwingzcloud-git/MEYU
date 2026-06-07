import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { ax as Upload } from "../_libs/lucide-react.mjs";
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
const SPECIALIZATIONS = ["Bridal Makeup", "Engagement Makeup", "Reception Makeup", "Party Makeup", "Fashion Makeup", "HD Makeup", "Airbrush Makeup", "Celebrity Makeup"];
function ArtistProfile() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const {
    data: profile
  } = useQuery({
    queryKey: ["artist-profile", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("artist_profiles").select("*").eq("user_id", user.id).maybeSingle();
      return data;
    }
  });
  const [form, setForm] = reactExports.useState({
    display_name: "",
    bio: "",
    experience_years: 0,
    profile_image: "",
    banner_image: "",
    city: "",
    address: "",
    instagram: "",
    facebook: "",
    website: "",
    specializations: []
  });
  reactExports.useEffect(() => {
    if (profile) {
      const social = profile.social_links ?? {};
      setForm({
        display_name: profile.display_name ?? "",
        bio: profile.bio ?? "",
        experience_years: profile.experience_years ?? 0,
        profile_image: profile.profile_image ?? "",
        banner_image: profile.banner_image ?? "",
        city: profile.city ?? "",
        address: profile.address ?? "",
        instagram: social.instagram ?? "",
        facebook: social.facebook ?? "",
        website: social.website ?? "",
        specializations: profile.specializations ?? []
      });
    }
  }, [profile]);
  async function upload(field, file) {
    const path = `${user.id}/${field}-${Date.now()}-${file.name}`;
    const {
      error
    } = await supabase.storage.from("product-media").upload(path, file, {
      upsert: true
    });
    if (error) return toast.error(error.message);
    const {
      data
    } = supabase.storage.from("product-media").getPublicUrl(path);
    setForm((f) => ({
      ...f,
      [field]: data.publicUrl
    }));
  }
  async function save() {
    const payload = {
      user_id: user.id,
      display_name: form.display_name,
      bio: form.bio,
      experience_years: Number(form.experience_years),
      profile_image: form.profile_image,
      banner_image: form.banner_image,
      city: form.city,
      address: form.address,
      specializations: form.specializations,
      social_links: {
        instagram: form.instagram,
        facebook: form.facebook,
        website: form.website
      }
    };
    const {
      error
    } = await supabase.from("artist_profiles").upsert(payload, {
      onConflict: "user_id"
    });
    if (error) return toast.error(error.message);
    toast.success("Profile saved");
    qc.invalidateQueries({
      queryKey: ["artist-profile"]
    });
  }
  function toggleSpec(s) {
    setForm((f) => ({
      ...f,
      specializations: f.specializations.includes(s) ? f.specializations.filter((x) => x !== s) : [...f.specializations, s]
    }));
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Artist Profile" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-40 bg-gold/10 relative", children: [
        form.banner_image && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: form.banner_image, alt: "", className: "w-full h-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "absolute bottom-2 right-2 bg-background/80 px-3 py-1 text-[10px] tracking-luxe text-gold cursor-pointer flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-3 w-3" }),
          " Banner",
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "image/*", className: "hidden", onChange: (e) => e.target.files?.[0] && upload("banner_image", e.target.files[0]) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 flex gap-4 items-end -mt-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 border border-gold bg-background overflow-hidden", children: form.profile_image && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: form.profile_image, alt: "", className: "w-full h-full object-cover" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-[10px] tracking-luxe text-gold cursor-pointer flex items-center gap-1 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-3 w-3" }),
          " Profile photo",
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "image/*", className: "hidden", onChange: (e) => e.target.files?.[0] && upload("profile_image", e.target.files[0]) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Display name", v: form.display_name, on: (v) => setForm({
        ...form,
        display_name: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Experience (years)", v: String(form.experience_years), on: (v) => setForm({
        ...form,
        experience_years: Number(v) || 0
      }), type: "number" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "City", v: form.city, on: (v) => setForm({
        ...form,
        city: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Address", v: form.address, on: (v) => setForm({
        ...form,
        address: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Instagram", v: form.instagram, on: (v) => setForm({
        ...form,
        instagram: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Facebook", v: form.facebook, on: (v) => setForm({
        ...form,
        facebook: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Website", v: form.website, on: (v) => setForm({
        ...form,
        website: v
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "Bio" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { className: "mt-2 w-full bg-background border border-border/60 p-3 text-sm min-h-[120px]", value: form.bio, onChange: (e) => setForm({
        ...form,
        bio: e.target.value
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: "Specializations" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: SPECIALIZATIONS.map((s) => {
        const on = form.specializations.includes(s);
        return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => toggleSpec(s), className: `text-[10px] tracking-luxe px-3 py-1 border transition ${on ? "bg-gold/10 text-gold border-gold" : "border-border/60 text-muted-foreground hover:text-gold"}`, children: s }, s);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: save, className: "bg-gold-gradient text-background px-6 py-2 text-xs tracking-luxe", children: "Save Profile" })
  ] });
}
function Field({
  label,
  v,
  on,
  type = "text"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-luxe text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, className: "mt-2 w-full bg-background border border-border/60 px-3 py-2 text-sm", value: v, onChange: (e) => on(e.target.value) })
  ] });
}
export {
  ArtistProfile as component
};
