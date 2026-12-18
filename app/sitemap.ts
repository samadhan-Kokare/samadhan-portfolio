import { projects } from "@/data/projects";
import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl.href },
    ...projects.map((p) => ({
      url: new URL("/projects/" + p.slug, siteUrl).href,
    })),
  ];
}
