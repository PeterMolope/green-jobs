import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXTAUTH_URL || 'https://greenjobs.co.za'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/', '/login/', '/register/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
