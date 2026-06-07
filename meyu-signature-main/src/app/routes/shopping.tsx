import { createFileRoute, Link } from "@tanstack/react-router";
import { ShoppingBag, Sparkles } from "lucide-react";

export const Route = createFileRoute("/shopping")({
  head: () => ({
    meta: [
      { title: "MEYU Shopping — Curated Marketplace" },
      {
        name: "description",
        content:
          "MEYU Shopping — a curated destination for lifestyle, accessories, home and signature collections.",
      },
      { property: "og:title", content: "MEYU Shopping" },
      { property: "og:description", content: "A curated MEYU marketplace experience." },
    ],
  }),
  component: ShoppingPage,
});

function ShoppingPage() {
  return (
    <section className="container-luxe py-24 text-center">
      <div className="mx-auto max-w-2xl">
        <div className="inline-flex items-center gap-2 text-xs tracking-luxe text-gold">
          <Sparkles className="h-3.5 w-3.5" />
          Coming Soon
        </div>
        <h1 className="mt-6 font-display text-5xl md:text-6xl leading-tight">
          MEYU <span className="text-gold-gradient">Shopping</span>
        </h1>
        <p className="mt-6 text-muted-foreground leading-relaxed">
          A curated MEYU marketplace — lifestyle, home, accessories and signature collections,
          presented with the same uncompromising craft as the rest of the MEYU world.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/signature"
            className="inline-flex items-center gap-2 bg-gold-gradient px-7 py-3.5 text-xs tracking-luxe text-ink hover:opacity-90 transition"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Explore MEYU Signature
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 border border-gold/40 px-7 py-3.5 text-xs tracking-luxe text-gold hover:bg-gold/10 transition"
          >
            Back to MEYU Group
          </Link>
        </div>
      </div>
    </section>
  );
}
