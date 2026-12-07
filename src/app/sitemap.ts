import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { shelterProjects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");

  const projectRoutes: MetadataRoute.Sitemap = shelterProjects.map(
    (project) => ({
      url: `${baseUrl}/rooms/${project.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
