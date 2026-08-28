import type { MetadataRoute } from "next";
import { CAMPAIGNS } from "@/lib/campaigns";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.broncoplumbingdfw.com";
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${baseUrl}/logo.webp`,
        `${baseUrl}/og`,
        `${baseUrl}/colton-and-wife.webp`,
        `${baseUrl}/work-water-heater-diagnostic.webp`,
        `${baseUrl}/work-water-heater-install.webp`,
        `${baseUrl}/work-sewer-camera.webp`,
        `${baseUrl}/work-slab-leak.webp`,
      ],
    },
    // Campaign landing pages. /thank-you is deliberately absent: it is noindex
    // and only reachable by submitting a form.
    ...CAMPAIGNS.map((c) => ({
      url: `${baseUrl}/services/${c.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: `${baseUrl}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
