'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { useRef } from 'react';
import BlogCard from '@/components/blog/BlogCard';

export interface BlogSectionPost {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  publishedAt: string;
  readTime: number;
}

function MobileStackedBlogCard({
  post,
  index,
  count,
  scrollYProgress,
  href,
}: {
  post: BlogSectionPost;
  index: number;
  count: number;
  scrollYProgress: MotionValue<number>;
  href: string;
}) {
  const targetScale = 1 - (count - index) * 0.04;
  const scale = useTransform(
    scrollYProgress,
    [index * 0.25, 1],
    [1, targetScale]
  );

  return (
    <motion.div
      style={{
        top: `calc(96px + ${index * 16}px)`,
        scale,
        zIndex: index + 1,
        transformOrigin: 'top center',
      }}
      className="sticky"
    >
      <BlogCard
        title={post.title}
        excerpt={post.excerpt}
        image={post.image}
        imageAlt={post.imageAlt}
        href={href}
        publishedAt={post.publishedAt}
        readTime={post.readTime}
        compact
      />
    </motion.div>
  );
}

export default function BlogsSection({ posts }: { posts: BlogSectionPost[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="blogs"
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      {/* Decorative Leaf Accent from public/images */}
      <img
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute top-14 -left-6 w-28 md:w-36 lg:w-74 h-auto opacity-85 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Row: Vertical Rule + Title + Two-line Copy */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-10 sm:mb-12">
          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            <span
              aria-hidden="true"
              className="h-11 sm:h-30 w-0.5 bg-dark-pink shrink-0"
            />
            <div className="flex flex-col gap-4">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-neutral-800 uppercase">
                <span className="text-dark-pink block mt-1">Blogs</span>
              </h2>
              <p className="text-sm sm:text-base ml-5 text-neutral-600 leading-relaxed max-w-xl">
                Read latest articles &amp; news about the beauty industry,
                skincare tips, hair routines, and seasonal salon trends.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile: Scroll-driven sticky blog card stack */}
        <div
          ref={containerRef}
          className="block space-y-8 pb-24 md:hidden"
        >
          {posts.map((post, index) => (
            <MobileStackedBlogCard
              key={post.slug}
              post={post}
              index={index}
              count={posts.length}
              scrollYProgress={scrollYProgress}
              href={`/blog/${post.slug}`}
            />
          ))}
        </div>

        {/* Desktop: 3-column blog grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 sm:gap-7">
          {posts.map((post) => (
            <BlogCard
              key={post.slug}
              title={post.title}
              excerpt={post.excerpt}
              image={post.image}
              imageAlt={post.imageAlt}
              href={`/blog/${post.slug}`}
              publishedAt={post.publishedAt}
              readTime={post.readTime}
            />
          ))}
        </div>
      </div>
    </section>
  );
}