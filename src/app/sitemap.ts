import type { MetadataRoute } from "next"
import { site } from "@/config/site"
import { listArticles, listProjects } from "@/lib/api"

export const dynamic = "force-dynamic"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles] = await Promise.all([
    listProjects({ revalidate: 3600 }),
    listArticles({ revalidate: 3600 }),
  ])

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/articles`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${site.url}/cv`, changeFrequency: "monthly", priority: 0.5 },
  ]

  const projectRoutes: MetadataRoute.Sitemap = projects.ok
    ? projects.data.map((project) => ({
        url: `${site.url}/projects/${project.id}`,
        changeFrequency: "monthly",
        priority: 0.6,
      }))
    : []

  const articleRoutes: MetadataRoute.Sitemap = articles.ok
    ? articles.data.map((article) => ({
        url: `${site.url}/articles/${article.slug}`,
        changeFrequency: "monthly",
        priority: 0.6,
      }))
    : []

  return [...staticRoutes, ...projectRoutes, ...articleRoutes]
}
