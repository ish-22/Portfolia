import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        disallow: "/api/"
      }
    ],
    sitemap: "https://ishan-chinthaka.vercel.app/sitemap.xml"
  };
}
