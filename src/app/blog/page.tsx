import type { Metadata } from 'next';
import BlogListing from '@/components/blog/BlogListing';
import { getBlogWordCount, getAllBlogs } from '@/data/blogs';
import { getWhatsAppBookingUrl, SALON_INFO } from '@/data/salonData';

export const metadata: Metadata = {
  title: `Beauty Journal | ${SALON_INFO.name}`,
  description:
    'Expert hair care, Korean head spa insights, Moroccan bath rituals, and skincare tips from Abu Dhabi.',
  alternates: {
    canonical: '/blog',
  },
};

export default function BlogPage() {
  const blogs = getAllBlogs();
  const featuredPost =
    blogs.find((post) => post.slug === 'beauty-is-natural') ?? blogs[0];
  const posts = blogs.map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    image: post.image,
    imageAlt: post.imageAlt,
    authorName: post.authorName,
    authorAvatar: post.authorAvatar,
    publishedAt: new Intl.DateTimeFormat('en', {
      dateStyle: 'medium',
      timeZone: 'UTC',
    }).format(new Date(post.publishedAt)),
    readTime: Math.max(1, Math.ceil(getBlogWordCount(post) / 200)),
  }));
  const featuredListingPost = featuredPost
    ? posts.find((post) => post.slug === featuredPost.slug)
    : undefined;
  const featured = featuredListingPost
    ? {
        ...featuredListingPost,
        authorName: 'Julia Adam',
        authorAvatar: '',
        readTime: 7,
      }
    : undefined;

  return (
    <BlogListing
      posts={posts}
      featured={featured}
      bookingUrl={getWhatsAppBookingUrl()}
      location={SALON_INFO.address}
    />
  );
}
