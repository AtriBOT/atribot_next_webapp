import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/dashboard', '/student'],
      },
    ],
    sitemap: 'https://atribot.in/sitemap.xml',
    host: 'https://atribot.in',
  }
}
