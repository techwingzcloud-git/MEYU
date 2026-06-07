import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, ShieldCheck, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — MEYU Signature" },
      {
        name: "description",
        content:
          "MEYU Signature is India's premier luxury marketplace for couture and master artistry.",
      },
      { property: "og:title", content: "About MEYU Signature" },
      {
        property: "og:description",
        content: "Curated luxury — boutiques, ateliers, and master makeup artists.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="border-b border-border/60">
        <div className="container-luxe py-20 text-center">
          <div className="text-xs tracking-luxe text-gold">Our story</div>
          <h1 className="mt-4 font-display text-5xl md:text-6xl">
            The atelier of <span className="text-gold-gradient">Indian luxury</span>.
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            MEYU Signature is a curated meeting place for India's finest boutiques and master makeup
            artists — built for the bride, the muse, and the woman who knows her worth.
          </p>
        </div>
      </section>
      <section className="container-luxe py-20 grid md:grid-cols-3 gap-8">
        {[
          [Award, "Vetted Boutiques", "Every atelier is reviewed by our concierge curators."],
          [ShieldCheck, "Authenticity Promise", "Each piece comes with verified craftsmanship."],
          [Sparkles, "Master Artistry", "Top 1% of India's makeup artists, bookable in minutes."],
        ].map(([I, t, d], i) => {
          const Icon = I as typeof Award;
          return (
            <div key={i} className="border border-border/60 p-8">
              <Icon className="h-6 w-6 text-gold" />
              <h3 className="mt-5 font-display text-xl">{t as string}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{d as string}</p>
            </div>
          );
        })}
      </section>
      <section className="container-luxe pb-20 text-center">
        <Link
          to="/shop"
          className="inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink"
        >
          Discover the Edit
        </Link>
      </section>
    </>
  );
}
