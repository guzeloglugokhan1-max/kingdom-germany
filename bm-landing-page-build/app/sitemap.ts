import type { MetadataRoute } from 'next'
import { SEO_ARTICLES, SITE_CONFIG } from '@/lib/site-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const blogUrls: MetadataRoute.Sitemap = SEO_ARTICLES.map((article) => ({
    url: `${SITE_CONFIG.domain}/blog/${article.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [
    {
      url: SITE_CONFIG.domain,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...blogUrls,
  ]
}
