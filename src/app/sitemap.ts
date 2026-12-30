import type { MetadataRoute } from 'next';
import { getAllBlogs } from '@/data/blogs';

// Replace this placeholder with the production domain or set NEXT_PUBLIC_SITE_URL.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ['/', '/about-us', '/services', '/contact', '/blog'];

  return [
    ...staticPaths.map((path) => ({
      url: new URL(path, SITE_URL).toString(),
    })),
    ...getAllBlogs().map((post) => ({
      url: new URL(`/blog/${post.slug}`, SITE_URL).toString(),
      lastModified: new Date(post.publishedAt),
    })),
  ];
}
