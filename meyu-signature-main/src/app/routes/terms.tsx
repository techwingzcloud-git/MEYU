import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — MEYU Signature" },
      { name: "description", content: "Terms & Conditions for MEYU Signature." },
    ],
  }),
  component: () => (
    <article className="container-luxe py-16 max-w-3xl">
      <h1 className="font-display text-5xl">Terms & Conditions</h1>
      <p className="text-muted-foreground mt-6 leading-relaxed">
        By using MEYU Signature you agree to our terms of service. All sales are final unless
        otherwise stated. Bespoke orders cannot be returned.
      </p>
    </article>
  ),
});
