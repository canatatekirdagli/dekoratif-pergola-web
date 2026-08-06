import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: SITE_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/hakkimizda`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/hizmetler`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/urunler`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/sss`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/iletisim`, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];
}
