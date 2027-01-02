import type { MetadataRoute } from "next";
import { AREAS_DATA } from "@/lib/areas";
import { POSTS } from "@/lib/blog";

const SITE_URL = "https://www.mittalcarcare.com";

const services = [
  "car-services",
  "denting-painting",
  "insurance-claims",
  "car-detailing",
  "ac-service-repair",
  "car-inspections",
  "car-spa-cleaning",
  "batteries",
  "tyres-wheel-care",
  "clutch-body-parts",
  "suspension-fitments",
  "engine-work-turbo",
  "windshields-lights",
  "body-type-conversion",
  "sos-service",
  "car-accessories",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...services.map((s) => ({
      url: `${SITE_URL}/services/${s}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/gallery`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    ...AREAS_DATA.map((a) => ({ url: `${SITE_URL}/car-service-${a.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
