import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — MEYU Signature" },
      { name: "description", content: "Privacy Policy for MEYU Signature." },
    ],
  }),
  component: () => (
    <article className="container-luxe py-16 max-w-3xl">
      <h1 className="font-display text-5xl">Privacy Policy</h1>
      <p className="text-muted-foreground mt-6 leading-relaxed">
        We are committed to protecting your privacy. We collect only the information needed to
        process orders, deliver couture, and provide concierge service. Your data is never sold.
      </p>
    </article>
  ),
});
