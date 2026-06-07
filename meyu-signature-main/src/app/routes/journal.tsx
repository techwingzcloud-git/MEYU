import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — MEYU Signature" },
      {
        name: "description",
        content: "Editorials, interviews and atelier stories from MEYU Signature.",
      },
    ],
  }),
  component: Journal,
});

const posts = [
  {
    title: "Inside the atelier: Aabhushan's bridal couture",
    excerpt: "A day with Mumbai's heritage atelier as they craft a heirloom lehenga.",
    tag: "Atelier",
  },
  {
    title: "The new bridal palette: midnight & gold",
    excerpt: "Why this winter's brides are forsaking crimson for moody, regal hues.",
    tag: "Trend",
  },
  {
    title: "Priya Sharma on the bridal trial",
    excerpt: "MEYU's most-booked artist shares her trial-day ritual.",
    tag: "Interview",
  },
];

function Journal() {
  return (
    <section className="container-luxe py-16 md:py-24">
      <div className="text-xs tracking-luxe text-gold text-center">The Journal</div>
      <h1 className="mt-4 font-display text-5xl md:text-6xl text-center">
        Stories from the <span className="text-gold-gradient">atelier</span>.
      </h1>
      <div className="mt-16 grid md:grid-cols-3 gap-8">
        {posts.map((p, i) => (
          <Link
            key={i}
            to="/journal"
            className="group block border border-border/60 p-7 hover:border-gold/50 transition"
          >
            <div className="text-[10px] tracking-luxe text-gold">{p.tag}</div>
            <h2 className="mt-3 font-display text-2xl group-hover:text-gold transition">
              {p.title}
            </h2>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.excerpt}</p>
            <div className="mt-6 text-[10px] tracking-luxe text-foreground/70 group-hover:text-gold">
              Read more →
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
