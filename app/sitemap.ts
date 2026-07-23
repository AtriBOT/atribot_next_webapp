import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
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

  return staticPages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: page === '' ? 1 : 0.8,
  }))
}
