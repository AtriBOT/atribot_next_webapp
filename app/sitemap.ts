import { MetadataRoute } from 'next'
import { db } from '@/db'
import { simulations, categories } from '@/db/schema'
import { eq, desc } from 'drizzle-orm'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://atribot.in'

  // Static public pages (simulations-only surface)
  const staticPages = [
    '',
    '/simulations',
    '/search',
    '/about-us',
    '/contact-us',
    '/faq',
    '/privacy-policy',
    '/terms-conditions',
    '/cookie-policy',
    '/disclaimer',
    '/safety-policy',
  ]

  // Published simulations
  const publishedSimulations = await db
    .select({
      simulation: simulations,
      category: categories,
    })
    .from(simulations)
    .leftJoin(categories, eq(simulations.categoryId, categories.id))
    .where(eq(simulations.published, true))
    .orderBy(desc(simulations.createdAt))

  const sitemapEntries: MetadataRoute.Sitemap = [
    // Static pages
    ...staticPages.map((page) => ({
      url: `${baseUrl}${page}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: page === '' ? 1 : page === '/simulations' ? 0.9 : 0.7,
    })),
    // Simulations
    ...publishedSimulations.map(({ simulation, category }) => ({
      url: `${baseUrl}/simulations/${category?.slug || 'uncategorized'}/${simulation.slug}`,
      lastModified: simulation.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ]

  return sitemapEntries
}
