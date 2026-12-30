import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/cart", "/order"] }],
    sitemap: "https://www.mittalcarcare.com/sitemap.xml",
    host: "https://www.mittalcarcare.com",
  };
}
