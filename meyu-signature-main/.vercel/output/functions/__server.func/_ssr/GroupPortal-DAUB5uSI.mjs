import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { A as ArrowRight, X, M as Menu, C as ChevronDown, c as Sparkles, B as Briefcase, d as Award, p as Shield, q as Users, G as Globe, r as Building2, s as Landmark, t as House, u as GraduationCap, v as ChevronRight, k as MapPin, h as Mail, P as Phone } from "../_libs/lucide-react.mjs";
const GOLD = "#C9A14A";
const GOLD_SOFT = "#E6C77A";
const BLACK = "#0A0A0A";
function GroupPortal() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [menuOpen, setMenuOpen] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: { background: BLACK, color: "white", fontFamily: "'Inter', system-ui, sans-serif" },
      className: "min-h-screen overflow-x-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');
        .gp-serif { font-family: 'Cormorant Garamond', serif; letter-spacing: -0.01em; }
        .gp-gold-text { background: linear-gradient(135deg, ${GOLD_SOFT} 0%, ${GOLD} 50%, #8a6a20 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
        .gp-gold-border { border: 1px solid ${GOLD}40; }
        .gp-gold-btn { background: linear-gradient(135deg, ${GOLD} 0%, #8a6a20 100%); color: ${BLACK}; }
        .gp-gold-btn:hover { background: linear-gradient(135deg, ${GOLD_SOFT} 0%, ${GOLD} 100%); }
        .gp-ghost-btn { border: 1px solid ${GOLD}; color: ${GOLD}; }
        .gp-ghost-btn:hover { background: ${GOLD}; color: ${BLACK}; }
        .gp-fade-up { animation: gpFadeUp 1s ease forwards; opacity: 0; transform: translateY(20px); }
        @keyframes gpFadeUp { to { opacity: 1; transform: translateY(0); } }
        .gp-delay-1 { animation-delay: .15s; } .gp-delay-2 { animation-delay: .3s; } .gp-delay-3 { animation-delay: .45s; }
        .gp-grain::before { content: ''; position: absolute; inset: 0; background-image: radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px); background-size: 3px 3px; pointer-events: none; }
        .gp-card-hover { transition: all .5s cubic-bezier(.2,.8,.2,1); }
        .gp-card-hover:hover { transform: translateY(-6px); border-color: ${GOLD}; box-shadow: 0 30px 60px -20px ${GOLD}30; }
        html { scroll-behavior: smooth; }
      ` }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "header",
          {
            className: `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled || menuOpen ? "py-3 backdrop-blur-xl" : "py-5 md:py-6"}`,
            style: {
              background: scrolled || menuOpen ? "rgba(10,10,10,0.92)" : "transparent",
              borderBottom: scrolled || menuOpen ? `1px solid ${GOLD}20` : "1px solid transparent"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 md:px-6 flex items-center justify-between gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "#home",
                    onClick: () => setMenuOpen(false),
                    className: "flex items-center gap-3 flex-shrink-0",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-12 h-12 md:w-[3.25rem] md:h-[3.25rem] rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(201,161,74,0.4)]",
                          style: { background: `linear-gradient(135deg, ${GOLD}, #8a6a20)` },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "gp-serif text-2xl md:text-[1.7rem] font-bold",
                              style: { color: BLACK },
                              children: "M"
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gp-serif text-[1.7rem] md:text-[2.05rem] font-semibold tracking-widest", children: "MEYU" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center gap-8 xl:gap-10 text-xs xl:text-sm tracking-widest uppercase", children: [
                  ["Home", "#home"],
                  ["About", "#about"],
                  ["Businesses", "#businesses"],
                  ["Ecosystem", "#ecosystem"],
                  ["News", "#news"],
                  ["Contact", "#contact"]
                ].map(([l, h]) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: h,
                    className: "hover:text-[color:var(--gp-gold)] transition",
                    style: { ["--gp-gold"]: GOLD },
                    children: l
                  },
                  l
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "#businesses",
                    className: "hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs tracking-widest uppercase gp-gold-btn font-semibold flex-shrink-0",
                    children: [
                      "Explore ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    onClick: () => setMenuOpen(!menuOpen),
                    className: "lg:hidden p-2 rounded-md",
                    style: { color: GOLD },
                    "aria-label": "Toggle menu",
                    children: menuOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 22 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 22 })
                  }
                )
              ] }),
              menuOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden border-t mt-3 pt-4 pb-2", style: { borderColor: `${GOLD}20` }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "max-w-7xl mx-auto px-5 flex flex-col gap-1 text-sm tracking-widest uppercase", children: [
                [
                  ["Home", "#home"],
                  ["About", "#about"],
                  ["Businesses", "#businesses"],
                  ["Ecosystem", "#ecosystem"],
                  ["News", "#news"],
                  ["Contact", "#contact"]
                ].map(([l, h]) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: h,
                    onClick: () => setMenuOpen(false),
                    className: "py-3 border-b",
                    style: { borderColor: `${GOLD}15` },
                    children: l
                  },
                  l
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "#businesses",
                    onClick: () => setMenuOpen(false),
                    className: "mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs tracking-widest uppercase gp-gold-btn font-semibold",
                    children: [
                      "Explore Businesses ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
                    ]
                  }
                )
              ] }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            id: "home",
            className: "relative min-h-screen flex items-center overflow-hidden gp-grain",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("video", { autoPlay: true, muted: true, loop: true, playsInline: true, className: "w-full h-full object-cover opacity-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "source",
                  {
                    src: "https://cdn.coverr.co/videos/coverr-luxury-architecture-2735/1080p.mp4",
                    type: "video/mp4"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute inset-0",
                    style: {
                      background: `linear-gradient(180deg, ${BLACK}cc 0%, ${BLACK}99 40%, ${BLACK} 100%)`
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute inset-0",
                    style: {
                      background: `radial-gradient(ellipse at center, transparent 0%, ${BLACK} 80%)`
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-7xl mx-auto px-5 md:px-6 py-24 md:py-32 w-full", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "gp-fade-up flex items-center gap-3 mb-8 text-xs tracking-[0.4em] uppercase",
                    style: { color: GOLD },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-12 h-px", style: { background: GOLD } }),
                      " Est. MEYU Group"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "gp-fade-up gp-delay-1 gp-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light leading-[1.05] max-w-5xl", children: [
                  "One Brand.",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("em", { className: "gp-gold-text not-italic font-medium", children: "Multiple Experiences." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "gp-fade-up gp-delay-2 mt-8 text-lg md:text-xl text-white/70 max-w-2xl leading-relaxed font-light", children: "Fashion, Beauty and a curated Marketplace — crafted under one premium ecosystem." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gp-fade-up gp-delay-3 mt-12 flex flex-wrap gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: "#businesses",
                      className: "inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm tracking-widest uppercase gp-gold-btn font-semibold",
                      children: [
                        "Explore Our Businesses ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "#about",
                      className: "inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm tracking-widest uppercase gp-ghost-btn font-semibold transition",
                      children: "Our Story"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "#about",
                    className: "absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-xs tracking-widest uppercase text-white/40 hover:text-white/70 transition",
                    children: [
                      "Scroll ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14 })
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "about", className: "relative py-20 md:py-28 lg:py-32 px-5 md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-20 items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.4em] uppercase mb-6", style: { color: GOLD }, children: "— About MEYU Group" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight", children: [
                "Where ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gp-gold-text", children: "heritage" }),
                " meets the future of business."
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 text-white/70 leading-relaxed text-lg font-light", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "MEYU Group is a privately held conglomerate built on a single conviction — that every category, no matter how mature, deserves a more refined, more human experience." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "From the boulevards of luxury fashion to the highways of modern logistics and the horizons of premium travel, our divisions share one signature: uncompromising craft." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-6 pt-6", children: [
                ["Mission", "Elevate everyday categories with premium experiences."],
                ["Vision", "A trusted name across every meaningful industry."],
                ["Values", "Craft. Integrity. Service. Innovation."]
              ].map(([t, d]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-widest uppercase mb-2", style: { color: GOLD }, children: t }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-white/60", children: d })
              ] }, t)) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "mt-24 grid grid-cols-2 md:grid-cols-4 gap-px gp-gold-border rounded-2xl overflow-hidden",
              style: { background: `${GOLD}20` },
              children: [
                ["2M+", "Customers Served"],
                ["2", "Business Divisions"],
                ["500+", "Partner Network"],
                ["120+", "Service Locations"]
              ].map(([n, l]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-10 text-center", style: { background: BLACK }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light gp-gold-text", children: n }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-xs tracking-widest uppercase text-white/60", children: l })
              ] }, l))
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            id: "businesses",
            className: "relative py-20 md:py-28 lg:py-32 px-5 md:px-6",
            style: { background: "linear-gradient(180deg, #0A0A0A 0%, #050505 100%)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-3xl mx-auto mb-20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.4em] uppercase mb-6", style: { color: GOLD }, children: "— Our Divisions" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight", children: [
                  "One group. ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gp-gold-text italic", children: "Many worlds." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-white/60 text-lg font-light", children: "Each MEYU platform is engineered as a flagship in its category." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-6 max-w-5xl mx-auto", children: [
                {
                  name: "MEYU Signature",
                  tag: "Fashion · Beauty",
                  desc: "Boutiques, makeup artists and curated beauty sellers — India's premier fashion marketplace.",
                  href: "/signature",
                  cta: "Enter MEYU Signature",
                  external: false,
                  icon: Sparkles,
                  img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80"
                },
                {
                  name: "MEYU Shopping",
                  tag: "Marketplace · Retail",
                  desc: "A curated shopping destination — lifestyle, home, accessories and signature collections in one place.",
                  href: "/shopping",
                  cta: "Enter MEYU Shopping",
                  external: false,
                  icon: Briefcase,
                  img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80"
                }
              ].map((b) => {
                const Icon = b.icon;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: b.href,
                    target: b.external ? "_blank" : void 0,
                    rel: b.external ? "noreferrer" : void 0,
                    className: "group relative rounded-2xl overflow-hidden gp-gold-border gp-card-hover block",
                    style: { background: "#0d0d0d" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-64 overflow-hidden", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: b.img,
                            alt: b.name,
                            className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110",
                            style: { filter: "brightness(0.6) saturate(0.8)" }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "absolute inset-0",
                            style: {
                              background: `linear-gradient(180deg, transparent 0%, ${BLACK} 100%)`
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "absolute top-5 left-5 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md",
                            style: { background: `${GOLD}20`, border: `1px solid ${GOLD}` },
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20, style: { color: GOLD } })
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-7", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "text-[10px] tracking-widest uppercase mb-2",
                            style: { color: GOLD },
                            children: b.tag
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "gp-serif text-3xl font-light mb-3", children: b.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-sm leading-relaxed mb-6 min-h-[60px]", children: b.desc }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold",
                            style: { color: GOLD },
                            children: [
                              b.cta,
                              " ",
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                ArrowRight,
                                {
                                  size: 14,
                                  className: "transition-transform group-hover:translate-x-1"
                                }
                              )
                            ]
                          }
                        )
                      ] })
                    ]
                  },
                  b.name
                );
              }) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative py-20 md:py-28 lg:py-32 px-5 md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-12 gap-16 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.4em] uppercase mb-6", style: { color: GOLD }, children: "— Why MEYU" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight", children: [
              "A standard the ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gp-gold-text italic", children: "industry follows." })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "lg:col-span-7 grid sm:grid-cols-2 gap-px gp-gold-border rounded-2xl overflow-hidden",
              style: { background: `${GOLD}20` },
              children: [
                [Award, "Trusted Brand", "Decades of compounding trust across categories."],
                [Sparkles, "Premium Services", "White-glove standards on every interaction."],
                [Shield, "Verified Partners", "Every partner vetted, every promise kept."],
                [Users, "Customer First", "Designed around the people we serve."],
                [Globe, "Technology Driven", "Enterprise-grade infrastructure & privacy."],
                [Building2, "Built to Last", "Long-horizon thinking, generational craft."]
              ].map(([Icon, t, d]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8", style: { background: BLACK }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 28, style: { color: GOLD } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gp-serif text-2xl mt-5 mb-2", children: t }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-white/60 leading-relaxed", children: d })
              ] }, t))
            }
          )
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            id: "ecosystem",
            className: "relative py-20 md:py-28 lg:py-32 px-5 md:px-6 overflow-hidden",
            style: { background: "#050505" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 opacity-20",
                  style: { background: `radial-gradient(circle at 50% 0%, ${GOLD}50, transparent 60%)` }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-3xl mx-auto mb-20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.4em] uppercase mb-6", style: { color: GOLD }, children: "— The Ecosystem" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight", children: [
                    "One ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gp-gold-text italic", children: "connected" }),
                    " universe."
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-white/60 text-lg font-light", children: "Every MEYU platform stands independent — and stronger together." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center gap-4", children: [
                  { name: "MEYU Group", sub: "Parent Conglomerate", icon: Landmark, primary: true },
                  { name: "MEYU Signature", sub: "Fashion · Beauty", icon: Sparkles },
                  { name: "MEYU Shopping", sub: "Marketplace · Retail", icon: Briefcase }
                ].map((n, i, arr) => {
                  const Icon = n.icon;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full flex flex-col items-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: `w-full max-w-2xl flex items-center gap-5 p-6 rounded-2xl gp-gold-border gp-card-hover`,
                        style: {
                          background: n.primary ? `linear-gradient(135deg, ${GOLD}25, transparent)` : "#0d0d0d"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0",
                              style: {
                                background: n.primary ? `linear-gradient(135deg, ${GOLD}, #8a6a20)` : `${GOLD}15`,
                                border: `1px solid ${GOLD}`
                              },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22, style: { color: n.primary ? BLACK : GOLD } })
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gp-serif text-2xl", children: n.name }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-widest uppercase text-white/50 mt-1", children: n.sub })
                          ] }),
                          n.primary && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "text-[10px] tracking-widest uppercase px-3 py-1 rounded-full",
                              style: { background: GOLD, color: BLACK },
                              children: "Parent"
                            }
                          )
                        ]
                      }
                    ),
                    i < arr.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "my-1 flex flex-col items-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-6", style: { background: `${GOLD}60` } }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 16, style: { color: GOLD } })
                    ] })
                  ] }, n.name);
                }) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-20 md:py-28 lg:py-32 px-5 md:px-6 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-30",
              style: { background: `radial-gradient(circle at 80% 20%, ${GOLD}30, transparent 50%)` }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-3xl mx-auto mb-20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.4em] uppercase mb-6", style: { color: GOLD }, children: "— The Road Ahead" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight", children: [
                "The future, ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gp-gold-text italic", children: "in motion." })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 md:grid-cols-4 gap-6", children: [
              [Landmark, "MEYU Finance", "Wealth & banking"],
              [House, "MEYU Real Estate", "Premium properties"],
              [GraduationCap, "MEYU Education", "Future of learning"],
              [Briefcase, "More Ventures", "Coming soon"]
            ].map(([Icon, t, d]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "p-10 rounded-2xl text-center gp-card-hover gp-gold-border",
                style: { background: "#0d0d0d" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-14 h-14 mx-auto rounded-full flex items-center justify-center mb-6",
                      style: { background: `${GOLD}15`, border: `1px solid ${GOLD}40` },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22, style: { color: GOLD } })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gp-serif text-2xl mb-2", children: t }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-widest uppercase text-white/50", children: d })
                ]
              },
              t
            )) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            id: "news",
            className: "relative py-20 md:py-28 lg:py-32 px-5 md:px-6",
            style: { background: "#050505" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-16 flex-wrap gap-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.4em] uppercase mb-6", style: { color: GOLD }, children: "— Newsroom" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light", children: "Latest from the group." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "#",
                    className: "text-sm tracking-widest uppercase inline-flex items-center gap-2 hover:gap-3 transition-all",
                    style: { color: GOLD },
                    children: [
                      "All News ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16 })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-8", children: [
                {
                  tag: "Announcement",
                  date: "Jun 2026",
                  title: "MEYU Signature crosses 1M registered customers",
                  img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80"
                },
                {
                  tag: "Launch",
                  date: "May 2026",
                  title: "MEYU Shopping unveils its flagship marketplace",
                  img: "https://images.unsplash.com/photo-1483985988325-9e92ad08dcc8?w=900&q=80"
                },
                {
                  tag: "Editorial",
                  date: "Apr 2026",
                  title: "MEYU Signature debuts the Spring Bridal Edit",
                  img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80"
                }
              ].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "article",
                {
                  className: "group rounded-2xl overflow-hidden gp-card-hover gp-gold-border",
                  style: { background: "#0d0d0d" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-56 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: n.img,
                        alt: "",
                        className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110",
                        style: { filter: "brightness(0.7)" }
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-7", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs tracking-widest uppercase mb-4", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: GOLD }, children: n.tag }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-px h-3 bg-white/20" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/40", children: n.date })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "gp-serif text-2xl font-light leading-snug group-hover:text-white transition", children: n.title })
                    ] })
                  ]
                },
                n.title
              )) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "contact", className: "relative py-20 md:py-28 lg:py-32 px-5 md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.4em] uppercase mb-6", style: { color: GOLD }, children: "— Get in touch" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-8", children: [
              "Let's build ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gp-gold-text italic", children: "something premium" }),
              " together."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-lg font-light leading-relaxed", children: "For partnerships, press, or corporate enquiries, reach out to the MEYU Group office." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: [
            [MapPin, "Corporate Office", "MEYU Group HQ, Bandra Kurla Complex, Mumbai, India"],
            [Mail, "Email", "corporate@meyu.com"],
            [Phone, "Phone", "+91 22 4000 0000"]
          ].map(([Icon, t, d]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex gap-5 p-6 rounded-2xl gp-gold-border",
              style: { background: "#0d0d0d" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0",
                    style: { background: `${GOLD}15`, border: `1px solid ${GOLD}40` },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18, style: { color: GOLD } })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-widest uppercase mb-1", style: { color: GOLD }, children: t }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white/80", children: d })
                ] })
              ]
            },
            t
          )) })
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "footer",
          {
            className: "relative py-20 px-6 border-t",
            style: { background: "#050505", borderColor: `${GOLD}20` },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-4 gap-12 mb-16", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-6", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-9 h-9 rounded-full flex items-center justify-center",
                        style: { background: `linear-gradient(135deg, ${GOLD}, #8a6a20)` },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gp-serif text-xl font-bold", style: { color: BLACK }, children: "M" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gp-serif text-2xl tracking-widest", children: "MEYU" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/50 leading-relaxed", children: "Building premium experiences across industries since inception." })
                ] }),
                [
                  [
                    "Quick Links",
                    [
                      ["Home", "#home"],
                      ["About", "#about"],
                      ["Ecosystem", "#ecosystem"],
                      ["News", "#news"],
                      ["Contact", "#contact"]
                    ]
                  ],
                  [
                    "Divisions",
                    [
                      ["MEYU Signature", "/signature"],
                      ["MEYU Shopping", "/shopping"]
                    ]
                  ],
                  [
                    "Legal",
                    [
                      ["Privacy", "#"],
                      ["Terms", "#"],
                      ["Cookies", "#"],
                      ["Disclaimer", "#"]
                    ]
                  ]
                ].map(([title, items]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-widest uppercase mb-5", style: { color: GOLD }, children: title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: items.map(([l, h]) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: h, className: "text-sm text-white/60 hover:text-white transition", children: l }) }, l)) })
                ] }, title))
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "pt-8 border-t flex flex-wrap items-center justify-between gap-4 text-xs tracking-widest uppercase text-white/40",
                  style: { borderColor: `${GOLD}20` },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      "© ",
                      (/* @__PURE__ */ new Date()).getFullYear(),
                      " MEYU Group. All rights reserved."
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "hover:text-white transition", children: "LinkedIn" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "hover:text-white transition", children: "Instagram" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "hover:text-white transition", children: "X" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "hover:text-white transition", children: "YouTube" })
                    ] })
                  ]
                }
              )
            ] })
          }
        )
      ]
    }
  );
}
export {
  GroupPortal as G
};
