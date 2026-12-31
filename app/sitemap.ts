import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://kactuspub.cl", changeFrequency: "weekly", priority: 1 },
    { url: "https://kactuspub.cl/eventos", changeFrequency: "monthly", priority: 0.9 },
  ];
}
