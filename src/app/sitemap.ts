import type { MetadataRoute } from "next";
import { posts } from "@/data/posts";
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
      url: `${baseUrl}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.dateModified ?? post.datePublished),
      changeFrequency: "monthly" as const,
      priority: 0.6,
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
