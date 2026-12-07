import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/projects", priority: 0.8 },
    { path: "/services", priority: 0.8 },
    { path: "/contact", priority: 0.7 },
  ];

  return [
    ...pages.map((page) => ({ url: absoluteUrl(page.path), changeFrequency: "monthly" as const, priority: page.priority })),
    ...projects.map((project) => ({
      url: absoluteUrl(`/projects/${project.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
