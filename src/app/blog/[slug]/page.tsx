import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogDetailsReader from '@/components/blog/BlogDetailsReader';
import { getAllBlogs, getBlogBySlug, getBlogWordCount } from '@/data/blogs';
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

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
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
      authorName: relatedPost.authorName,
      authorAvatar: relatedPost.authorAvatar,
      publishedAt: new Intl.DateTimeFormat('en', {
        dateStyle: 'medium',
        timeZone: 'UTC',
      }).format(new Date(relatedPost.publishedAt)),
      readTime: Math.ceil(getBlogWordCount(relatedPost) / 200),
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
