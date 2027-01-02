import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import BlogDetailsReader from '@/components/blog/BlogDetailsReader';
import { getAllBlogs, getBlogBySlug, getBlogReadTime } from '@/data/blogs';
import { getWhatsAppBookingUrl } from '@/data/salonData';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com';

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllBlogs().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post || !post.published) {
    notFound();
  }

  return {
    title: `${post.title} | TRENZA Beauty Center Abu Dhabi`,
    description: post.excerpt,
    alternates: {
      canonical: new URL(`/blog/${post.slug}`, SITE_URL).toString(),
    },
    openGraph: {
      title: `${post.title} | TRENZA Beauty Center Abu Dhabi`,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      images: [
        {
          url: new URL(post.image, SITE_URL).toString(),
          alt: post.imageAlt,
        },
      ],
    },
  };
}

function BlogArticleFallback() {
  return (
    <main className="mx-auto min-h-[60vh] max-w-5xl px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-3xl animate-pulse space-y-6">
        <div className="h-4 w-32 rounded bg-neutral-200" />
        <div className="h-10 w-full rounded bg-neutral-200" />
        <div className="h-10 w-3/4 rounded bg-neutral-200" />
        <div className="h-5 w-48 rounded bg-neutral-200" />
        <div className="aspect-video rounded-2xl bg-neutral-200" />
      </div>
    </main>
  );
}

async function BlogArticleContent({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post || !post.published) {
    notFound();
  }

  const relatedPosts = getAllBlogs()
    .filter((relatedPost) => relatedPost.slug !== post.slug)
    .slice(0, 3)
    .map((relatedPost) => ({
      slug: relatedPost.slug,
      title: relatedPost.title,
      excerpt: relatedPost.excerpt,
      category: relatedPost.category,
      image: relatedPost.image,
      imageAlt: relatedPost.imageAlt,
      publishedAt: relatedPost.publishedAt,
      readTime: getBlogReadTime(relatedPost),
    }));

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    image: new URL(post.image, SITE_URL).toString(),
    author: {
      '@type': 'Person',
      name: post.authorName,
    },
    datePublished: post.publishedAt,
    publisher: {
      '@type': 'Organization',
      name: 'Trenza Beauty Center Salon and Henna Lounge, Abu Dhabi',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <BlogDetailsReader
        key={post.slug}
        post={post}
        relatedPosts={relatedPosts}
        bookingUrl={getWhatsAppBookingUrl()}
      />
    </>
  );
}

export default function BlogArticlePage({ params }: BlogArticlePageProps) {
  return (
    <Suspense fallback={<BlogArticleFallback />}>
      <BlogArticleContent params={params} />
    </Suspense>
  );
}
