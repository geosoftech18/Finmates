import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

/** Always rebuild sitemap so newly published blogs appear without a full redeploy. */
export const revalidate = 3600

/** Encode each path segment so sitemap XML never contains raw `&` (invalid XML). */
function sitemapLoc(path: string): string {
  if (!path || path === '/') return `${SITE_URL}/`
  const normalized = path.startsWith('/') ? path : `/${path}`
  const encoded = normalized
    .split('/')
    .map((segment) => (segment ? encodeURIComponent(segment) : ''))
    .join('/')
  return `${SITE_URL}${encoded}`
}

type StaticRoute = {
  path: string
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
  priority: number
}

const staticRoutes: StaticRoute[] = [
  { path: '/', changeFrequency: 'daily', priority: 1 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/services', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/services/cfo-services', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/services/direct-tax', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/services/F&A-outsourcing', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/services/M&A-Advisory', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/services/SME-IPO', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/services/annual-report-preparation', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/contact-us', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/careers', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/blog', changeFrequency: 'daily', priority: 0.8 },
  { path: '/city/mumbai', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/city/indore', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/global', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/global/uae', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/global/uk', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/global/usa', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/global/canada', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/global/australia', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/global/terms', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/global/disclaimer', changeFrequency: 'yearly', priority: 0.3 },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: sitemapLoc(route.path),
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))

  let blogEntries: MetadataRoute.Sitemap = []

  try {
    const { prisma } = await import('@/lib/prisma')
    const blogs = await prisma.blog.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true, publishedAt: true },
      orderBy: [{ publishedAt: 'desc' }, { updatedAt: 'desc' }],
    })

    blogEntries = blogs
      .filter((blog) => Boolean(blog.slug?.trim()))
      .map((blog) => ({
        url: sitemapLoc(`/blog/${blog.slug.trim()}`),
        lastModified: blog.updatedAt || blog.publishedAt || now,
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      }))
  } catch (error) {
    // Keep static sitemap available even if DB is unreachable
    console.error('Sitemap blog fetch failed:', error)
    blogEntries = []
  }

  return [...staticEntries, ...blogEntries]
}
