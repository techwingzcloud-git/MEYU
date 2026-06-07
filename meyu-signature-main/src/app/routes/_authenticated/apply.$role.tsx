import { createFileRoute, useNavigate, useParams } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

type RoleKey = "boutique" | "artist" | "seller";

const ROLE_META: Record<
  RoleKey,
  {
    label: string;
    desc: string;
    businessLabel: string;
    needsGST: boolean;
    needsAddress: boolean;
    needsLogo: boolean;
    needsShopImages: boolean;
    needsPortfolio: boolean;
    needsInstagram: boolean;
    shopImagesLabel: string;
  }
> = {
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
    shopImagesLabel: "Shop images (interior, exterior, sample inventory)",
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
    shopImagesLabel: "",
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
    shopImagesLabel: "Store images (storefront, racks, inventory)",
  },
};

export const Route = createFileRoute("/_authenticated/apply/$role")({
  component: ApplyPage,
});

function ApplyPage() {
  const { role } = useParams({ from: "/_authenticated/apply/$role" });
  const nav = useNavigate();
  const { user } = useAuth();
  const meta = ROLE_META[role as RoleKey];

  const [form, setForm] = useState({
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
    description: "",
  });
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [shopImages, setShopImages] = useState<File[]>([]);
  const [portfolioImages, setPortfolioImages] = useState<File[]>([]);
  const [kycDocs, setKycDocs] = useState<File[]>([]);
  const [saving, setSaving] = useState(false);

  if (!meta) return <div className="container-luxe py-20">Invalid role.</div>;

  const update =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  async function uploadAll(category: string, list: File[]): Promise<string[]> {
    const out: string[] = [];
    for (const file of list) {
      const path = `${user!.id}/${role}/${category}/${Date.now()}-${file.name}`;
      const { error } = await supabase.storage.from("kyc-documents").upload(path, file);
      if (error) throw error;
      out.push(path);
    }
    return out;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;

    // Role-specific required validation
    if (meta.needsGST && !form.gst) return toast.error("GST number is required for sellers.");
    if (meta.needsLogo && !logoFile)
      return toast.error(`${role === "seller" ? "Store" : "Boutique"} logo is required.`);
    if (meta.needsShopImages && shopImages.length === 0)
      return toast.error("At least one shop/store image is required.");
    if (meta.needsPortfolio && portfolioImages.length === 0)
      return toast.error("Portfolio images are required.");
    if (meta.needsInstagram && !form.instagram)
      return toast.error("Instagram link is required for artists.");
    if (kycDocs.length === 0) return toast.error("Upload Aadhaar & PAN documents.");

    setSaving(true);
    try {
      const [logoUrls, shopUrls, portfolioUrls, kycUrls] = await Promise.all([
        logoFile ? uploadAll("logo", [logoFile]) : Promise.resolve<string[]>([]),
        uploadAll("shop", shopImages),
        uploadAll("portfolio", portfolioImages),
        uploadAll("kyc", kycDocs),
      ]);

      const documentUrls = [...logoUrls, ...shopUrls, ...kycUrls];
      const portfolioPaths = portfolioUrls.length ? portfolioUrls : shopUrls;

      const { error } = await supabase.from("vendor_applications").insert({
        user_id: user.id,
        role: role as RoleKey,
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
          bank_name: form.bank_name,
        },
        social_links: {
          instagram: form.instagram || null,
          website: form.website || null,
        },
        portfolio_urls: portfolioPaths,
        document_urls: documentUrls,
        description: form.description,
      });
      if (error) throw error;

      toast.success("Application submitted. Pending admin review.");
      nav({ to: "/pending" });
    } catch (err: any) {
      toast.error(err.message ?? "Submission failed.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="container-luxe py-16 md:py-20 max-w-3xl">
      <div className="text-xs tracking-luxe text-gold">Vendor application · KYC verification</div>
      <h1 className="mt-2 font-display text-4xl md:text-5xl text-gold-gradient">{meta.label}</h1>
      <p className="mt-3 text-sm text-muted-foreground">{meta.desc}</p>

      <div className="mt-6 border border-gold/30 bg-gold/5 p-4 text-[11px] text-muted-foreground">
        Your account remains in <span className="text-gold">Pending Review</span> until admin
        approval. Dashboard, product uploads and business features unlock only after verification.
      </div>

      <form onSubmit={submit} className="mt-10 space-y-10">
        <Section title="Identity">
          <Grid>
            <Input
              label={meta.businessLabel}
              value={form.business_name}
              onChange={update("business_name")}
              required
            />
            <Input
              label={
                role === "boutique" ? "Owner name" : role === "seller" ? "Owner name" : "Full name"
              }
              value={form.full_name}
              onChange={update("full_name")}
              required
            />
            <Input
              label="Mobile"
              value={form.phone}
              onChange={update("phone")}
              type="tel"
              required
            />
            <Input
              label="Email"
              value={form.email}
              onChange={update("email")}
              type="email"
              required
            />
            {meta.needsAddress && (
              <>
                <Input label="City" value={form.city} onChange={update("city")} required />
                <Textarea
                  label="Full address"
                  value={form.address}
                  onChange={update("address")}
                  required
                />
              </>
            )}
            <Textarea
              label="About your work"
              value={form.description}
              onChange={update("description")}
            />
          </Grid>
        </Section>

        <Section title="KYC verification">
          <Grid>
            <Input
              label="Aadhaar number"
              value={form.aadhaar}
              onChange={update("aadhaar")}
              required
            />
            <Input label="PAN number" value={form.pan} onChange={update("pan")} required />
            {meta.needsGST && (
              <Input label="GST number" value={form.gst} onChange={update("gst")} required />
            )}
          </Grid>
          <div className="mt-4">
            <FileInput
              label="Upload Aadhaar & PAN scans (and GST cert if applicable)"
              multiple
              files={kycDocs}
              onChange={setKycDocs}
            />
          </div>
        </Section>

        <Section title="Bank details">
          <Grid>
            <Input
              label="Account holder name"
              value={form.bank_holder}
              onChange={update("bank_holder")}
              required
            />
            <Input
              label="Bank name"
              value={form.bank_name}
              onChange={update("bank_name")}
              required
            />
            <Input
              label="Account number"
              value={form.bank_account}
              onChange={update("bank_account")}
              required
            />
            <Input
              label="IFSC code"
              value={form.bank_ifsc}
              onChange={update("bank_ifsc")}
              required
            />
          </Grid>
        </Section>

        {(meta.needsLogo || meta.needsShopImages) && (
          <Section title={role === "seller" ? "Store visuals" : "Boutique visuals"}>
            {meta.needsLogo && (
              <div className="mb-4">
                <FileInput
                  label={`${role === "seller" ? "Store" : "Boutique"} logo (single image)`}
                  files={logoFile ? [logoFile] : []}
                  onChange={(arr) => setLogoFile(arr[0] ?? null)}
                  accept="image/*"
                />
              </div>
            )}
            {meta.needsShopImages && (
              <FileInput
                label={meta.shopImagesLabel}
                multiple
                files={shopImages}
                onChange={setShopImages}
                accept="image/*"
              />
            )}
          </Section>
        )}

        {meta.needsPortfolio && (
          <Section title="Portfolio">
            <FileInput
              label="Portfolio images (bridal, editorial, party looks)"
              multiple
              files={portfolioImages}
              onChange={setPortfolioImages}
              accept="image/*"
            />
          </Section>
        )}

        {(meta.needsInstagram || role === "artist") && (
          <Section title="Online presence">
            <Grid>
              <Input
                label={meta.needsInstagram ? "Instagram link (required)" : "Instagram handle"}
                value={form.instagram}
                onChange={update("instagram")}
                required={meta.needsInstagram}
              />
              <Input label="Website (optional)" value={form.website} onChange={update("website")} />
            </Grid>
          </Section>
        )}

        <div className="pt-6 border-t border-border/40">
          <button
            type="submit"
            disabled={saving}
            className="bg-gold-gradient text-ink px-8 py-3 text-xs tracking-luxe hover:opacity-90 disabled:opacity-50"
          >
            {saving ? "Submitting…" : "Submit for verification"}
          </button>
          <p className="mt-4 text-xs text-muted-foreground">
            By submitting, you authorize MEYU Signature to verify your details. Status:{" "}
            <span className="text-gold">Submitted → Pending Review</span>.
          </p>
        </div>
      </form>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs tracking-luxe text-gold mb-4">{title}</div>
      {children}
    </div>
  );
}
function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid sm:grid-cols-2 gap-4">{children}</div>;
}
function Input({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (e: any) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">{label}</div>
      <input
        type={type}
        value={value}
        required={required}
        onChange={onChange}
        className="w-full bg-transparent border border-border/60 px-4 py-3 text-sm focus:border-gold focus:outline-none transition"
      />
    </label>
  );
}
function Textarea({
  label,
  value,
  onChange,
  required,
}: {
  label: string;
  value: string;
  onChange: (e: any) => void;
  required?: boolean;
}) {
  return (
    <label className="block sm:col-span-2">
      <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">{label}</div>
      <textarea
        value={value}
        required={required}
        onChange={onChange}
        rows={3}
        className="w-full bg-transparent border border-border/60 px-4 py-3 text-sm focus:border-gold focus:outline-none transition resize-none"
      />
    </label>
  );
}
function FileInput({
  label,
  files,
  onChange,
  multiple,
  accept,
}: {
  label: string;
  files: File[];
  onChange: (f: File[]) => void;
  multiple?: boolean;
  accept?: string;
}) {
  return (
    <div>
      <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">{label}</div>
      <input
        type="file"
        multiple={multiple}
        accept={accept}
        onChange={(e) => onChange(Array.from(e.target.files ?? []))}
        className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-gold-gradient file:text-ink file:text-xs file:tracking-luxe"
      />
      {files.length > 0 && (
        <div className="mt-2 text-xs text-muted-foreground">
          {files.length} file(s): {files.map((f) => f.name).join(", ")}
        </div>
      )}
    </div>
  );
}
