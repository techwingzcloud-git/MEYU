import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQueryClient, a as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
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
import "../_libs/lucide-react.mjs";
import "../_libs/zod.mjs";
function BoutiqueProfile() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const {
    data: app
  } = useQuery({
    queryKey: ["boutique-app", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("vendor_applications").select("*").eq("user_id", user.id).eq("role", "boutique").maybeSingle();
      return data;
    }
  });
  const [form, setForm] = reactExports.useState({
    business_name: "",
    full_name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    description: "",
    instagram: "",
    website: ""
  });
  reactExports.useEffect(() => {
    if (!app) return;
    const social = app.social_links ?? {};
    setForm({
      business_name: app.business_name ?? "",
      full_name: app.full_name ?? "",
      phone: app.phone ?? "",
      email: app.email ?? "",
      address: app.address ?? "",
      city: app.city ?? "",
      description: app.description ?? "",
      instagram: social.instagram ?? "",
      website: social.website ?? ""
    });
  }, [app]);
  async function save(e) {
    e.preventDefault();
    if (!app) return;
    const {
      error
    } = await supabase.from("vendor_applications").update({
      business_name: form.business_name,
      full_name: form.full_name,
      phone: form.phone,
      email: form.email,
      address: form.address,
      city: form.city,
      description: form.description,
      social_links: {
        instagram: form.instagram,
        website: form.website
      }
    }).eq("id", app.id);
    if (error) return toast.error(error.message);
    toast.success("Profile updated.");
    qc.invalidateQueries({
      queryKey: ["boutique-app"]
    });
  }
  async function uploadMedia(kind, file) {
    const path = `${user.id}/boutique/${kind}/${Date.now()}-${file.name}`;
    const {
      error
    } = await supabase.storage.from("kyc-documents").upload(path, file);
    if (error) return toast.error(error.message);
    const newDocs = [...app?.document_urls ?? [], path];
    await supabase.from("vendor_applications").update({
      document_urls: newDocs
    }).eq("id", app.id);
    toast.success(`${kind} updated.`);
    qc.invalidateQueries({
      queryKey: ["boutique-app"]
    });
  }
  const bank = app?.bank_details ?? {};
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Boutique" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl text-gold-gradient", children: "Profile" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: save, className: "grid sm:grid-cols-2 gap-4 border border-border/60 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Boutique name", value: form.business_name, onChange: (v) => setForm({
        ...form,
        business_name: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Owner name", value: form.full_name, onChange: (v) => setForm({
        ...form,
        full_name: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Mobile", value: form.phone, onChange: (v) => setForm({
        ...form,
        phone: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Email", value: form.email, onChange: (v) => setForm({
        ...form,
        email: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "City", value: form.city, onChange: (v) => setForm({
        ...form,
        city: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Instagram", value: form.instagram, onChange: (v) => setForm({
        ...form,
        instagram: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Website", value: form.website, onChange: (v) => setForm({
        ...form,
        website: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Textarea, { label: "Address", value: form.address, onChange: (v) => setForm({
        ...form,
        address: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Textarea, { label: "Description", value: form.description, onChange: (v) => setForm({
        ...form,
        description: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "bg-gold-gradient text-ink px-6 py-2.5 text-xs tracking-luxe", children: "Save changes" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { label: "Update logo", onPick: (f) => uploadMedia("logo", f) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { label: "Update banner", onPick: (f) => uploadMedia("banner", f) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-muted-foreground mb-4", children: "Documents on file" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { label: "Aadhaar", value: app?.aadhaar }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { label: "PAN", value: app?.pan }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { label: "Bank holder", value: bank.account_holder }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { label: "Bank name", value: bank.bank_name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { label: "Account number", value: bank.account_number }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { label: "IFSC", value: bank.ifsc })
      ] })
    ] })
  ] });
}
function Input({
  label,
  value,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value, onChange: (e) => onChange(e.target.value), className: "w-full bg-transparent border border-border/60 px-4 py-2.5 text-sm focus:border-gold focus:outline-none" })
  ] });
}
function Textarea({
  label,
  value,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block sm:col-span-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value, onChange: (e) => onChange(e.target.value), rows: 3, className: "w-full bg-transparent border border-border/60 px-4 py-2.5 text-sm focus:border-gold focus:outline-none resize-none" })
  ] });
}
function Upload({
  label,
  onPick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "border border-border/60 p-5 cursor-pointer hover:border-gold transition block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-[10px] text-muted-foreground", children: "Choose an image to upload" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "image/*", className: "hidden", onChange: (e) => {
      const f = e.target.files?.[0];
      if (f) onPick(f);
    } })
  ] });
}
function Info({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: value || "—" })
  ] });
}
export {
  BoutiqueProfile as component
};
