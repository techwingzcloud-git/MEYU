import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/refund")({
  head: () => ({
    meta: [
      { title: "Refund Policy — MEYU Signature" },
      { name: "description", content: "Refund Policy for MEYU Signature." },
    ],
  }),
  component: () => (
    <article className="container-luxe py-16 max-w-3xl">
      <h1 className="font-display text-5xl">Refund Policy</h1>
      <p className="text-muted-foreground mt-6 leading-relaxed">
        Eligible returns must be initiated within 7 days of delivery. Bespoke and made-to-measure
        pieces are non-returnable. Refunds are processed within 7-10 business days.
      </p>
    </article>
  ),
});
