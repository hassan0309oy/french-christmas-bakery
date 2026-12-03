import { createFileRoute } from "@tanstack/react-router";
import { Shop } from "@/components/Shop";
import { PACKS, T } from "@/config/site";

export const Route = createFileRoute("/fr")({
  head: () => ({
    meta: [
      { title: T.fr.title },
      { name: "description", content: T.fr.metaDesc },
      { property: "og:title", content: T.fr.title },
      { property: "og:description", content: T.fr.metaDesc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: PACKS.map((pack) => ({
      rel: "preload",
      as: "image",
      href: pack.cover.fr,
      fetchPriority: "high" as const,
    })),
  }),
  component: () => <Shop lang="fr" />,
});
