import { createFileRoute } from "@tanstack/react-router";
import { GroupPortal } from "@/components/site/GroupPortal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MEYU Group — One Brand. Multiple Experiences." },
      {
        name: "description",
        content:
          "MEYU Group is a premium conglomerate spanning fashion, beauty, transport, travel and future ventures.",
      },
      { property: "og:title", content: "MEYU Group — One Brand. Multiple Experiences." },
      {
        property: "og:description",
        content: "Fashion, Beauty, Transport, Holidays and Future Innovations.",
      },
    ],
  }),
  component: GroupPortal,
});
