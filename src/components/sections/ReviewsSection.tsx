'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HAPPY_CLIENTS, type ClientReview } from '@/data/salonData';

function ReviewCard({ review }: { review: ClientReview }) {
  return (
    <article className="w-[86vw] sm:w-90 md:w-95 shrink-0  rounded-tl-3xl rounded-br-3xl rounded-tr-sm rounded-bl-xs  shadow-[inset_0_0_24px_rgba(221,153,190,0.28),inset_0_0_10px_rgba(247,220,226,0.55),0_2px_10px_rgba(190,64,142,0.14)] overflow-hidden flex flex-col">
      {/* Top Row: Leaf Portrait + Name & Stylist */}
      <div className="flex items-center gap-4 px-4 pt-4 pb-3.5">
        <div className="w-19 h-19 shrink-0 rounded-tl-[20px] rounded-br-xl rounded-tr-sm rounded-bl-sm overflow-hidden bg-light-color border border-dark-pink">
          <img
            src={review.avatar}
            alt={review.clientName}
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="min-w-0">
          <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-neutral-800 uppercase truncate">
            {review.clientName}
          </h3>
          <p className="text-xs font-semibold tracking-[0.08em] text-neutral-500 uppercase mt-0.5 truncate">
            {review.styledBy}
          </p>
        </div>
      </div>

      {/* Bottom Quote Area */}
      <div className="px-5 pb-5 pt-3 border-t border-dark-pink flex-1">
        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
          {review.quote}
        </p>
      </div>
    </article>
  );
}

export default function HappyClientsSection() {
  const [isPaused, setIsPaused] = useState(false);
  const [activeOffset, setActiveOffset] = useState(0);

  // Duplicate list once for seamless continuous horizontal motion
  const loopedReviews = [...HAPPY_CLIENTS, ...HAPPY_CLIENTS];

  const handleStep = (direction: -1 | 1) => {
    setIsPaused(true);
    setActiveOffset((prev) => (prev + direction + HAPPY_CLIENTS.length) % HAPPY_CLIENTS.length);
  };

  return (
    <section
      id="testimonials"
      className="relative py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >

      {/* Decorative Leaf Accents from public/images */}
      <img
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute top-16 -left-6 w-28 md:w-36 lg:w-84 h-auto opacity-85 z-0"
      />
      <img
        src="/images/leaf-up.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute bottom-6 -right-6 w-28 md:w-36 lg:w-84 h-auto opacity-85 z-0"
      />

      <div className="max-w-7xl mx-auto ">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-12 sm:mb-14">
              <div className="flex items-center gap-4 sm:gap-5 shrink-0">
                <span
                  aria-hidden="true"
                  className="h-14 sm:h-30 w-0.5 bg-dark-pink/80 shrink-0"
                />
                <div className="flex flex-col gap-4">
                  <h2 className="font-logo font-semibold text-3xl sm:text-4xl lg:text-[42px] text-neutral-900 uppercase">
                    HAPPY <span className="text-dark-pink">CLIENTS</span>
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg md:ml-4">
                    What do our clients think about our salon? Real stories from guests
                    who trust our stylists.
                  </p>

                </div>
              </div>
            </div>

            {/* <p className="text-xs sm:text-[13px] text-neutral-400 leading-relaxed max-w-sm">
              What do our clients think about our salon? Real stories from guests
              who trust our stylists.
            </p> */}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous client review"
              className="w-9 h-9 rounded-lg border border-dark-pink text-dark-pink hover:bg-dark-pink hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next client review"
              className="w-9 h-9 rounded-lg border border-dark-pink text-dark-pink hover:bg-dark-pink hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume slider' : 'Pause slider'}
              className="h-9 px-3 rounded-lg border border-dark-pink text-dark-pink hover:border-dark-pink hover:text-dark-pink inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{isPaused ? 'Resume' : 'Pause'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Moving Slider Track */}
      <div className="relative w-full overflow-hidden pb-3">
        <div
          className={`animate-trenza-marquee gap-5 sm:gap-6 px-4 sm:px-6 ${
            isPaused ? 'is-paused' : ''
          }`}
          style={
            isPaused
              ? { transform: `translate3d(-${activeOffset * 404}px, 0, 0)` }
              : undefined
          }
        >
          {loopedReviews.map((review, idx) => (
            <ReviewCard key={`${review.id}-${idx}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}