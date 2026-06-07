// Verification scoring engine for vendor applications.
// All scores are 0-100, computed from data completeness & signal quality.

type App = {
  full_name?: string | null;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  city?: string | null;
  business_name?: string | null;
  description?: string | null;
  aadhaar?: string | null;
  pan?: string | null;
  gst?: string | null;
  bank_details?: any;
  social_links?: any;
  document_urls?: string[] | null;
  portfolio_urls?: string[] | null;
};

const pct = (n: number, d: number) => (d === 0 ? 0 : Math.round((n / d) * 100));

export function scoreApplication(a: App) {
  const docs = a.document_urls?.length ?? 0;
  const portfolio = a.portfolio_urls?.length ?? 0;
  const bank = (a.bank_details ?? {}) as any;
  const social = (a.social_links ?? {}) as any;

  // Document score: KYC IDs + uploaded docs
  const docChecks = [
    !!a.aadhaar && /^\d{12}$/.test(a.aadhaar.replace(/\s/g, "")),
    !!a.pan && /^[A-Z]{5}\d{4}[A-Z]$/i.test(a.pan),
    !!a.gst,
    docs >= 1,
    docs >= 2,
  ];
  const documentScore = pct(docChecks.filter(Boolean).length, docChecks.length);

  // Business score: business identity + media
  const bizChecks = [
    !!a.business_name,
    !!a.description && (a.description?.length ?? 0) >= 40,
    portfolio >= 1,
    portfolio >= 3,
    !!social.website || !!social.instagram,
  ];
  const businessScore = pct(bizChecks.filter(Boolean).length, bizChecks.length);

  // Profile completion: contact + address fields
  const profChecks = [
    !!a.full_name,
    !!a.email,
    !!a.phone && a.phone.replace(/\D/g, "").length >= 10,
    !!a.address,
    !!a.city,
  ];
  const profileScore = pct(profChecks.filter(Boolean).length, profChecks.length);

  // Trust score: bank verified + social presence + GST
  const trustChecks = [
    !!bank.holder_name,
    !!bank.account_number && /^\d{6,}$/.test(String(bank.account_number).replace(/\s/g, "")),
    !!bank.ifsc && /^[A-Z]{4}0[A-Z0-9]{6}$/i.test(bank.ifsc),
    !!a.gst,
    !!social.website,
  ];
  const trustScore = pct(trustChecks.filter(Boolean).length, trustChecks.length);

  const overall = Math.round(
    documentScore * 0.3 + businessScore * 0.25 + profileScore * 0.2 + trustScore * 0.25,
  );

  const band =
    overall >= 85 ? "Excellent" : overall >= 70 ? "Good" : overall >= 50 ? "Medium" : "High Risk";

  const priority: "high" | "medium" | "low" =
    overall < 50 ? "high" : overall < 75 ? "medium" : "low";

  return {
    documentScore,
    businessScore,
    profileScore,
    trustScore,
    overall,
    band,
    priority,
    checklist: {
      documents: documentScore >= 60,
      bank: trustChecks[0] && trustChecks[1] && trustChecks[2],
      businessImages: portfolio >= 1,
      contact: profChecks[1] && profChecks[2],
      social: !!social.website || !!social.instagram,
      business: !!a.business_name && !!a.description,
    },
  };
}

export function bandClass(band: string) {
  switch (band) {
    case "Excellent":
      return "text-emerald-400 border-emerald-400/40 bg-emerald-400/5";
    case "Good":
      return "text-gold border-gold/40 bg-gold/5";
    case "Medium":
      return "text-amber-400 border-amber-400/40 bg-amber-400/5";
    default:
      return "text-destructive border-destructive/40 bg-destructive/5";
  }
}
