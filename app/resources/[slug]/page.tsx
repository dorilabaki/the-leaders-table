import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPublishedArticles, getArticleBySlug, siteConfig } from '@/lib/content';
import AnimatedSection, { AnimatedDiv } from '@/components/AnimatedSection';
import SchemaOrg, { BreadcrumbSchema } from '@/components/SchemaOrg';
import { renderMarkdown } from '@/lib/render';


interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: 'Article Not Found' };
  }

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/resources/${slug}/`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.publishedAt,
      authors: [siteConfig.name],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getPublishedArticles()
    .filter((a) => a.slug !== slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category) || b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);

  const updatedAt = (article as { updatedAt?: string }).updatedAt;
  const formatDate = (d: string) =>
    new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

  return (
    <>
      <SchemaOrg
        type="Article"
        data={{
          headline: article.title,
          description: article.excerpt,
          datePublished: article.publishedAt,
          dateModified: updatedAt ?? article.publishedAt,
          author: {
            '@type': 'Organization',
            name: `${siteConfig.name} editorial team`,
            url: `${siteConfig.url}/editorial-policy/`,
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${siteConfig.url}/resources/${slug}/`,
          },
        }}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Resources', url: '/resources/' },
          { name: article.title, url: `/resources/${slug}/` },
        ]}
      />

      {/* Article Header */}
      <section className="bg-gradient-to-br from-navy-900 to-navy-800 text-white py-16 lg:py-20">
        <div className="container-narrow">
          <AnimatedDiv>
            <Link
              href="/resources/"
              className="inline-flex items-center text-navy-300 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4 mr-2" />
              Back to Resources
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-accent-400 font-medium">{article.category}</span>
              <span className="text-navy-400">•</span>
              <span className="text-navy-300">{article.readTime}</span>
            </div>
            <h1 className="font-heading text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 text-white">
              {article.title}
            </h1>
            <p className="text-xl text-navy-200">{article.excerpt}</p>
            <p className="mt-6 text-sm text-navy-300">
              By <Link href="/editorial-policy/" className="underline underline-offset-2 hover:text-white">{siteConfig.name} editorial team</Link>
              {' · '}
              <time dateTime={article.publishedAt}>Published {formatDate(article.publishedAt)}</time>
              {updatedAt && updatedAt !== article.publishedAt && (
                <>
                  {' · '}
                  <time dateTime={updatedAt}>Updated {formatDate(updatedAt)}</time>
                </>
              )}
            </p>
          </AnimatedDiv>
        </div>
      </section>

      {/* Article Content */}
      <AnimatedSection className="section-padding bg-white">
        <div className="container-narrow">
          <article className="article-content">
            <div dangerouslySetInnerHTML={{ __html: renderMarkdown(article.content) }} />
          </article>
        </div>
      </AnimatedSection>

      {/* Free playbook CTA */}
      <section className="py-10 bg-white">
        <div className="container-narrow">
          <div className="rounded-2xl bg-navy-900 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent-500 mb-1">Free playbook</p>
              <h2 className="font-heading text-xl font-bold text-white mb-1">The Leadership Playbook</h2>
              <p className="text-navy-200 text-sm">
                10 frameworks for new and mid-level leaders, including Situational Leadership, the RACI matrix and OKRs.
              </p>
            </div>
            <Link
              href="/playbook/"
              className="inline-flex items-center justify-center flex-shrink-0 whitespace-nowrap px-6 py-3 bg-accent-500 text-white font-semibold rounded-lg hover:bg-accent-400 transition-colors"
            >
              Get the free playbook
            </Link>
          </div>
        </div>
      </section>

      {/* Share & Follow */}
      <AnimatedSection className="py-12 bg-navy-50 border-y border-navy-200">
        <div className="container-narrow">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-heading font-bold text-navy-900 mb-1">Enjoyed this article?</p>
              <p className="text-navy-600">Follow us for more leadership insights.</p>
            </div>
            <a
              href={siteConfig.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-navy-900 text-white font-semibold rounded-lg hover:bg-navy-800 transition-colors"
            >
              Follow on LinkedIn
            </a>
          </div>
        </div>
      </AnimatedSection>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <AnimatedSection className="section-padding bg-white">
          <div className="container-wide">
            <h2 className="font-heading text-2xl font-bold text-navy-900 mb-8">
              Related Articles
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedArticles.map((related) => (
                <Link
                  key={related.slug}
                  href={`/resources/${related.slug}/`}
                  className="group block bg-navy-50 rounded-xl p-6 hover:bg-navy-100 transition-colors border border-navy-100"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-accent-500 text-sm font-medium">{related.category}</span>
                    <span className="text-navy-400 text-sm">{related.readTime}</span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-navy-900 group-hover:text-accent-600 transition-colors">
                    {related.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </AnimatedSection>
      )}
    </>
  );
}

function ArrowLeftIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
    </svg>
  );
}
