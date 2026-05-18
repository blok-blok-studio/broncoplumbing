import type { MetadataRoute } from "next";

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
    {
      url: `${baseUrl}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
