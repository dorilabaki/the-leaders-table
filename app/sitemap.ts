import { MetadataRoute } from 'next';
import { getPublishedArticles, getPublishedGuides, glossaryTerms, siteConfig } from '@/lib/content';

// Built from the content on every deploy, so new articles are always listed.
// Every URL ends with a slash to match next.config trailingSlash: true.
const url = (path: string) => `${siteConfig.url}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getPublishedArticles();
  const guides = getPublishedGuides();
  const latest = articles.map((a) => a.publishedAt).sort().pop();
  const latestDate = latest ? new Date(latest) : undefined;

  const staticPages: MetadataRoute.Sitemap = [
    { url: url('/'), lastModified: latestDate, changeFrequency: 'weekly', priority: 1 },
    { url: url('/resources/'), lastModified: latestDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: url('/guides/'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/glossary/'), changeFrequency: 'monthly', priority: 0.6 },
    { url: url('/playbook/'), changeFrequency: 'monthly', priority: 0.6 },
    { url: url('/about/'), changeFrequency: 'yearly', priority: 0.6 },
    { url: url('/editorial-policy/'), changeFrequency: 'yearly', priority: 0.5 },
    { url: url('/faq/'), changeFrequency: 'yearly', priority: 0.5 },
    { url: url('/contact/'), changeFrequency: 'yearly', priority: 0.4 },
  ];

  return [
    ...staticPages,
    ...articles.map((a) => ({
      url: url(`/resources/${a.slug}/`),
      lastModified: new Date((a as { updatedAt?: string }).updatedAt ?? a.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...guides.map((g) => ({
      url: url(`/guides/${g.slug}/`),
      lastModified: new Date(g.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...glossaryTerms.map((t) => ({
      url: url(`/glossary/${t.term}/`),
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    })),
  ];
}
