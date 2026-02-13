import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://pokopia.co.kr";
  return [
    { url: `${base}/`, changeFrequency: "daily", priority: 1 },
    { url: `${base}/guides`, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/board`, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/privacy`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/terms`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/disclaimer`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/ad-policy`, changeFrequency: "monthly", priority: 0.4 },
  ];
}
