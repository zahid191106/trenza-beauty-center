'use client';

import { BLOG_POSTS } from '@/data/salonData';

export default function BlogsSection() {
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
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-logo font-semibold tracking-tight text-neutral-800 uppercase">
                <span className="text-dark-pink block mt-1">Blogs</span>
              </h2>
              <p className="text-sm sm:text-base ml-5 text-neutral-600 leading-relaxed max-w-xl">
                Read latest articles &amp; news about the beauty industry,
                skincare tips, hair routines, and seasonal salon trends.
              </p>
            </div>
          </div>
        </div>

        {/* 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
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