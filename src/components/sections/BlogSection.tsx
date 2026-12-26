'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { BLOG_POSTS } from '@/data/salonData';

function MobileStackedBlogCard({
  post,
  index,
  count,
  scrollYProgress,
}: {
  post: (typeof BLOG_POSTS)[number];
  index: number;
  count: number;
  scrollYProgress: MotionValue<number>;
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
      <article className="flex flex-col overflow-hidden rounded-3xl border border-[#C81D77]/15 bg-[#FCE7F0] p-3 shadow-md">
        <div className="aspect-16/10 w-full overflow-hidden rounded-2xl bg-light-color">
          <img
            src={post.image}
            alt={post.imageAlt}
            className="h-full w-full rounded-2xl object-cover object-center"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-3">
          <div>
            <h3 className="mb-2.5 text-base font-extrabold uppercase tracking-wide text-neutral-800">
              {post.title}
            </h3>
            <p className="mb-5 text-sm leading-relaxed text-neutral-600">
              {post.excerpt}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-pink-color/40 bg-white">
                <img
                  src={post.authorAvatar}
                  alt={post.authorName}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <span className="truncate text-xs font-bold uppercase tracking-wider text-neutral-700">
                {post.authorName}
              </span>
            </div>

            <a
              href={post.href}
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#C81D77] px-5 py-2.5 text-xs font-bold tracking-wider text-white transition-colors hover:bg-dark-pink-hover"
            >
              READ MORE
            </a>
          </div>
        </div>
      </article>
    </motion.div>
  );
}

export default function BlogsSection() {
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
          {BLOG_POSTS.map((post, index) => (
            <MobileStackedBlogCard
              key={post.id}
              post={post}
              index={index}
              count={BLOG_POSTS.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>

        {/* Desktop: 3-column blog grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 sm:gap-7">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="group rounded-xl border border-pink-color/30 pink-shadow overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Top Blog Image */}
              <div className="aspect-16/10 w-full overflow-hidden bg-light-color">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold tracking-wide text-neutral-800 uppercase mb-2.5">
                    {post.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                {/* Bottom Row: Author Avatar + Name + READ MORE Button */}
                <div className="flex items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-14 h-14 shrink-0 overflow-hidden rounded-tl-xl rounded-br-xl rounded-tr-[3px] rounded-bl-[3px] bg-light-color border border-pink-color/40">
                      <img
                        src={post.authorAvatar}
                        alt={post.authorName}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <span className="text-xs font-bold tracking-wider text-neutral-700 uppercase truncate">
                      {post.authorName}
                    </span>
                  </div>

                  <a
                    href={post.href}
                    className="shrink-0 inline-flex items-center justify-center bg-dark-pink hover:bg-dark-pink-hover text-white text-xs font-bold tracking-wider uppercase px-5 py-2.5 rounded-tl-[18px] rounded-br-[18px] rounded-tr-[4px] rounded-bl-[4px] transition-colors"
                  >
                    READ MORE
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}