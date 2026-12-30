'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { motion, MotionConfig } from 'framer-motion';
import BlogCard from '@/components/blog/BlogCard';

export interface BlogListingPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  imageAlt: string;
  authorName: string;
  authorAvatar: string;
  publishedAt: string;
  readTime: number;
}

interface BlogListingProps {
  posts: BlogListingPost[];
  featured?: BlogListingPost;
  bookingUrl: string;
  location: string;
}

const CATEGORIES = [
  'All',
  'Natural Beauty',
  'Hair & Scalp',
  'Skin Care',
  'Spa & Hammam',
  'Makeup',
] as const;

type Category = (typeof CATEGORIES)[number];

function matchesCategory(post: BlogListingPost, category: Category): boolean {
  if (category === 'All') return true;

  const content = `${post.category} ${post.title} ${post.excerpt}`.toLowerCase();
  const categoryTerms: Record<Exclude<Category, 'All'>, RegExp> = {
    'Natural Beauty': /natural|beauty|self-care/,
    'Hair & Scalp': /hair|scalp|head spa/,
    'Skin Care': /skin|skincare|facial/,
    'Spa & Hammam': /spa|hammam|moroccan|bath|massage/,
    Makeup: /makeup|make-up|cosmetic/,
  };

  return categoryTerms[category].test(content);
}

