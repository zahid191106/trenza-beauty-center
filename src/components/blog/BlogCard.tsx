'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion, MotionConfig } from 'framer-motion';

export interface BlogCardProps {
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  authorName: string;
  authorAvatar: string;
  href: string;
  category?: string;
  compact?: boolean;
  publishedAt?: string;
  readTime?: number;
  storytelling?: boolean;
  storyIndex?: number;
}

export default function BlogCard({
  title,
  excerpt,
  image,
  imageAlt,
  authorName,
  authorAvatar,
  href,
  category = 'Beauty & self-care',
  compact = false,
  publishedAt,
  readTime,
  storytelling = false,
  storyIndex = 0,
}: BlogCardProps) {
  const initials = authorName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('');

  return (
    <MotionConfig reducedMotion="user">
      <motion.article
        initial={storytelling ? { opacity: 0, y: 16 } : false}
        whileInView={storytelling ? { opacity: 1, y: 0 } : undefined}
        exit={storytelling ? { opacity: 0, y: 8 } : undefined}
        viewport={{ once: true, amount: 0.18 }}
        transition={{
          duration: 0.55,
          delay: Math.min(storyIndex * 0.12, 0.48),
          ease: 'easeOut',
        }}
        className="group flex h-full flex-col rounded-tl-4xl rounded-br-4xl border border-[#C81D77]/15  p-4 pink-shadow backdrop-blur-md transition-shadow duration-300 hover:shadow-lg"
      >
        <Link
          href={href}
          aria-label={`Read ${title}`}
          className="flex h-full flex-col rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
        >
          <div className="relative aspect-16/10 overflow-hidden rounded-2xl">
            <motion.div
              initial={storytelling ? { scale: 1.06 } : false}
              whileInView={storytelling ? { scale: 1 } : undefined}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </motion.div>
            <span className="absolute left-3 top-3 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 font-logo-sub text-[10px] font-bold uppercase tracking-[0.13em] text-[#C81D77] shadow-sm backdrop-blur-sm">
              {category}
            </span>
          </div>

          <div className={`flex flex-1 flex-col pt-4 ${compact ? 'px-0 pb-0' : ''}`}>
            {(publishedAt || readTime) && (
              <p className="mb-2 flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.12em] text-neutral-500">
                {readTime ? <span>{readTime} min read</span> : null}
                {readTime && publishedAt ? (
                  <span aria-hidden="true" className="text-[#C81D77]/50">
                    ·
                  </span>
                ) : null}
                {publishedAt ? <time>{publishedAt}</time> : null}
              </p>
            )}
            <h2 className="text-lg font-bold uppercase leading-snug text-neutral-900 transition-colors group-hover:text-[#C81D77] sm:text-xl">
              {title}
            </h2>
            <p className="mt-2 line-clamp-3 flex-1 text-sm sm:not-even:text-base leading-6 text-neutral-600">
              {excerpt}
            </p>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#C81D77]/10 pt-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#C81D77]/20 bg-[#F7DCE2] text-[10px] font-bold uppercase text-[#C81D77]">
                  {authorAvatar ? (
                    <Image
                      src={authorAvatar}
                      alt=""
                      fill
                      sizes="36px"
                      className="object-cover object-top"
                    />
                  ) : (
                    initials
                  )}
                </span>
                <span className="truncate text-[10px] font-bold uppercase tracking-widest text-neutral-700 sm:text-xs">
                  {authorName}
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#C81D77] px-3 py-2 text-[9px] font-bold uppercase tracking-[0.12em] text-white transition-colors group-hover:bg-[#a81764] sm:px-4 sm:text-[10px]">
                Read more
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </div>
        </Link>
      </motion.article>
    </MotionConfig>
  );
}
