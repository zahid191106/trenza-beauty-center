import BlogCard from '@/components/blog/BlogCard';
import { getBlogReadTime } from '@/data/blogs';
import type { BlogPost } from '@/data/blogs/types';

export default function RelatedPosts({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="related-posts-heading" className="mx-auto mt-14 max-w-7xl sm:mt-20">
      <div className="mb-6 border-b border-pink-color/30 pb-4">
        <p className="font-logo-sub text-[10px] font-bold uppercase tracking-[0.22em] text-dark-pink">
          Keep exploring
        </p>
        <h2
          id="related-posts-heading"
          className="mt-2 text-2xl font-normal text-neutral-900 sm:text-3xl"
        >
          Related stories
        </h2>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard
            key={post.slug}
            title={post.title}
            excerpt={post.excerpt}
            image={post.image}
            imageAlt={post.imageAlt}
            category={post.category}
            href={`/blog/${post.slug}`}
            publishedAt={post.publishedAt}
            readTime={getBlogReadTime(post)}
          />
        ))}
      </div>
    </section>
  );
}
