import { createFileRoute, Link } from "@tanstack/react-router";
const faqs: [string, string][] = [
  ["How do I track my order?", "Sign in and visit your Account → Orders."],
  ["Do you ship internationally?", "Yes, MEYU ships worldwide. Duties may apply."],
  ["How do I book a makeup artist?", "Visit any artist profile and choose a package."],
  ["Can I customize a piece?", "Most ateliers accept bespoke requests. Message concierge."],
];
export const Route = createFileRoute("/help")({
  head: () => ({
    meta: [
      { title: "Help Center — MEYU Signature" },
      { name: "description", content: "Answers to common questions." },
    ],
  }),
  component: () => (
    <section className="container-luxe py-16">
      <h1 className="font-display text-5xl">Help Center</h1>
      <div className="mt-10 divide-y divide-border/60 max-w-2xl">
        {faqs.map(([q, a]) => (
          <details key={q} className="py-5 group">
            <summary className="font-display text-lg cursor-pointer group-hover:text-gold">
              {q}
            </summary>
            <p className="mt-3 text-sm text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
      <Link
        to="/contact"
        className="mt-10 inline-block bg-gold-gradient px-7 py-3 text-xs tracking-luxe text-ink"
      >
        Contact Concierge
      </Link>
    </section>
  ),
});
