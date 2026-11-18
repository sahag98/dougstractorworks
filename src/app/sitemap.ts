import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://dougstractorworks.com",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://dougstractorworks.com/book",
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: "https://dougstractorworks.com/gallery",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://dougstractorworks.com/about",
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ]
}