export default function BlogListing({
  posts,
  featured,
  bookingUrl,
  location,
}: BlogListingProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [search, setSearch] = useState('');
  const normalizedSearch = search.trim().toLowerCase();
  const showFeatured =
    activeCategory === 'All' && normalizedSearch.length === 0 && !!featured;

  const visiblePosts = useMemo(
    () =>
      posts.filter((post) => {
        const matchesSearch =
          !normalizedSearch ||
          `${post.title} ${post.excerpt} ${post.category}`
            .toLowerCase()
            .includes(normalizedSearch);
        const isFeatured = showFeatured && post.slug === featured?.slug;

        return matchesSearch && matchesCategory(post, activeCategory) && !isFeatured;
      }),
    [activeCategory, featured?.slug, normalizedSearch, posts, showFeatured]
  );

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_8%_14%,rgba(255,255,255,0.82),transparent_30%),radial-gradient(circle_at_92%_40%,rgba(200,29,119,0.1),transparent_32%)] px-4 pb-20 pt-7 sm:px-6 sm:pt-10 lg:px-8">
        <Image
          src="/images/leaf-up.png"
          alt=""
          aria-hidden="true"
          width={192}
          height={192}
          className="pointer-events-none absolute -left-14 top-64 -z-10 hidden w-40 opacity-15 sm:block lg:w-52"
        />
        <Image
          src="/images/leaf-down.png"
          alt=""
          aria-hidden="true"
          width={176}
          height={176}
          className="pointer-events-none absolute -right-12 top-[44rem] -z-10 hidden w-40 opacity-15 sm:block lg:w-48"
        />

        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-9">
            <ol className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-[#C81D77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#C81D77]/60">
                /
              </li>
              <li aria-current="page" className="text-neutral-800">
                Beauty Journal
              </li>
            </ol>
          </nav>

          <header className="mb-9 flex max-w-4xl items-stretch gap-4 sm:mb-11 sm:gap-6">
            <span
              aria-hidden="true"
              className="w-1 shrink-0 rounded-full bg-[#C81D77]"
            />
            <div>
              <p className="mb-2 font-logo-sub text-[10px] font-bold uppercase tracking-[0.24em] text-[#C81D77] sm:text-xs">
                The TRENZA journal
              </p>
              <h1 className="text-4xl font-normal uppercase leading-tight tracking-wide text-neutral-900 sm:text-5xl lg:text-6xl">
                Beauty <span className="text-[#C81D77]">Journal</span>
              </h1>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-neutral-600 sm:text-base sm:leading-8">
                Expert hair care, Korean head spa insights, Moroccan bath
                rituals, and skincare tips from Abu Dhabi.
              </p>
            </div>
          </header>

          <section aria-label="Filter journal articles" className="mb-9 space-y-4">
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;

                return (
                  <motion.button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    whileTap={{ scale: 0.96 }}
                    className={`relative shrink-0 overflow-hidden rounded-full border px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors sm:px-5 sm:text-xs ${
                      isActive
                        ? 'border-[#C81D77] text-white'
                        : 'border-[#C81D77]/15 bg-white/70 text-neutral-600 backdrop-blur-md hover:border-[#C81D77]/40 hover:text-[#C81D77]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="blogCategoryPill"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full bg-[#C81D77]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </motion.button>
                );
              })}
            </div>

            <label className="relative block max-w-xl">
              <span className="sr-only">Search articles</span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-2xl border border-[#C81D77]/15 bg-white/75 py-3 pl-11 pr-4 text-sm text-neutral-800 shadow-sm backdrop-blur-md outline-none transition placeholder:text-neutral-400 focus:border-[#C81D77]/50 focus:ring-2 focus:ring-[#C81D77]/10"
              />
            </label>
          </section>

          {showFeatured && featured && (
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="mb-12 grid grid-cols-1 overflow-hidden rounded-3xl border border-[#C81D77]/15 bg-white pink-shadow backdrop-blur-xl lg:grid-cols-12"
            >
              <div className="group relative aspect-[16/10] overflow-hidden bg-[#F7DCE2] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
                <div className="absolute inset-2 overflow-hidden rounded-2xl">
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="absolute left-5 top-5 rounded-full bg-[#C81D77] px-4 py-2 font-logo-sub text-[10px] font-bold uppercase tracking-[0.18em] text-white shadow-md sm:left-7 sm:top-7">
                  Featured guide
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 md:p-8 lg:col-span-5 lg:p-9">
                <div>
                  <div className="mb-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#C81D77]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#C81D77]">
                      {featured.category}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-neutral-500">
                      {featured.readTime} min read
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold uppercase leading-tight text-neutral-900 sm:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 line-clamp-4 text-sm leading-7 text-neutral-600">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="mt-7">
                  <div className="mb-6 flex items-center gap-3">
                    <AuthorAvatar
                      name={featured.authorName}
                      image={featured.authorAvatar}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold uppercase tracking-[0.12em] text-neutral-800">
                        {featured.authorName}
                      </p>
                      <p className="mt-1 text-xs text-neutral-500">
                        {featured.publishedAt}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C81D77] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#a81764] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77] sm:text-xs"
                  >
                    Read article
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          )}

          <section aria-label="Journal articles">
            <div className="mb-6 flex items-end justify-between gap-4 border-b border-[#C81D77]/15 pb-4">
              <div>
                <p className="mb-1 font-logo-sub text-[10px] font-bold uppercase tracking-[0.22em] text-[#C81D77]">
                  {activeCategory === 'All' ? 'Explore our stories' : activeCategory}
                </p>
                <h2 className="text-2xl font-normal uppercase text-neutral-900 sm:text-3xl">
                  {normalizedSearch || activeCategory !== 'All'
                    ? 'Matching articles'
                    : 'Latest articles'}
                </h2>
              </div>
              <p className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-500 sm:text-xs">
                {visiblePosts.length} {visiblePosts.length === 1 ? 'story' : 'stories'}
              </p>
            </div>

            {visiblePosts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visiblePosts.map((post, index) => (
                  <BlogCard
                    key={post.slug}
                    title={post.title}
                    excerpt={post.excerpt}
                    image={post.image}
                    imageAlt={post.imageAlt}
                    authorName={post.authorName}
                    authorAvatar={post.authorAvatar}
                    category={post.category}
                    href={`/blog/${post.slug}`}
                    publishedAt={post.publishedAt}
                    readTime={post.readTime}
                    storytelling
                    storyIndex={index}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-[#C81D77]/15 bg-white/75 px-6 py-12 text-center shadow-sm backdrop-blur-md">
                <p className="text-2xl text-neutral-900">
                  No stories found just yet.
                </p>
                <p className="mt-2 text-sm leading-6 text-neutral-600">
                  Try another category or search term to find a beauty story.
                </p>
              </div>
            )}
          </section>

          <aside className="mt-12 flex flex-col gap-5 rounded-3xl border border-[#C81D77]/15 bg-[#F8E7EF]/85 p-6 shadow-md backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-xl font-normal text-neutral-900 sm:text-2xl">
                Book your transformation in Abu Dhabi
              </p>
              <p className="mt-2 text-sm leading-6 text-neutral-600">
                {location}
              </p>
            </div>
            <Link
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[#C81D77] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#a81764] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77] sm:self-auto sm:text-xs"
            >
              Book on WhatsApp · +971 56 601 9488
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </main>
    </MotionConfig>
  );
}

function AuthorAvatar({ name, image }: { name: string; image: string }) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('');

  return (
    <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#C81D77]/20 bg-[#C81D77]/10 text-xs font-bold uppercase text-[#C81D77]">
      {image ? (
        <Image
          src={image}
          alt=""
          fill
          sizes="44px"
          className="object-cover object-top"
        />
      ) : (
        initials
      )}
    </span>
  );
}
