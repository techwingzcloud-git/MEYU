import { createFileRoute } from "@tanstack/react-router";
import { GroupPortal } from "@/components/site/GroupPortal";

export const Route = createFileRoute("/group")({
  head: () => ({
    meta: [
      { title: "MEYU Group — One Brand. Multiple Experiences." },
      {
        name: "description",
        content:
          "MEYU Group is a premium conglomerate spanning fashion, transport, travel and future ventures.",
      },
      { property: "og:title", content: "MEYU Group" },
      {
        property: "og:description",
        content: "Fashion, Beauty, Transport, Holidays and Future Innovations.",
      },
    ],
  }),
  component: GroupPortal,
});
