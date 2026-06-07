import { useEffect, useState } from "react";
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Shield,
  Sparkles,
  Users,
  Award,
  Globe,
  ChevronRight,
  Building2,
  Plane,
  Truck,
  Briefcase,
  GraduationCap,
  Home as HomeIcon,
  Landmark,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const GOLD = "#C9A14A";
const GOLD_SOFT = "#E6C77A";
const BLACK = "#0A0A0A";

export function GroupPortal() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{ background: BLACK, color: "white", fontFamily: "'Inter', system-ui, sans-serif" }}
      className="min-h-screen overflow-x-hidden"
    >
      <style>{`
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
      `}</style>

      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled || menuOpen ? "py-3 backdrop-blur-xl" : "py-5 md:py-6"}`}
        style={{
          background: scrolled || menuOpen ? "rgba(10,10,10,0.92)" : "transparent",
          borderBottom: scrolled || menuOpen ? `1px solid ${GOLD}20` : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-6 flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 flex-shrink-0"
          >
            <div
              className="w-12 h-12 md:w-[3.25rem] md:h-[3.25rem] rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(201,161,74,0.4)]"
              style={{ background: `linear-gradient(135deg, ${GOLD}, #8a6a20)` }}
            >
              <span
                className="gp-serif text-2xl md:text-[1.7rem] font-bold"
                style={{ color: BLACK }}
              >
                M
              </span>
            </div>
            <span className="gp-serif text-[1.7rem] md:text-[2.05rem] font-semibold tracking-widest">
              MEYU
            </span>
          </a>
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10 text-xs xl:text-sm tracking-widest uppercase">
            {[
              ["Home", "#home"],
              ["About", "#about"],
              ["Businesses", "#businesses"],
              ["Ecosystem", "#ecosystem"],
              ["News", "#news"],
              ["Contact", "#contact"],
            ].map(([l, h]) => (
              <a
                key={l}
                href={h}
                className="hover:text-[color:var(--gp-gold)] transition"
                style={{ ["--gp-gold" as any]: GOLD }}
              >
                {l}
              </a>
            ))}
          </nav>
          <a
            href="#businesses"
            className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs tracking-widest uppercase gp-gold-btn font-semibold flex-shrink-0"
          >
            Explore <ArrowRight size={14} />
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-md"
            style={{ color: GOLD }}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div className="lg:hidden border-t mt-3 pt-4 pb-2" style={{ borderColor: `${GOLD}20` }}>
            <nav className="max-w-7xl mx-auto px-5 flex flex-col gap-1 text-sm tracking-widest uppercase">
              {[
                ["Home", "#home"],
                ["About", "#about"],
                ["Businesses", "#businesses"],
                ["Ecosystem", "#ecosystem"],
                ["News", "#news"],
                ["Contact", "#contact"],
              ].map(([l, h]) => (
                <a
                  key={l}
                  href={h}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 border-b"
                  style={{ borderColor: `${GOLD}15` }}
                >
                  {l}
                </a>
              ))}
              <a
                href="#businesses"
                onClick={() => setMenuOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs tracking-widest uppercase gp-gold-btn font-semibold"
              >
                Explore Businesses <ArrowRight size={14} />
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden gp-grain"
      >
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-40">
            <source
              src="https://cdn.coverr.co/videos/coverr-luxury-architecture-2735/1080p.mp4"
              type="video/mp4"
            />
          </video>
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, ${BLACK}cc 0%, ${BLACK}99 40%, ${BLACK} 100%)`,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at center, transparent 0%, ${BLACK} 80%)`,
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 md:px-6 py-24 md:py-32 w-full">
          <div
            className="gp-fade-up flex items-center gap-3 mb-8 text-xs tracking-[0.4em] uppercase"
            style={{ color: GOLD }}
          >
            <span className="w-12 h-px" style={{ background: GOLD }} /> Est. MEYU Group
          </div>
          <h1 className="gp-fade-up gp-delay-1 gp-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light leading-[1.05] max-w-5xl">
            One Brand.{" "}
            <em className="gp-gold-text not-italic font-medium">Multiple Experiences.</em>
          </h1>
          <p className="gp-fade-up gp-delay-2 mt-8 text-lg md:text-xl text-white/70 max-w-2xl leading-relaxed font-light">
            Fashion, Beauty and a curated Marketplace — crafted under one premium ecosystem.
          </p>
          <div className="gp-fade-up gp-delay-3 mt-12 flex flex-wrap gap-4">
            <a
              href="#businesses"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm tracking-widest uppercase gp-gold-btn font-semibold"
            >
              Explore Our Businesses <ArrowRight size={16} />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm tracking-widest uppercase gp-ghost-btn font-semibold transition"
            >
              Our Story
            </a>
          </div>
          <a
            href="#about"
            className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-xs tracking-widest uppercase text-white/40 hover:text-white/70 transition"
          >
            Scroll <ChevronDown size={14} />
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative py-20 md:py-28 lg:py-32 px-5 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div>
              <div className="text-xs tracking-[0.4em] uppercase mb-6" style={{ color: GOLD }}>
                — About MEYU Group
              </div>
              <h2 className="gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
                Where <span className="gp-gold-text">heritage</span> meets the future of business.
              </h2>
            </div>
            <div className="space-y-6 text-white/70 leading-relaxed text-lg font-light">
              <p>
                MEYU Group is a privately held conglomerate built on a single conviction — that
                every category, no matter how mature, deserves a more refined, more human
                experience.
              </p>
              <p>
                From the boulevards of luxury fashion to the highways of modern logistics and the
                horizons of premium travel, our divisions share one signature: uncompromising craft.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-6">
                {[
                  ["Mission", "Elevate everyday categories with premium experiences."],
                  ["Vision", "A trusted name across every meaningful industry."],
                  ["Values", "Craft. Integrity. Service. Innovation."],
                ].map(([t, d]) => (
                  <div key={t}>
                    <div className="text-xs tracking-widest uppercase mb-2" style={{ color: GOLD }}>
                      {t}
                    </div>
                    <div className="text-sm text-white/60">{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-px gp-gold-border rounded-2xl overflow-hidden"
            style={{ background: `${GOLD}20` }}
          >
            {[
              ["2M+", "Customers Served"],
              ["2", "Business Divisions"],
              ["500+", "Partner Network"],
              ["120+", "Service Locations"],
            ].map(([n, l]) => (
              <div key={l} className="p-10 text-center" style={{ background: BLACK }}>
                <div className="gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light gp-gold-text">
                  {n}
                </div>
                <div className="mt-3 text-xs tracking-widest uppercase text-white/60">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESSES */}
      <section
        id="businesses"
        className="relative py-20 md:py-28 lg:py-32 px-5 md:px-6"
        style={{ background: "linear-gradient(180deg, #0A0A0A 0%, #050505 100%)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="text-xs tracking-[0.4em] uppercase mb-6" style={{ color: GOLD }}>
              — Our Divisions
            </div>
            <h2 className="gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
              One group. <span className="gp-gold-text italic">Many worlds.</span>
            </h2>
            <p className="mt-6 text-white/60 text-lg font-light">
              Each MEYU platform is engineered as a flagship in its category.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                name: "MEYU Signature",
                tag: "Fashion · Beauty",
                desc: "Boutiques, makeup artists and curated beauty sellers — India's premier fashion marketplace.",
                href: "/signature",
                cta: "Enter MEYU Signature",
                external: false,
                icon: Sparkles,
                img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80",
              },
              {
                name: "MEYU Shopping",
                tag: "Marketplace · Retail",
                desc: "A curated shopping destination — lifestyle, home, accessories and signature collections in one place.",
                href: "/shopping",
                cta: "Enter MEYU Shopping",
                external: false,
                icon: Briefcase,
                img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80",
              },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <a
                  key={b.name}
                  href={b.href}
                  target={b.external ? "_blank" : undefined}
                  rel={b.external ? "noreferrer" : undefined}
                  className="group relative rounded-2xl overflow-hidden gp-gold-border gp-card-hover block"
                  style={{ background: "#0d0d0d" }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={b.img}
                      alt={b.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      style={{ filter: "brightness(0.6) saturate(0.8)" }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(180deg, transparent 0%, ${BLACK} 100%)`,
                      }}
                    />
                    <div
                      className="absolute top-5 left-5 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md"
                      style={{ background: `${GOLD}20`, border: `1px solid ${GOLD}` }}
                    >
                      <Icon size={20} style={{ color: GOLD }} />
                    </div>
                  </div>
                  <div className="p-7">
                    <div
                      className="text-[10px] tracking-widest uppercase mb-2"
                      style={{ color: GOLD }}
                    >
                      {b.tag}
                    </div>
                    <h3 className="gp-serif text-3xl font-light mb-3">{b.name}</h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-6 min-h-[60px]">
                      {b.desc}
                    </p>
                    <div
                      className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold"
                      style={{ color: GOLD }}
                    >
                      {b.cta}{" "}
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="relative py-20 md:py-28 lg:py-32 px-5 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="text-xs tracking-[0.4em] uppercase mb-6" style={{ color: GOLD }}>
                — Why MEYU
              </div>
              <h2 className="gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
                A standard the <span className="gp-gold-text italic">industry follows.</span>
              </h2>
            </div>
            <div
              className="lg:col-span-7 grid sm:grid-cols-2 gap-px gp-gold-border rounded-2xl overflow-hidden"
              style={{ background: `${GOLD}20` }}
            >
              {[
                [Award, "Trusted Brand", "Decades of compounding trust across categories."],
                [Sparkles, "Premium Services", "White-glove standards on every interaction."],
                [Shield, "Verified Partners", "Every partner vetted, every promise kept."],
                [Users, "Customer First", "Designed around the people we serve."],
                [Globe, "Technology Driven", "Enterprise-grade infrastructure & privacy."],
                [Building2, "Built to Last", "Long-horizon thinking, generational craft."],
              ].map(([Icon, t, d]: any) => (
                <div key={t} className="p-8" style={{ background: BLACK }}>
                  <Icon size={28} style={{ color: GOLD }} />
                  <div className="gp-serif text-2xl mt-5 mb-2">{t}</div>
                  <div className="text-sm text-white/60 leading-relaxed">{d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ECOSYSTEM FLOW */}
      <section
        id="ecosystem"
        className="relative py-20 md:py-28 lg:py-32 px-5 md:px-6 overflow-hidden"
        style={{ background: "#050505" }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{ background: `radial-gradient(circle at 50% 0%, ${GOLD}50, transparent 60%)` }}
        />
        <div className="max-w-5xl mx-auto relative">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="text-xs tracking-[0.4em] uppercase mb-6" style={{ color: GOLD }}>
              — The Ecosystem
            </div>
            <h2 className="gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
              One <span className="gp-gold-text italic">connected</span> universe.
            </h2>
            <p className="mt-6 text-white/60 text-lg font-light">
              Every MEYU platform stands independent — and stronger together.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            {[
              { name: "MEYU Group", sub: "Parent Conglomerate", icon: Landmark, primary: true },
              { name: "MEYU Signature", sub: "Fashion · Beauty", icon: Sparkles },
              { name: "MEYU Shopping", sub: "Marketplace · Retail", icon: Briefcase },
            ].map((n, i, arr) => {
              const Icon = n.icon;
              return (
                <div key={n.name} className="w-full flex flex-col items-center">
                  <div
                    className={`w-full max-w-2xl flex items-center gap-5 p-6 rounded-2xl gp-gold-border gp-card-hover`}
                    style={{
                      background: n.primary
                        ? `linear-gradient(135deg, ${GOLD}25, transparent)`
                        : "#0d0d0d",
                    }}
                  >
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{
                        background: n.primary
                          ? `linear-gradient(135deg, ${GOLD}, #8a6a20)`
                          : `${GOLD}15`,
                        border: `1px solid ${GOLD}`,
                      }}
                    >
                      <Icon size={22} style={{ color: n.primary ? BLACK : GOLD }} />
                    </div>
                    <div className="flex-1">
                      <div className="gp-serif text-2xl">{n.name}</div>
                      <div className="text-xs tracking-widest uppercase text-white/50 mt-1">
                        {n.sub}
                      </div>
                    </div>
                    {n.primary && (
                      <div
                        className="text-[10px] tracking-widest uppercase px-3 py-1 rounded-full"
                        style={{ background: GOLD, color: BLACK }}
                      >
                        Parent
                      </div>
                    )}
                  </div>
                  {i < arr.length - 1 && (
                    <div className="my-1 flex flex-col items-center">
                      <div className="w-px h-6" style={{ background: `${GOLD}60` }} />
                      <ChevronDown size={16} style={{ color: GOLD }} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FUTURE VISION */}
      <section className="relative py-20 md:py-28 lg:py-32 px-5 md:px-6 overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{ background: `radial-gradient(circle at 80% 20%, ${GOLD}30, transparent 50%)` }}
        />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="text-xs tracking-[0.4em] uppercase mb-6" style={{ color: GOLD }}>
              — The Road Ahead
            </div>
            <h2 className="gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
              The future, <span className="gp-gold-text italic">in motion.</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              [Landmark, "MEYU Finance", "Wealth & banking"],
              [HomeIcon, "MEYU Real Estate", "Premium properties"],
              [GraduationCap, "MEYU Education", "Future of learning"],
              [Briefcase, "More Ventures", "Coming soon"],
            ].map(([Icon, t, d]: any) => (
              <div
                key={t}
                className="p-10 rounded-2xl text-center gp-card-hover gp-gold-border"
                style={{ background: "#0d0d0d" }}
              >
                <div
                  className="w-14 h-14 mx-auto rounded-full flex items-center justify-center mb-6"
                  style={{ background: `${GOLD}15`, border: `1px solid ${GOLD}40` }}
                >
                  <Icon size={22} style={{ color: GOLD }} />
                </div>
                <div className="gp-serif text-2xl mb-2">{t}</div>
                <div className="text-xs tracking-widest uppercase text-white/50">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section
        id="news"
        className="relative py-20 md:py-28 lg:py-32 px-5 md:px-6"
        style={{ background: "#050505" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
            <div>
              <div className="text-xs tracking-[0.4em] uppercase mb-6" style={{ color: GOLD }}>
                — Newsroom
              </div>
              <h2 className="gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light">
                Latest from the group.
              </h2>
            </div>
            <a
              href="#"
              className="text-sm tracking-widest uppercase inline-flex items-center gap-2 hover:gap-3 transition-all"
              style={{ color: GOLD }}
            >
              All News <ChevronRight size={16} />
            </a>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                tag: "Announcement",
                date: "Jun 2026",
                title: "MEYU Signature crosses 1M registered customers",
                img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80",
              },
              {
                tag: "Launch",
                date: "May 2026",
                title: "MEYU Shopping unveils its flagship marketplace",
                img: "https://images.unsplash.com/photo-1483985988325-9e92ad08dcc8?w=900&q=80",
              },
              {
                tag: "Editorial",
                date: "Apr 2026",
                title: "MEYU Signature debuts the Spring Bridal Edit",
                img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80",
              },
            ].map((n) => (
              <article
                key={n.title}
                className="group rounded-2xl overflow-hidden gp-card-hover gp-gold-border"
                style={{ background: "#0d0d0d" }}
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={n.img}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    style={{ filter: "brightness(0.7)" }}
                  />
                </div>
                <div className="p-7">
                  <div className="flex items-center gap-3 text-xs tracking-widest uppercase mb-4">
                    <span style={{ color: GOLD }}>{n.tag}</span>
                    <span className="w-px h-3 bg-white/20" />
                    <span className="text-white/40">{n.date}</span>
                  </div>
                  <h3 className="gp-serif text-2xl font-light leading-snug group-hover:text-white transition">
                    {n.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative py-20 md:py-28 lg:py-32 px-5 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <div className="text-xs tracking-[0.4em] uppercase mb-6" style={{ color: GOLD }}>
                — Get in touch
              </div>
              <h2 className="gp-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-8">
                Let's build <span className="gp-gold-text italic">something premium</span> together.
              </h2>
              <p className="text-white/60 text-lg font-light leading-relaxed">
                For partnerships, press, or corporate enquiries, reach out to the MEYU Group office.
              </p>
            </div>
            <div className="space-y-6">
              {[
                [MapPin, "Corporate Office", "MEYU Group HQ, Bandra Kurla Complex, Mumbai, India"],
                [Mail, "Email", "corporate@meyu.com"],
                [Phone, "Phone", "+91 22 4000 0000"],
              ].map(([Icon, t, d]: any) => (
                <div
                  key={t}
                  className="flex gap-5 p-6 rounded-2xl gp-gold-border"
                  style={{ background: "#0d0d0d" }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: `${GOLD}15`, border: `1px solid ${GOLD}40` }}
                  >
                    <Icon size={18} style={{ color: GOLD }} />
                  </div>
                  <div>
                    <div className="text-xs tracking-widest uppercase mb-1" style={{ color: GOLD }}>
                      {t}
                    </div>
                    <div className="text-white/80">{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="relative py-20 px-6 border-t"
        style={{ background: "#050505", borderColor: `${GOLD}20` }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, ${GOLD}, #8a6a20)` }}
                >
                  <span className="gp-serif text-xl font-bold" style={{ color: BLACK }}>
                    M
                  </span>
                </div>
                <span className="gp-serif text-2xl tracking-widest">MEYU</span>
              </div>
              <p className="text-sm text-white/50 leading-relaxed">
                Building premium experiences across industries since inception.
              </p>
            </div>
            {[
              [
                "Quick Links",
                [
                  ["Home", "#home"],
                  ["About", "#about"],
                  ["Ecosystem", "#ecosystem"],
                  ["News", "#news"],
                  ["Contact", "#contact"],
                ],
              ],
              [
                "Divisions",
                [
                  ["MEYU Signature", "/signature"],
                  ["MEYU Shopping", "/shopping"],
                ],
              ],
              [
                "Legal",
                [
                  ["Privacy", "#"],
                  ["Terms", "#"],
                  ["Cookies", "#"],
                  ["Disclaimer", "#"],
                ],
              ],
            ].map(([title, items]: any) => (
              <div key={title}>
                <div className="text-xs tracking-widest uppercase mb-5" style={{ color: GOLD }}>
                  {title}
                </div>
                <ul className="space-y-3">
                  {items.map(([l, h]: any) => (
                    <li key={l}>
                      <a href={h} className="text-sm text-white/60 hover:text-white transition">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div
            className="pt-8 border-t flex flex-wrap items-center justify-between gap-4 text-xs tracking-widest uppercase text-white/40"
            style={{ borderColor: `${GOLD}20` }}
          >
            <div>© {new Date().getFullYear()} MEYU Group. All rights reserved.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition">
                LinkedIn
              </a>
              <a href="#" className="hover:text-white transition">
                Instagram
              </a>
              <a href="#" className="hover:text-white transition">
                X
              </a>
              <a href="#" className="hover:text-white transition">
                YouTube
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
