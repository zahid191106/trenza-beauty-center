'use client';

import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  MapPin,
  Quote,
  Share2,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import BlogCard from '@/components/blog/BlogCard';
import type { BlogContentBlock, BlogPost } from '@/data/blogs';

type RelatedPost = Pick<
  BlogPost,
  | 'slug'
  | 'title'
  | 'excerpt'
  | 'category'
  | 'image'
  | 'imageAlt'
  | 'authorName'
  | 'authorAvatar'
> & {
  publishedAt: string;
  readTime: number;
};

interface BlogDetailsReaderProps {
  post: BlogPost;
  relatedPosts: RelatedPost[];
  bookingUrl: string;
}

interface TocItem {
  id: string;
  title: string;
}

export default function BlogDetailsReader({
  post,
  relatedPosts,
  bookingUrl,
}: BlogDetailsReaderProps) {
  const heroImageRef = useRef<HTMLDivElement>(null);
  const [isMobileTocOpen, setIsMobileTocOpen] = useState(false);
  const [shareFeedback, setShareFeedback] = useState('');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 32,
    restDelta: 0.001,
  });
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroImageRef,
    offset: ['start end', 'end start'],
  });
  const heroScale = useTransform(heroProgress, [0, 1], [1.06, 1]);

  const { headingIds, tocItems } = useMemo(() => {
    const seenIds = new Map<string, number>();
    const ids: string[] = [];
    const items: TocItem[] = [];

    post.content.forEach((block, index) => {
      if (block.type !== 'heading') return;

      const baseId = slugify(block.text);
      const occurrence = seenIds.get(baseId) ?? 0;
      const id = occurrence === 0 ? baseId : `${baseId}-${occurrence + 1}`;
      seenIds.set(baseId, occurrence + 1);
      ids[index] = id;

      if (block.level === 2) {
        items.push({ id, title: block.text });
      }
    });

    return { headingIds: ids, tocItems: items };
  }, [post.content]);

  const [activeHeading, setActiveHeading] = useState(tocItems[0]?.id ?? '');
  const readingTime = Math.ceil(countWords(post.content) / 200);
  const titleParts = splitTitle(post.title);
  const formattedDate = formatDate(post.publishedAt);

  useEffect(() => {
    if (tocItems.length === 0) return;

    const headingElements = tocItems
      .map(({ id }) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleHeadings = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top);

        if (visibleHeadings[0]) {
          setActiveHeading(visibleHeadings[0].target.id);
        }
      },
      {
        rootMargin: '-15% 0px -70% 0px',
        threshold: 0,
      }
    );

    headingElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [tocItems]);

  useEffect(() => {
    if (!shareFeedback) return;

    const timeoutId = window.setTimeout(() => setShareFeedback(''), 2400);
    return () => window.clearTimeout(timeoutId);
  }, [shareFeedback]);

  function jumpToHeading(id: string) {
    setActiveHeading(id);
    setIsMobileTocOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  async function shareArticle() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareFeedback('Copied!');
    } catch {
      setShareFeedback('Unable to copy the link.');
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-100 h-0.75 origin-left bg-dark-pink"
        style={{ scaleX: progress }}
      />

      <main className="relative isolate overflow-clip px-4 pb-24 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <Image
          src="/images/leaf-down.png"
          alt=""
          aria-hidden="true"
          width={192}
          height={192}
          className="pointer-events-none absolute left-0 top-10 -z-10 hidden w-40 opacity-25 sm:block lg:w-52"
        />
        <Image
          src="/images/leaf-up.png"
          alt=""
          aria-hidden="true"
          width={176}
          height={176}
          className="pointer-events-none absolute right-0 top-60 -z-10 hidden w-40 opacity-30 sm:block lg:w-48"
        />

        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-500 sm:text-xs">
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
              <li>
                <Link
                  href="/blog"
                  className="transition-colors hover:text-[#C81D77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
                >
                  Beauty Journal
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#C81D77]/60">
                /
              </li>
              <li aria-current="page" className="text-neutral-800">
                {post.category}
              </li>
            </ol>
          </nav>

          <header className="mx-auto mb-8 max-w-7xl">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#C81D77]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C81D77]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-neutral-500">
                <Clock3 aria-hidden="true" className="h-4 w-4" />
                {readingTime} min read
              </span>
            </div>

            <h1 className="text-2xl font-bold uppercase leading-tight tracking-wide text-neutral-900 sm:text-3xl lg:text-4xl">
              <span>{titleParts.primary}</span>
              {titleParts.secondary && (
                <span className="text-[#C81D77]">
                  {titleParts.separator}
                  {titleParts.secondary}
                </span>
              )}
            </h1>
            <p className="mt-5 max-w-4xl text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">
              {post.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#C81D77]/15 pt-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#C81D77]/20 bg-[#F7DCE2]">
                  <Image
                    src={post.authorAvatar}
                    alt=""
                    fill
                    sizes="44px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold uppercase tracking-[0.12em] text-neutral-800">
                    {post.authorName}
                  </p>
                  <time
                    dateTime={post.publishedAt}
                    className="mt-1 block text-xs text-neutral-500"
                  >
                    {formattedDate}
                  </time>
                </div>
              </div>
              <button
                type="button"
                onClick={shareArticle}
                className="inline-flex items-center gap-2 rounded-full border border-[#C81D77]/20 bg-white/70 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#C81D77] transition-colors hover:border-[#C81D77] hover:bg-[#C81D77] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
              >
                <Share2 aria-hidden="true" className="h-4 w-4" />
                Share
              </button>
            </div>
          </header>

          {shareFeedback && (
            <div
              role="status"
              className="fixed right-4 top-5 z-[110] rounded-full border border-[#C81D77]/15 bg-white/95 px-5 py-3 text-sm font-semibold text-neutral-800 shadow-lg backdrop-blur-md"
            >
              {shareFeedback}
            </div>
          )}

          <div
            ref={heroImageRef}
            className="relative mb-10 aspect-[16/10] overflow-hidden rounded-3xl bg-[#F7DCE2] shadow-xl sm:mb-14 lg:aspect-[16/7]"
          >
            <motion.div
              style={{ scale: heroScale }}
              className="absolute inset-0"
            >
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1280px"
                className="object-cover"
              />
            </motion.div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-neutral-950/25 via-transparent to-transparent"
            />
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-28 space-y-4">
                {tocItems.length > 0 && (
                  <nav
                    aria-label="In this guide"
                    className="max-h-[calc(100vh-12rem)] overflow-y-auto rounded-3xl border border-[#C81D77]/15 bg-white/85 p-6 pink-shadow backdrop-blur-md"
                  >
                    <p className="mb-4 text-xl font-bold uppercase text-neutral-900">
                      In This Guide
                    </p>
                    <ol className="space-y-1">
                      {tocItems.map((item) => {
                        const isActive = activeHeading === item.id;

                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              aria-current={isActive ? 'location' : undefined}
                              onClick={() => jumpToHeading(item.id)}
                              className={`relative flex w-full items-start gap-3 rounded-xl px-3 py-2.5 pl-5 text-left text-xs leading-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77] ${
                                isActive
                                  ? 'font-semibold text-[#C81D77]'
                                  : 'text-neutral-600 hover:bg-[#C81D77]/5 hover:text-[#C81D77]'
                              }`}
                            >
                              {isActive && (
                                <motion.span
                                  layoutId="activeTocDot"
                                  className="absolute left-2 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#C81D77]"
                                  transition={{
                                    type: 'spring',
                                    stiffness: 420,
                                    damping: 34,
                                  }}
                                />
                              )}
                              {item.title}
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  </nav>
                )}

                <BookingCard bookingUrl={bookingUrl} />
              </div>
            </aside>

            <div className="lg:col-span-8">
              {tocItems.length > 0 && (
                <div className="mb-5 lg:hidden">
                  <button
                    type="button"
                    aria-expanded={isMobileTocOpen}
                    aria-controls="mobile-blog-toc"
                    onClick={() => setIsMobileTocOpen((isOpen) => !isOpen)}
                    className="flex w-full items-center justify-between rounded-2xl border border-[#C81D77]/15 bg-white/85 px-5 py-4 text-left text-xs font-bold uppercase tracking-[0.13em] text-neutral-800 shadow-sm backdrop-blur-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
                  >
                    Table of Contents
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 text-[#C81D77] transition-transform ${
                        isMobileTocOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isMobileTocOpen && (
                      <motion.nav
                        id="mobile-blog-toc"
                        aria-label="In this guide"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <ol className="mt-2 space-y-1 rounded-2xl border border-[#C81D77]/15 bg-white/85 p-3 shadow-sm backdrop-blur-md">
                          {tocItems.map((item) => (
                            <li key={item.id}>
                              <button
                                type="button"
                                onClick={() => jumpToHeading(item.id)}
                                className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-xs leading-5 transition-colors ${
                                  activeHeading === item.id
                                    ? 'font-semibold text-[#C81D77]'
                                    : 'text-neutral-600 hover:bg-[#C81D77]/5 hover:text-[#C81D77]'
                                }`}
                              >
                                <ChevronRight
                                  aria-hidden="true"
                                  className="h-3.5 w-3.5 shrink-0"
                                />
                                {item.title}
                              </button>
                            </li>
                          ))}
                        </ol>
                      </motion.nav>
                    )}
                  </AnimatePresence>
                </div>
              )}

              <article className="rounded-3xl border border-[#C81D77]/15 bg-white/90 p-6 shadow-md backdrop-blur-xl md:p-10">
                <div className="space-y-7">
                  {post.content.map((block, index) => (
                    <Fragment key={`${block.type}-${index}`}>
                      <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.55, ease: 'easeOut' }}
                      >
                        {renderContentBlock(block, headingIds[index])}
                      </motion.div>

                      {index === Math.floor((post.content.length - 1) / 2) && (
                        <SalonCallout bookingUrl={bookingUrl} />
                      )}
                    </Fragment>
                  ))}
                </div>
              </article>
            </div>
          </div>

          {relatedPosts.length > 0 && (
            <section
              aria-labelledby="related-articles-heading"
              className="mt-14 sm:mt-20"
            >
              <div className="mb-7 flex flex-col gap-3 border-b border-[#C81D77]/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-2 font-logo-sub text-[10px] font-bold uppercase tracking-[0.22em] text-[#C81D77]">
                    Keep exploring
                  </p>
                  <h2
                    id="related-articles-heading"
                    className="text-2xl font-bold uppercase text-neutral-900 sm:text-3xl"
                  >
                    More from the Beauty Journal
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#C81D77] transition-colors hover:text-[#a81764]"
                >
                  All stories
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {relatedPosts.map((relatedPost, index) => (
                  <BlogCard
                    key={relatedPost.slug}
                    title={relatedPost.title}
                    excerpt={relatedPost.excerpt}
                    image={relatedPost.image}
                    imageAlt={relatedPost.imageAlt}
                    authorName={relatedPost.authorName}
                    authorAvatar={relatedPost.authorAvatar}
                    category={relatedPost.category}
                    href={`/blog/${relatedPost.slug}`}
                    publishedAt={relatedPost.publishedAt}
                    readTime={relatedPost.readTime}
                    storytelling
                    storyIndex={index}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </MotionConfig>
  );
}

function BookingCard({ bookingUrl }: { bookingUrl: string }) {
  return (
    <div className="rounded-tl-4xl rounded-br-4xl border border-[#C81D77]/15 bg-[#F8E7EF]/85 p-5 pink-shadow backdrop-blur-md">
      <p className="text-lg font-bold text-neutral-900">
        Book This Ritual in Abu Dhabi
      </p>
      <p className="mt-2 flex items-start gap-2 text-sm leading-5 text-neutral-600">
        <MapPin
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 text-[#C81D77]"
        />
        Taghreed Tower, beside Al Wahda Mall
      </p>
      <Link
        href={bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C81D77] px-4 py-3 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#a81764] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
      >
        Book on WhatsApp
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
      <p className="mt-2 text-center text-sm font-semibold text-neutral-500">
        +971 56 601 9488
      </p>
    </div>
  );
}

function SalonCallout({ bookingUrl }: { bookingUrl: string }) {
  return (
    <aside className="my-2 rounded-3xl border border-[#C81D77]/15 bg-[#F8E7EF]/85 p-6 shadow-sm backdrop-blur-md md:p-8">
      <p className="text-xl font-bold leading-snug text-neutral-900 sm:text-2xl">
        Experience Holistic Care at TRENZA
      </p>
      <p className="mt-2 text-sm leading-6 text-neutral-600">
        Taghreed Tower, beside Al Wahda Mall
        <span aria-hidden="true"> · </span>
        Tabby &amp; Tamara Available
      </p>
      <Link
        href={bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#C81D77] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#a81764] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
      >
        Chat on WhatsApp
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </aside>
  );
}

function renderContentBlock(
  block: BlogContentBlock,
  headingId?: string
): ReactNode {
  switch (block.type) {
    case 'heading':
      return block.level === 2 ? (
        <div
          id={headingId}
          className="flex scroll-mt-28 items-stretch gap-4"
        >
          <span
            aria-hidden="true"
            className="w-1 shrink-0 rounded-full bg-[#C81D77]"
          />
          <h2 className="text-xl font-bold uppercase leading-snug text-neutral-900 sm:text-2xl">
            {block.text}
          </h2>
        </div>
      ) : (
        <h3
          id={headingId}
          className="scroll-mt-28 text-lg font-bold leading-snug text-[#C81D77] sm:text-xl"
        >
          {block.text}
        </h3>
      );
    case 'paragraph':
      return (
        <p className="text-base leading-relaxed text-neutral-700 md:text-lg">
          {block.text}
        </p>
      );
    case 'quote':
      return (
        <blockquote className="relative rounded-r-2xl border-l-4 border-[#C81D77] bg-[#F8E7EF]/70 px-5 py-5 text-base italic leading-relaxed text-neutral-700 sm:px-7 sm:text-lg">
          <Quote
            aria-hidden="true"
            className="mb-2 h-5 w-5 text-[#C81D77]"
          />
          {block.text}
        </blockquote>
      );
    case 'bulletList':
      return (
        <ul className="space-y-3">
          {block.items.map((item, index) => (
            <li
              key={`${index}-${item}`}
              className="flex items-start gap-3 text-base leading-relaxed text-neutral-700 md:text-lg"
            >
              <Check
                aria-hidden="true"
                className="mt-1 h-4 w-4 shrink-0 text-[#C81D77]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'numberList':
      return (
        <ol className="space-y-3">
          {block.items.map((item, index) => (
            <li
              key={`${index}-${item}`}
              className="flex items-start gap-3 text-base leading-relaxed text-neutral-700 md:text-lg"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C81D77]/10 text-xs font-bold text-[#C81D77]">
                {index + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div className="overflow-x-auto rounded-2xl border border-[#C81D77]/15">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead className="bg-[#C81D77] text-white">
              <tr>
                {block.headers.map((header, index) => (
                  <th
                    key={`${index}-${header}`}
                    scope="col"
                    className="whitespace-nowrap px-4 py-3 font-bold"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className={
                    rowIndex % 2 === 0
                      ? 'bg-white text-neutral-700'
                      : 'bg-[#F8E7EF]/70 text-neutral-700'
                  }
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${rowIndex}-${cellIndex}`}
                      className="min-w-32 border-t border-[#C81D77]/10 px-4 py-3 align-top leading-6"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^\p{L}\p{N}]+/gu, '-')
      .replace(/^-|-$/g, '') || 'section'
  );
}

function countWords(blocks: BlogContentBlock[]): number {
  const text = blocks.flatMap((block) => {
    switch (block.type) {
      case 'heading':
      case 'paragraph':
      case 'quote':
        return [block.text];
      case 'bulletList':
      case 'numberList':
        return block.items;
      case 'table':
        return [...block.headers, ...block.rows.flat()];
    }
  });

  return text.join(' ').match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
}

function splitTitle(title: string): {
  primary: string;
  secondary: string;
  separator: string;
} {
  const colonIndex = title.indexOf(':');
  if (colonIndex > 0) {
    return {
      primary: title.slice(0, colonIndex),
      secondary: title.slice(colonIndex + 1).trim(),
      separator: ': ',
    };
  }

  const [primary, ...secondary] = title.split(/\s+/);
  return { primary, secondary: secondary.join(' '), separator: ' ' };
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(date));
}
