import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth, e as fetchProducts, g as fetchArtists, d as bridal, s as saree, l as lehenga, k as kurti } from "./router-D7_qdocX.mjs";
import { P as ProductCard } from "./ProductCard-Ci1mIi86.mjs";
import { A as ArtistCard } from "./ArtistCard-CZW_rxXd.mjs";
import { a as useQuery } from "../_libs/tanstack__react-query.mjs";
import "../_libs/sonner.mjs";
import { c as Sparkles, A as ArrowRight, d as Award, e as Scissors, f as ShieldCheck, C as ChevronDown } from "../_libs/lucide-react.mjs";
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
import "../_libs/tanstack__query-core.mjs";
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
import "../_libs/zod.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
const heroFashion = "/assets/hero-fashion-CW-eAsZM.jpg";
const heroBeauty = "/assets/hero-beauty-B0JRn8EW.jpg";
const u = (id) => `https://images.unsplash.com/${id}?w=900&q=80&auto=format&fit=crop`;
const categories = [
  {
    slug: "bridal",
    name: "Bridal Couture",
    image: bridal,
    count: 142,
    subcategories: [
      { slug: "a-line", name: "A-Line Gowns", image: u("photo-1594938298603-c8148c4dae35") },
      { slug: "ball-gown", name: "Ball Gowns", image: u("photo-1583391733956-6c78276477e2") },
      { slug: "mermaid", name: "Mermaid Gowns", image: u("photo-1566174053879-31528523f8ae") },
      { slug: "trumpet", name: "Trumpet Gowns", image: u("photo-1571513722275-4b41940f54b8") },
      { slug: "sheath", name: "Sheath Gowns", image: u("photo-1525257831700-e8cb5152dd45") },
      {
        slug: "fit-and-flare",
        name: "Fit-and-Flare Gowns",
        image: u("photo-1469334031218-e382a71b716b")
      }
    ]
  },
  {
    slug: "sarees",
    name: "Signature Sarees",
    image: saree,
    count: 318,
    subcategories: [
      {
        slug: "kanchipuram",
        name: "Kanchipuram Sarees",
        image: u("photo-1610030469983-98e550d6193c")
      },
      { slug: "banarasi", name: "Banarasi Sarees", image: u("photo-1610189025329-6bdf25d2bb87") },
      { slug: "silk", name: "Silk Sarees", image: u("photo-1583391733956-6c78276477e2") },
      { slug: "bridal", name: "Bridal Sarees", image: u("photo-1610030181087-540017dc9d61") },
      { slug: "designer", name: "Designer Sarees", image: u("photo-1583391733981-3fb6a4c8b1d0") },
      { slug: "handwoven", name: "Handwoven Sarees", image: u("photo-1591777334915-3a47a4ee20fa") }
    ]
  },
  {
    slug: "lehengas",
    name: "Lehengas",
    image: lehenga,
    count: 96,
    subcategories: [
      { slug: "bridal", name: "Bridal Lehengas", image: u("photo-1602173574767-37ac01994b2a") },
      { slug: "designer", name: "Designer Lehengas", image: u("photo-1606513542745-97629752a13b") },
      { slug: "party", name: "Party Wear Lehengas", image: u("photo-1610652492500-ded49ceeb378") },
      { slug: "velvet", name: "Velvet Lehengas", image: u("photo-1583391733938-9c47f6c0c4d4") },
      {
        slug: "embroidered",
        name: "Embroidered Lehengas",
        image: u("photo-1594736797933-d0c62a7c2cca")
      },
      { slug: "silk", name: "Silk Lehengas", image: u("photo-1610652492500-ded49ceeb378") }
    ]
  },
  {
    slug: "kurtis",
    name: "Kurtis & Sets",
    image: kurti,
    count: 204,
    subcategories: [
      { slug: "anarkali", name: "Anarkali Sets", image: u("photo-1610030469668-8e4a5f70d29b") },
      {
        slug: "straight-cut",
        name: "Straight Cut Kurtis",
        image: u("photo-1591196437056-1a2f96b1f7b9")
      },
      { slug: "a-line", name: "A-Line Kurtis", image: u("photo-1583391733975-b30c70b48f00") },
      { slug: "printed", name: "Printed Kurtis", image: u("photo-1596993100471-c3905dafa78e") },
      { slug: "palazzo", name: "Palazzo Sets", image: u("photo-1583391733956-6c78276477e2") },
      { slug: "co-ord", name: "Co-ord Sets", image: u("photo-1596993100586-1d24c5d2dba2") }
    ]
  }
];
function CategoryCarousel() {
  const [open, setOpen] = reactExports.useState(null);
  const loop = [...categories, ...categories];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes meyu-marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .meyu-marquee-track {
          animation: meyu-marquee 40s linear infinite;
        }
        .meyu-marquee:hover .meyu-marquee-track {
          animation-play-state: paused;
        }
        .meyu-edge-fade::before,
        .meyu-edge-fade::after {
          content: "";
          position: absolute;
          top: 0; bottom: 0;
          width: 80px;
          z-index: 2;
          pointer-events: none;
        }
        .meyu-edge-fade::before { left: 0;  background: linear-gradient(90deg, var(--background), transparent); }
        .meyu-edge-fade::after  { right: 0; background: linear-gradient(270deg, var(--background), transparent); }
      ` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "meyu-marquee meyu-edge-fade relative overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "meyu-marquee-track flex gap-5 w-max", children: loop.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      CategoryCard,
      {
        c,
        isOpen: open === c.slug,
        onToggle: () => setOpen((o) => o === c.slug ? null : c.slug)
      },
      `${c.slug}-${i}`
    )) }) }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx(
      SubcategoryGrid,
      {
        category: categories.find((c) => c.slug === open),
        onClose: () => setOpen(null)
      }
    )
  ] });
}
function CategoryCard({
  c,
  isOpen,
  onToggle
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: onToggle,
      className: `group/card relative w-[260px] md:w-[300px] aspect-[3/4] overflow-hidden shrink-0 ring-1 transition-all duration-500 ${isOpen ? "ring-gold" : "ring-gold/15 hover:ring-gold/50"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: c.image,
            alt: c.name,
            loading: "lazy",
            className: "absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] group-hover/card:scale-110"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 bottom-0 p-5 text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] tracking-luxe text-gold", children: [
            c.count,
            " pieces"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-foreground", children: c.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ChevronDown,
              {
                className: `h-4 w-4 text-gold transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function SubcategoryGrid({ category, onClose }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 border border-gold/30 bg-card/40 p-6 md:p-8 animate-in fade-in slide-in-from-top-2 duration-500", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-gold", children: "Explore" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "mt-1 font-display text-2xl md:text-3xl", children: category.name })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: onClose,
          className: "text-xs tracking-luxe text-muted-foreground hover:text-gold transition",
          children: "Close"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4", children: category.subcategories.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/shop",
        className: "group/sub relative aspect-[3/4] overflow-hidden ring-1 ring-gold/15 hover:ring-gold/50 transition",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: s.image,
              alt: s.name,
              loading: "lazy",
              className: "absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover/sub:scale-110"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 bottom-0 p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs md:text-sm font-medium text-foreground leading-tight", children: s.name }) })
        ]
      },
      s.slug
    )) })
  ] });
}
function SignatureHome() {
  const nav = useNavigate();
  const {
    user,
    loading
  } = useAuth();
  reactExports.useEffect(() => {
    if (!loading && !user) {
      nav({
        to: "/auth",
        search: {
          redirect: "/signature"
        }
      });
    }
  }, [loading, user, nav]);
  const {
    data: featured = []
  } = useQuery({
    queryKey: ["home-products"],
    queryFn: () => fetchProducts({
      limit: 8
    })
  });
  const {
    data: artists = []
  } = useQuery({
    queryKey: ["home-artists"],
    queryFn: () => fetchArtists()
  });
  if (loading || !user) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-luxe py-32 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 text-xs tracking-luxe text-gold", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3.5 w-3.5 animate-pulse" }),
      "Preparing MEYU Signature…"
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe grid lg:grid-cols-12 gap-8 pt-10 lg:pt-20 pb-20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-6 flex flex-col justify-center order-2 lg:order-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs tracking-luxe text-gold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-10 bg-gold/60" }),
            "India · Est. 2024"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-6 font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05]", children: [
            "The atelier of ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold-gradient", children: "timeless" }),
            " Indian luxury."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed", children: "A curated meeting place for India's finest boutiques and master makeup artists. One destination — for the bride, the muse, and the woman who knows her worth." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-9 flex flex-wrap gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/boutiques", className: "group inline-flex items-center gap-2 bg-gold-gradient px-7 py-3.5 text-xs tracking-luxe text-ink hover:opacity-90 transition", children: [
              "Explore Boutiques",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3.5 w-3.5 transition-transform group-hover:translate-x-1" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/artists", className: "inline-flex items-center gap-2 border border-gold/40 px-7 py-3.5 text-xs tracking-luxe text-gold hover:bg-gold/10 transition", children: "Book a Makeup Artist" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 grid grid-cols-3 gap-6 max-w-md", children: [["500+", "Boutiques"], ["2,000+", "Artists"], ["1L+", "Patrons"]].map(([n, l]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl text-gold-gradient", children: n }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-[10px] tracking-luxe text-muted-foreground", children: l })
          ] }, l)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-6 order-1 lg:order-2 relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-5 grid-rows-6 gap-3 h-[520px] md:h-[640px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-3 row-span-6 relative overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: heroFashion, alt: "Luxury black saree with gold embroidery", width: 1080, height: 1920, className: "h-full w-full object-cover" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 ring-1 ring-gold/20" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 row-span-4 relative overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: heroBeauty, alt: "Makeup artist applying gold eyeshadow", loading: "lazy", width: 800, height: 1024, className: "h-full w-full object-cover" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 ring-1 ring-gold/20" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 row-span-2 bg-card border border-gold/20 p-5 flex flex-col justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-5 w-5 text-gold" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-gold", children: "Bridal Week" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-display text-xl leading-tight", children: "Live now in atelier" })
            ] })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hairline" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "container-luxe py-10 grid grid-cols-2 md:grid-cols-4 gap-6", children: [[Award, "Handpicked Boutiques", "Vetted ateliers only"], [Scissors, "Master Artistry", "Top 1% of India's MUAs"], [ShieldCheck, "Guaranteed Authentic", "100% original craft"], [Sparkles, "White-Glove Service", "Concierge-level care"]].map(([Icon, t, s], i) => {
      const I = Icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(I, { className: "h-5 w-5 text-gold mt-0.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-foreground", children: t }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-0.5", children: s })
        ] })
      ] }, i);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-luxe pt-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { eyebrow: "The Edit", title: "Shop by category", cta: {
        to: "/boutiques",
        label: "View all"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryCarousel, {}) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-luxe pt-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { eyebrow: "Atelier Picks", title: "This week's most coveted", cta: {
        to: "/boutiques",
        label: "Browse all"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10", children: featured.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2 lg:col-span-4 text-center text-muted-foreground py-16 border border-border/60", children: "New atelier drops arriving soon." }) : featured.slice(0, 4).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product: p }, p.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mt-28 relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe grid lg:grid-cols-2 gap-10 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[5/4] overflow-hidden order-2 lg:order-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: heroBeauty, alt: "Beauty editorial", loading: "lazy", className: "h-full w-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 ring-1 ring-gold/20" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "order-1 lg:order-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "The Beauty House" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-4 font-display text-4xl md:text-5xl leading-tight", children: [
          "Book India's most ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold-gradient", children: "sought-after" }),
          " makeup artists."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-muted-foreground max-w-lg leading-relaxed", children: "From editorial soft glam to heirloom bridal artistry — book a trial, lock your wedding date, or commission an at-home glam call with the country's leading MUAs." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/artists", className: "mt-8 inline-flex items-center gap-2 bg-gold-gradient px-7 py-3.5 text-xs tracking-luxe text-ink hover:opacity-90 transition", children: [
          "Discover Artists ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3.5 w-3.5" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-luxe pt-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { eyebrow: "The Beauty House", title: "Master makeup artists", cta: {
        to: "/artists",
        label: "All artists"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6", children: artists.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2 lg:col-span-4 text-center text-muted-foreground py-16 border border-border/60", children: "Our master artists are being invited. Apply or check back shortly." }) : artists.slice(0, 4).map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(ArtistCard, { artist: a }, a.user_id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "container-luxe pt-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-gold/25 bg-card/40 px-8 md:px-16 py-16 md:py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Invitation only" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-4 font-display text-4xl md:text-5xl", children: [
        "Join the MEYU ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold-gradient", children: "Cercle" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground max-w-xl mx-auto", children: "Early access to bridal drops, private trunk shows, and concierge styling — straight to your inbox." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "mt-8 max-w-md mx-auto flex gap-2", onSubmit: (e) => e.preventDefault(), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", placeholder: "your@email.com", className: "flex-1 bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold transition", "aria-label": "Email" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "bg-gold-gradient px-5 py-3 text-xs tracking-luxe text-ink", children: "Join" })
      ] })
    ] }) })
  ] });
}
function SectionHeader({
  eyebrow,
  title,
  cta
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between gap-6 border-b border-border/60 pb-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: eyebrow }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 font-display text-3xl md:text-4xl", children: title })
    ] }),
    cta && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: cta.to, className: "text-xs tracking-luxe text-foreground/70 hover:text-gold transition shrink-0 inline-flex items-center gap-1", children: [
      cta.label,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
    ] })
  ] });
}
export {
  SignatureHome as component
};
