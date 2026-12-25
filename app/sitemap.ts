import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";

const base = "https://asadsinc.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/about", "/studio", "/connect"].map((path) => ({
    url: `${base}${path || "/"}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const work = projects.map((project) => ({
    url: `${base}/work/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...pages, ...work];
}
