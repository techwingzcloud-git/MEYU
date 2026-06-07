import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowRight, Sparkles, ShieldCheck, Scissors, Award } from "lucide-react";
import heroFashion from "@/assets/hero-fashion.jpg";
import heroBeauty from "@/assets/hero-beauty.jpg";
import { CategoryCarousel } from "@/components/site/CategoryCarousel";
import { ProductCard } from "@/components/site/ProductCard";
import { ArtistCard } from "@/components/site/ArtistCard";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts, fetchArtists } from "@/lib/marketplace";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/signature")({
  head: () => ({
    meta: [
      { title: "MEYU Signature — Luxury Couture & Master Makeup Artists" },
      {
        name: "description",
        content:
          "Discover handpicked boutique couture and India's most sought-after makeup artists, all in one luxurious destination.",
      },
      { property: "og:title", content: "MEYU Signature" },
      { property: "og:description", content: "Luxury couture & makeup artists, curated." },
    ],
  }),
  component: SignatureHome,
});

function SignatureHome() {
  const nav = useNavigate();
  const { user, loading } = useAuth();
  useEffect(() => {
    if (!loading && !user) {
      nav({ to: "/auth", search: { redirect: "/signature" } as any });
    }
  }, [loading, user, nav]);

  const { data: featured = [] } = useQuery({
    queryKey: ["home-products"],
    queryFn: () => fetchProducts({ limit: 8 }),
  });
  const { data: artists = [] } = useQuery({
    queryKey: ["home-artists"],
    queryFn: () => fetchArtists(),
  });

  if (loading || !user) {
    return (
      <div className="container-luxe py-32 text-center">
        <div className="inline-flex items-center gap-2 text-xs tracking-luxe text-gold">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          Preparing MEYU Signature…
        </div>
      </div>
    );
  }

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="container-luxe grid lg:grid-cols-12 gap-8 pt-10 lg:pt-20 pb-20">
          <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
            <div className="flex items-center gap-3 text-xs tracking-luxe text-gold">
              <span className="h-px w-10 bg-gold/60" />
              India · Est. 2024
            </div>
            <h1 className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05]">
              The atelier of <span className="text-gold-gradient">timeless</span> Indian luxury.
            </h1>
            <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
              A curated meeting place for India's finest boutiques and master makeup artists. One
              destination — for the bride, the muse, and the woman who knows her worth.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/boutiques"
                className="group inline-flex items-center gap-2 bg-gold-gradient px-7 py-3.5 text-xs tracking-luxe text-ink hover:opacity-90 transition"
              >
                Explore Boutiques
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/artists"
                className="inline-flex items-center gap-2 border border-gold/40 px-7 py-3.5 text-xs tracking-luxe text-gold hover:bg-gold/10 transition"
              >
                Book a Makeup Artist
              </Link>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-6 max-w-md">
              {[
                ["500+", "Boutiques"],
                ["2,000+", "Artists"],
                ["1L+", "Patrons"],
              ].map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-3xl text-gold-gradient">{n}</div>
                  <div className="mt-1 text-[10px] tracking-luxe text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 relative">
            <div className="grid grid-cols-5 grid-rows-6 gap-3 h-[520px] md:h-[640px]">
              <div className="col-span-3 row-span-6 relative overflow-hidden">
                <img
                  src={heroFashion}
                  alt="Luxury black saree with gold embroidery"
                  width={1080}
                  height={1920}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-gold/20" />
              </div>
              <div className="col-span-2 row-span-4 relative overflow-hidden">
                <img
                  src={heroBeauty}
                  alt="Makeup artist applying gold eyeshadow"
                  loading="lazy"
                  width={800}
                  height={1024}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-gold/20" />
              </div>
              <div className="col-span-2 row-span-2 bg-card border border-gold/20 p-5 flex flex-col justify-between">
                <Sparkles className="h-5 w-5 text-gold" />
                <div>
                  <div className="text-[10px] tracking-luxe text-gold">Bridal Week</div>
                  <div className="mt-1 font-display text-xl leading-tight">Live now in atelier</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hairline" />
      </section>

      {/* VALUES STRIP */}
      <section className="container-luxe py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          [Award, "Handpicked Boutiques", "Vetted ateliers only"],
          [Scissors, "Master Artistry", "Top 1% of India's MUAs"],
          [ShieldCheck, "Guaranteed Authentic", "100% original craft"],
          [Sparkles, "White-Glove Service", "Concierge-level care"],
        ].map(([Icon, t, s], i) => {
          const I = Icon as typeof Award;
          return (
            <div key={i} className="flex items-start gap-3">
              <I className="h-5 w-5 text-gold mt-0.5" />
              <div>
                <div className="text-sm text-foreground">{t as string}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{s as string}</div>
              </div>
            </div>
          );
        })}
      </section>

      {/* CATEGORIES */}
      <section className="container-luxe pt-20">
        <SectionHeader
          eyebrow="The Edit"
          title="Shop by category"
          cta={{ to: "/boutiques", label: "View all" }}
        />
        <div className="mt-10">
          <CategoryCarousel />
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container-luxe pt-24">
        <SectionHeader
          eyebrow="Atelier Picks"
          title="This week's most coveted"
          cta={{ to: "/boutiques", label: "Browse all" }}
        />
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
          {featured.length === 0 ? (
            <div className="col-span-2 lg:col-span-4 text-center text-muted-foreground py-16 border border-border/60">
              New atelier drops arriving soon.
            </div>
          ) : (
            featured.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)
          )}
        </div>
      </section>

      {/* BEAUTY BAND */}
      <section className="mt-28 relative">
        <div className="container-luxe grid lg:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-[5/4] overflow-hidden order-2 lg:order-1">
            <img
              src={heroBeauty}
              alt="Beauty editorial"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-gold/20" />
          </div>
          <div className="order-1 lg:order-2">
            <div className="text-xs tracking-luxe text-gold">The Beauty House</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight">
              Book India's most <span className="text-gold-gradient">sought-after</span> makeup
              artists.
            </h2>
            <p className="mt-5 text-muted-foreground max-w-lg leading-relaxed">
              From editorial soft glam to heirloom bridal artistry — book a trial, lock your wedding
              date, or commission an at-home glam call with the country's leading MUAs.
            </p>
            <Link
              to="/artists"
              className="mt-8 inline-flex items-center gap-2 bg-gold-gradient px-7 py-3.5 text-xs tracking-luxe text-ink hover:opacity-90 transition"
            >
              Discover Artists <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ARTISTS */}
      <section className="container-luxe pt-24">
        <SectionHeader
          eyebrow="The Beauty House"
          title="Master makeup artists"
          cta={{ to: "/artists", label: "All artists" }}
        />
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {artists.length === 0 ? (
            <div className="col-span-2 lg:col-span-4 text-center text-muted-foreground py-16 border border-border/60">
              Our master artists are being invited. Apply or check back shortly.
            </div>
          ) : (
            artists.slice(0, 4).map((a) => <ArtistCard key={a.user_id} artist={a} />)
          )}
        </div>
      </section>

      {/* JOURNAL TEASER */}
      <section className="container-luxe pt-28">
        <div className="border border-gold/25 bg-card/40 px-8 md:px-16 py-16 md:py-20 text-center">
          <div className="text-xs tracking-luxe text-gold">Invitation only</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">
            Join the MEYU <span className="text-gold-gradient">Cercle</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Early access to bridal drops, private trunk shows, and concierge styling — straight to
            your inbox.
          </p>
          <form className="mt-8 max-w-md mx-auto flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold transition"
              aria-label="Email"
            />
            <button className="bg-gold-gradient px-5 py-3 text-xs tracking-luxe text-ink">
              Join
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function SectionHeader({
  eyebrow,
  title,
  cta,
}: {
  eyebrow: string;
  title: string;
  cta?: { to: string; label: string };
}) {
  return (
    <div className="flex items-end justify-between gap-6 border-b border-border/60 pb-5">
      <div>
        <div className="text-xs tracking-luxe text-gold">{eyebrow}</div>
        <h2 className="mt-2 font-display text-3xl md:text-4xl">{title}</h2>
      </div>
      {cta && (
        <Link
          to={cta.to}
          className="text-xs tracking-luxe text-foreground/70 hover:text-gold transition shrink-0 inline-flex items-center gap-1"
        >
          {cta.label} <ArrowRight className="h-3 w-3" />
        </Link>
      )}
    </div>
  );
}
