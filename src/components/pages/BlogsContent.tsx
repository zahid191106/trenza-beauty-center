'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { BLOG_POSTS, getWhatsAppBookingUrl, SALON_INFO } from '@/data/salonData';

const featuredPost = BLOG_POSTS[0];
const journalPosts = BLOG_POSTS.slice(1);

export default function BlogsContent() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="relative isolate overflow-hidden px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_12%_8%,rgba(255,255,255,0.9),transparent_28%),radial-gradient(circle_at_92%_35%,rgba(201,65,140,0.12),transparent_30%)]"
        />
        <Image
          src="/images/leaf-down.png"
          alt=""
          aria-hidden="true"
          width={176}
          height={176}
          className="pointer-events-none absolute -left-10 top-24 -z-10 hidden w-36 opacity-60 sm:block lg:w-48"
        />
        <Image
          src="/images/leaf-up.png"
          alt=""
          aria-hidden="true"
          width={192}
          height={192}
          className="pointer-events-none absolute -right-10 top-[42rem] -z-10 hidden w-40 opacity-60 sm:block lg:w-52"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <motion.header
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
          >
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-dark-pink/15 bg-white/65 px-4 py-2 font-logo-sub text-[10px] font-bold uppercase tracking-[0.24em] text-dark-pink shadow-sm sm:text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              The TRENZA journal
            </span>
            <h1 className="font-logo text-4xl font-normal leading-tight tracking-wide text-neutral-900 sm:text-5xl lg:text-6xl">
              Beauty, beyond
              <span className="block text-dark-pink">the mirror.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-neutral-600 sm:text-base">
              A little inspiration for your next chapter: thoughtful beauty
              tips, feel-good rituals, and stories from our team in Abu Dhabi.
            </p>
            <Link
              href="#journal"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-dark-pink/20 bg-white/55 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-dark-pink transition-colors hover:border-dark-pink/50 hover:bg-white"
            >
              Explore the journal
              <ArrowDown className="h-4 w-4" />
            </Link>
          </motion.header>

          <section aria-labelledby="featured-heading" className="mb-16 sm:mb-20">
            <div className="mb-5 flex items-center gap-3">
              <span aria-hidden="true" className="h-8 w-0.5 rounded-full bg-dark-pink" />
              <p className="font-logo-sub text-[10px] font-bold uppercase tracking-[0.24em] text-dark-pink sm:text-xs">
                A note from our team
              </p>
            </div>

            <motion.article
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="group grid overflow-hidden rounded-[28px] border border-pink-color/35 bg-white/75 shadow-[0_24px_70px_rgba(190,64,142,0.12)] backdrop-blur-sm md:grid-cols-2 md:rounded-[36px]"
            >
              <div className="relative min-h-64 overflow-hidden bg-light-color sm:min-h-80 md:min-h-[420px]">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/50 bg-white/85 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-dark-pink shadow-sm backdrop-blur-sm sm:left-6 sm:top-6">
                  Featured story
                </span>
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-14">
                <p className="font-logo-sub text-[10px] font-bold uppercase tracking-[0.24em] text-dark-pink sm:text-xs">
                  Beauty notes · {SALON_INFO.name}
                </p>
                <h2
                  id="featured-heading"
                  className="mt-4 font-logo text-3xl font-normal leading-tight text-neutral-900 sm:text-4xl lg:text-[42px]"
                >
                  {featuredPost.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-neutral-600 sm:text-base sm:leading-8">
                  {featuredPost.excerpt}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-pink-color/25 pt-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-pink-color/40 bg-light-color">
                      <Image
                        src={featuredPost.authorAvatar}
                        alt=""
                        fill
                        sizes="44px"
                        className="object-cover object-top"
                      />
                    </div>
                    <span className="truncate text-xs font-bold uppercase tracking-[0.1em] text-neutral-700">
                      {featuredPost.authorName}
                    </span>
                  </div>
                  <Link
                    href={featuredPost.href}
                    className="inline-flex items-center gap-2 rounded-tl-[16px] rounded-br-[16px] rounded-tr-[4px] rounded-bl-[4px] bg-dark-pink px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-dark-pink-hover sm:text-xs"
                  >
                    Read the story
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.article>
          </section>

          <section id="journal" aria-labelledby="journal-heading">
            <div className="mb-7 flex flex-col gap-3 border-b border-pink-color/30 pb-5 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 font-logo-sub text-[10px] font-bold uppercase tracking-[0.24em] text-dark-pink sm:text-xs">
                  Little things, lovely living
                </p>
                <h2
                  id="journal-heading"
                  className="font-logo text-3xl font-normal tracking-wide text-neutral-900 sm:text-4xl"
                >
                  More from the journal
                </h2>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
                {String(BLOG_POSTS.length).padStart(2, '0')} stories to inspire
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
              {journalPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.12,
                    ease: 'easeOut',
                  }}
                  className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-pink-color/30 bg-white/70 shadow-[0_16px_45px_rgba(190,64,142,0.09)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(190,64,142,0.15)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-light-color">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-7">
                    <p className="font-logo-sub text-[10px] font-bold uppercase tracking-[0.2em] text-dark-pink">
                      Beauty &amp; self-care
                    </p>
                    <h3 className="mt-3 font-logo text-2xl font-normal leading-snug text-neutral-900 sm:text-[28px]">
                      {post.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-neutral-600">
                      {post.excerpt}
                    </p>
                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-pink-color/25 pt-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-pink-color/40 bg-light-color">
                          <Image
                            src={post.authorAvatar}
                            alt=""
                            fill
                            sizes="36px"
                            className="object-cover object-top"
                          />
                        </div>
                        <span className="truncate text-[10px] font-bold uppercase tracking-[0.1em] text-neutral-700 sm:text-xs">
                          {post.authorName}
                        </span>
                      </div>
                      <Link
                        href={post.href}
                        aria-label={`Read ${post.title}`}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-dark-pink/25 text-dark-pink transition-all hover:border-dark-pink hover:bg-dark-pink hover:text-white"
                      >
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="relative mt-16 overflow-hidden rounded-[28px] border border-white/60 bg-dark-pink px-6 py-9 text-center text-white shadow-[0_22px_55px_rgba(190,64,142,0.2)] sm:mt-20 sm:px-10 sm:py-12"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(255,255,255,0.2),transparent_34%),radial-gradient(circle_at_100%_100%,rgba(120,18,79,0.25),transparent_38%)]"
            />
            <div className="relative">
              <p className="font-logo-sub text-[10px] font-bold uppercase tracking-[0.24em] text-white/75 sm:text-xs">
                Your next feel-good moment
              </p>
              <h2 className="mx-auto mt-3 max-w-2xl font-logo text-2xl font-normal leading-snug sm:text-3xl">
                A little time for you goes a long way.
              </h2>
              <Link
                href={getWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-tl-[18px] rounded-br-[18px] rounded-tr-[4px] rounded-bl-[4px] bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-dark-pink transition-colors hover:bg-light-color"
              >
                Plan your visit
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.aside>
        </div>
      </main>
    </MotionConfig>
  );
}
