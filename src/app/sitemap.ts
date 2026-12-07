import { MetadataRoute } from "next";
import { selectedProjects, secondaryProjects } from "@/data/portfolio";

const BASE = "https://ishan-chinthaka.vercel.app";

// Last meaningful content update for the portfolio site (experience/projects updated)
const SITE_UPDATED = "2026-01-15";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE,                    lastModified: SITE_UPDATED },
    { url: `${BASE}/about`,         lastModified: SITE_UPDATED },
    { url: `${BASE}/projects`,      lastModified: SITE_UPDATED },
    { url: `${BASE}/experience`,    lastModified: SITE_UPDATED },
    { url: `${BASE}/skills`,        lastModified: SITE_UPDATED },
    { url: `${BASE}/contact`,       lastModified: SITE_UPDATED },
  ];

  const allProjects = [...selectedProjects, ...secondaryProjects];

  const projectPages: MetadataRoute.Sitemap = allProjects.map((p) => ({
    url: `${BASE}/projects/${p.slug}`,
    // Use end-of-year date based on the project's stated completion year
    lastModified: `${p.year}-12-31`,
  }));

  return [...staticPages, ...projectPages];
}
