import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { g as useParams, e as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { t as toast } from "../_libs/sonner.mjs";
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
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/lucide-react.mjs";
import "../_libs/zod.mjs";
const ROLE_META = {
  boutique: {
    label: "Boutique Partner",
    desc: "Curated couture, sarees, lehengas and bridal.",
    businessLabel: "Boutique name",
    needsGST: false,
    needsAddress: true,
    needsLogo: true,
    needsShopImages: true,
    needsPortfolio: false,
    needsInstagram: false,
    shopImagesLabel: "Shop images (interior, exterior, sample inventory)"
  },
  artist: {
    label: "Makeup Artist",
    desc: "Bridal, editorial and event makeup services.",
    businessLabel: "Studio / brand name",
    needsGST: false,
    needsAddress: false,
    needsLogo: false,
    needsShopImages: false,
    needsPortfolio: true,
    needsInstagram: true,
    shopImagesLabel: ""
  },
  seller: {
    label: "Store Seller",
    desc: "Multi-category marketplace storefront.",
    businessLabel: "Store name",
    needsGST: true,
    needsAddress: true,
    needsLogo: true,
    needsShopImages: true,
    needsPortfolio: false,
    needsInstagram: false,
    shopImagesLabel: "Store images (storefront, racks, inventory)"
  }
};
function ApplyPage() {
  const {
    role
  } = useParams({
    from: "/_authenticated/apply/$role"
  });
  const nav = useNavigate();
  const {
    user
  } = useAuth();
  const meta = ROLE_META[role];
  const [form, setForm] = reactExports.useState({
    business_name: "",
    full_name: user?.user_metadata?.full_name ?? "",
    email: user?.email ?? "",
    phone: user?.user_metadata?.phone ?? "",
    address: "",
    city: "",
    aadhaar: "",
    pan: "",
    gst: "",
    bank_account: "",
    bank_ifsc: "",
    bank_holder: "",
    bank_name: "",
    instagram: "",
    website: "",
    description: ""
  });
  const [logoFile, setLogoFile] = reactExports.useState(null);
  const [shopImages, setShopImages] = reactExports.useState([]);
  const [portfolioImages, setPortfolioImages] = reactExports.useState([]);
  const [kycDocs, setKycDocs] = reactExports.useState([]);
  const [saving, setSaving] = reactExports.useState(false);
  if (!meta) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-luxe py-20", children: "Invalid role." });
  const update = (k) => (e) => setForm((f) => ({
    ...f,
    [k]: e.target.value
  }));
  async function uploadAll(category, list) {
    const out = [];
    for (const file of list) {
      const path = `${user.id}/${role}/${category}/${Date.now()}-${file.name}`;
      const {
        error
      } = await supabase.storage.from("kyc-documents").upload(path, file);
      if (error) throw error;
      out.push(path);
    }
    return out;
  }
  async function submit(e) {
    e.preventDefault();
    if (!user) return;
    if (meta.needsGST && !form.gst) return toast.error("GST number is required for sellers.");
    if (meta.needsLogo && !logoFile) return toast.error(`${role === "seller" ? "Store" : "Boutique"} logo is required.`);
    if (meta.needsShopImages && shopImages.length === 0) return toast.error("At least one shop/store image is required.");
    if (meta.needsPortfolio && portfolioImages.length === 0) return toast.error("Portfolio images are required.");
    if (meta.needsInstagram && !form.instagram) return toast.error("Instagram link is required for artists.");
    if (kycDocs.length === 0) return toast.error("Upload Aadhaar & PAN documents.");
    setSaving(true);
    try {
      const [logoUrls, shopUrls, portfolioUrls, kycUrls] = await Promise.all([logoFile ? uploadAll("logo", [logoFile]) : Promise.resolve([]), uploadAll("shop", shopImages), uploadAll("portfolio", portfolioImages), uploadAll("kyc", kycDocs)]);
      const documentUrls = [...logoUrls, ...shopUrls, ...kycUrls];
      const portfolioPaths = portfolioUrls.length ? portfolioUrls : shopUrls;
      const {
        error
      } = await supabase.from("vendor_applications").insert({
        user_id: user.id,
        role,
        status: "submitted",
        business_name: form.business_name,
        full_name: form.full_name,
        email: form.email,
        phone: form.phone,
        address: form.address || null,
        city: form.city || null,
        aadhaar: form.aadhaar,
        pan: form.pan,
        gst: form.gst || null,
        bank_details: {
          account_holder: form.bank_holder,
          account_number: form.bank_account,
          ifsc: form.bank_ifsc,
          bank_name: form.bank_name
        },
        social_links: {
          instagram: form.instagram || null,
          website: form.website || null
        },
        portfolio_urls: portfolioPaths,
        document_urls: documentUrls,
        description: form.description
      });
      if (error) throw error;
      toast.success("Application submitted. Pending admin review.");
      nav({
        to: "/pending"
      });
    } catch (err) {
      toast.error(err.message ?? "Submission failed.");
    } finally {
      setSaving(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-16 md:py-20 max-w-3xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Vendor application · KYC verification" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-4xl md:text-5xl text-gold-gradient", children: meta.label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: meta.desc }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 border border-gold/30 bg-gold/5 p-4 text-[11px] text-muted-foreground", children: [
      "Your account remains in ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: "Pending Review" }),
      " until admin approval. Dashboard, product uploads and business features unlock only after verification."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "mt-10 space-y-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Identity", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Grid, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: meta.businessLabel, value: form.business_name, onChange: update("business_name"), required: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: role === "boutique" ? "Owner name" : role === "seller" ? "Owner name" : "Full name", value: form.full_name, onChange: update("full_name"), required: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Mobile", value: form.phone, onChange: update("phone"), type: "tel", required: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Email", value: form.email, onChange: update("email"), type: "email", required: true }),
        meta.needsAddress && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "City", value: form.city, onChange: update("city"), required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Textarea, { label: "Full address", value: form.address, onChange: update("address"), required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Textarea, { label: "About your work", value: form.description, onChange: update("description") })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "KYC verification", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Grid, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Aadhaar number", value: form.aadhaar, onChange: update("aadhaar"), required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "PAN number", value: form.pan, onChange: update("pan"), required: true }),
          meta.needsGST && /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "GST number", value: form.gst, onChange: update("gst"), required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileInput, { label: "Upload Aadhaar & PAN scans (and GST cert if applicable)", multiple: true, files: kycDocs, onChange: setKycDocs }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Bank details", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Grid, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Account holder name", value: form.bank_holder, onChange: update("bank_holder"), required: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Bank name", value: form.bank_name, onChange: update("bank_name"), required: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Account number", value: form.bank_account, onChange: update("bank_account"), required: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "IFSC code", value: form.bank_ifsc, onChange: update("bank_ifsc"), required: true })
      ] }) }),
      (meta.needsLogo || meta.needsShopImages) && /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: role === "seller" ? "Store visuals" : "Boutique visuals", children: [
        meta.needsLogo && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileInput, { label: `${role === "seller" ? "Store" : "Boutique"} logo (single image)`, files: logoFile ? [logoFile] : [], onChange: (arr) => setLogoFile(arr[0] ?? null), accept: "image/*" }) }),
        meta.needsShopImages && /* @__PURE__ */ jsxRuntimeExports.jsx(FileInput, { label: meta.shopImagesLabel, multiple: true, files: shopImages, onChange: setShopImages, accept: "image/*" })
      ] }),
      meta.needsPortfolio && /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Portfolio", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileInput, { label: "Portfolio images (bridal, editorial, party looks)", multiple: true, files: portfolioImages, onChange: setPortfolioImages, accept: "image/*" }) }),
      (meta.needsInstagram || role === "artist") && /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Online presence", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Grid, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: meta.needsInstagram ? "Instagram link (required)" : "Instagram handle", value: form.instagram, onChange: update("instagram"), required: meta.needsInstagram }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Website (optional)", value: form.website, onChange: update("website") })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-6 border-t border-border/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: saving, className: "bg-gold-gradient text-ink px-8 py-3 text-xs tracking-luxe hover:opacity-90 disabled:opacity-50", children: saving ? "Submitting…" : "Submit for verification" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-xs text-muted-foreground", children: [
          "By submitting, you authorize MEYU Signature to verify your details. Status:",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: "Submitted → Pending Review" }),
          "."
        ] })
      ] })
    ] })
  ] });
}
function Section({
  title,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold mb-4", children: title }),
    children
  ] });
}
function Grid({
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-4", children });
}
function Input({
  label,
  value,
  onChange,
  type = "text",
  required
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, value, required, onChange, className: "w-full bg-transparent border border-border/60 px-4 py-3 text-sm focus:border-gold focus:outline-none transition" })
  ] });
}
function Textarea({
  label,
  value,
  onChange,
  required
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block sm:col-span-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value, required, onChange, rows: 3, className: "w-full bg-transparent border border-border/60 px-4 py-3 text-sm focus:border-gold focus:outline-none transition resize-none" })
  ] });
}
function FileInput({
  label,
  files,
  onChange,
  multiple,
  accept
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-2", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", multiple, accept, onChange: (e) => onChange(Array.from(e.target.files ?? [])), className: "block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-gold-gradient file:text-ink file:text-xs file:tracking-luxe" }),
    files.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 text-xs text-muted-foreground", children: [
      files.length,
      " file(s): ",
      files.map((f) => f.name).join(", ")
    ] })
  ] });
}
export {
  ApplyPage as component
};
