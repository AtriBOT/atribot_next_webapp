import { MetadataRoute } from 'next'
import { db } from '@/db'
import { components, tutorials, projects, simulations, kitsTable, categories } from '@/db/schema'
import { eq, desc } from 'drizzle-orm'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://atribot.in'
  
  // Static public pages
  const staticPages = [
    '',
    '/about-us',
    '/contact-us',
    '/courses',
    '/projects',
    '/simulations',
    '/tutorials',
    '/store',
    '/faq',
    '/privacy-policy',
    '/terms-conditions',
    '/cookie-policy',
    '/disclaimer',
    '/missing-parts-policy',
    '/refund-policy',
    '/safety-policy',
    '/shipping-policy',
    '/warranty-policy',
  ]

  // Fetch all published dynamic content
  const [
    publishedComponents,
    publishedTutorials,
    publishedProjects,
    publishedSimulations,
    allKits,
  ] = await Promise.all([
    // Published Components
    db
      .select({
        component: components,
        category: categories,
      })
      .from(components)
      .leftJoin(categories, eq(components.categoryId, categories.id))
      .where(eq(components.published, true))
      .orderBy(desc(components.createdAt)),
    // Published Tutorials
    db
      .select({
        tutorial: tutorials,
        category: categories,
      })
      .from(tutorials)
      .leftJoin(categories, eq(tutorials.categoryId, categories.id))
      .where(eq(tutorials.published, true))
      .orderBy(desc(tutorials.createdAt)),
    // Published Projects
    db
      .select({
        project: projects,
        category: categories,
      })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .where(eq(projects.published, true))
      .orderBy(desc(projects.createdAt)),
    // Published Simulations
    db
      .select({
        simulation: simulations,
        category: categories,
      })
      .from(simulations)
      .leftJoin(categories, eq(simulations.categoryId, categories.id))
      .where(eq(simulations.published, true))
      .orderBy(desc(simulations.createdAt)),
    // All Kits (store items)
    db.select().from(kitsTable).orderBy(kitsTable.order),
  ])

  const sitemapEntries: MetadataRoute.Sitemap = [
    // Static pages
    ...staticPages.map((page) => ({
      url: `${baseUrl}${page}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: page === '' ? 1 : 0.8,
    })),
    // Components
    ...publishedComponents.map(({ component, category }) => ({
      url: `${baseUrl}/components/${category?.slug || 'general'}/${component.slug}`,
      lastModified: component.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    // Tutorials
    ...publishedTutorials.map(({ tutorial, category }) => ({
      url: `${baseUrl}/tutorials/${category?.slug || 'general'}/${tutorial.slug}`,
      lastModified: tutorial.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    // Projects
    ...publishedProjects.map(({ project, category }) => ({
      url: `${baseUrl}/projects/${category?.slug || 'general'}/${project.slug}`,
      lastModified: project.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    // Simulations
    ...publishedSimulations.map(({ simulation, category }) => ({
      url: `${baseUrl}/simulations/${category?.slug || 'general'}/${simulation.slug}`,
      lastModified: simulation.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    // Store Kits
    ...allKits.map((kit) => ({
      url: `${baseUrl}/store/${kit.slug}`,
      lastModified: kit.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ]

  return sitemapEntries
}
