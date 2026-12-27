'use client';

import { Suspense, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Star,
} from 'lucide-react';
import { Autoplay, EffectCoverflow } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import { trenzaReviews, type SalonReview } from '@/data/salonData';

function ReviewCard({ review }: { review: SalonReview }) {
  // const reviewLabel = review.stylist ? `STYLIST: ${review.stylist}` : review.service;

  return (
    <article className="w-[86vw] sm:w-90 md:w-95 shrink-0  rounded-tl-3xl rounded-br-3xl rounded-tr-sm rounded-bl-xs  shadow-[inset_0_0_24px_rgba(221,153,190,0.28),inset_0_0_10px_rgba(247,220,226,0.55),0_2px_10px_rgba(190,64,142,0.14)] overflow-hidden flex flex-col">
      {/* Top Row: Leaf Portrait + Name & Stylist */}
      <div className="flex items-center gap-4 px-4 pt-4 pb-3.5">
        <div className="w-19 h-19 shrink-0 rounded-tl-[20px] rounded-br-xl rounded-tr-sm rounded-bl-sm overflow-hidden bg-light-color border border-dark-pink">
          <img
            src={review.avatarUrl}
            alt={review.name}
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="min-w-0">
          <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-neutral-800 uppercase truncate">
            {review.name}
          </h3>
          <p className="text-xs font-semibold tracking-[0.08em] text-neutral-500 uppercase mt-0.5 truncate">
            {review.service}
          </p>
        </div>
      </div>

      {/* Bottom Quote Area */}
      <div className="px-5 pb-5 pt-3 border-t border-dark-pink flex-1">
        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
          {review.comment}
        </p>
      </div>
    </article>
  );
}

function MobileReviewCard({ review }: { review: SalonReview }) {
  // const reviewLabel = review.stylist ? `STYLIST: ${review.stylist}` : review.service;

  return (
    <article className="rounded-3xl border border-[#C81D77]/15 bg-white/85 p-6 shadow-md backdrop-blur-md">
      <div className="flex items-start justify-between">
        <span
          aria-hidden="true"
          className="font-logo text-7xl leading-[0.7] text-[#C81D77]/25"
        >
          “
        </span>
        <div
          className="flex items-center gap-0.5 pt-1"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {Array.from({ length: review.rating }, (_, index) => (
            <Star
              key={index}
              className="h-4 w-4 fill-[#C59B4E] text-[#C59B4E]"
            />
          ))}
        </div>
      </div>

      <blockquote className="mt-5 min-h-32 text-base italic leading-relaxed text-neutral-800">
        “{review.comment}”
      </blockquote>

      <footer className="mt-6 flex items-center gap-3 border-t border-[#C81D77]/20 pt-4">
        <img
          src={review.avatarUrl}
          alt=""
          className="h-12 w-12 shrink-0 rounded-xl object-cover"
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-extrabold tracking-wide text-neutral-900 uppercase">
            {review.name}
          </p>
          <p className="mt-1 truncate text-[10px] font-bold tracking-[0.1em] text-[#C81D77] uppercase">
            {review.service}
          </p>
        </div>
      </footer>
    </article>
  );
}

export default function HappyClientsSection() {
  const [isPaused, setIsPaused] = useState(false);
  const [activeOffset, setActiveOffset] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [autoplayProgress, setAutoplayProgress] = useState(0);
  const swiperRef = useRef<SwiperInstance | null>(null);

  // Duplicate list once for seamless continuous horizontal motion
  const loopedReviews = [...trenzaReviews, ...trenzaReviews];

  const handleStep = (direction: -1 | 1) => {
    setIsPaused(true);
    setActiveOffset((prev) => (prev + direction + trenzaReviews.length) % trenzaReviews.length);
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
                  <h2 className="font-semibold text-3xl sm:text-4xl lg:text-[42px] text-neutral-900 uppercase">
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

          {/* Desktop marquee controls */}
          <div className="hidden md:flex items-center gap-2 self-start md:self-auto shrink-0">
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

      {/* Mobile: centered 3D coverflow reviews */}
      <div className="relative z-10 block md:hidden px-4">
        <img
          src="/images/leaf-down.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -left-3 top-8 w-16 opacity-35"
        />
        <img
          src="/images/leaf-up.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-3 bottom-16 w-16 opacity-35"
        />

        <div className="relative overflow-hidden py-3">
          <Suspense fallback={<div aria-hidden="true" className="min-h-72" />}>
            <Swiper
              modules={[EffectCoverflow, Autoplay]}
              effect="coverflow"
              grabCursor={true}
              centeredSlides={true}
              slidesPerView={1.15}
              loop={true}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
              }}
              coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 120,
                modifier: 2,
                slideShadows: false,
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => {
                setActiveIndex(swiper.realIndex);
                setAutoplayProgress(0);
              }}
              onAutoplayTimeLeft={(_, _timeLeft, percentage) => {
                setAutoplayProgress(1 - percentage);
              }}
              className="reviews-coverflow w-full overflow-visible"
            >
              {trenzaReviews.map((review) => (
                <SwiperSlide key={review.id} className="h-auto">
                  <MobileReviewCard review={review} />
                </SwiperSlide>
              ))}
            </Swiper>
          </Suspense>
        </div>

        <div className="relative z-10 mx-auto mt-5 flex max-w-sm items-center gap-3">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous client review"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C81D77]/25 bg-white/80 text-[#C81D77] transition-colors hover:bg-[#C81D77] hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="min-w-0 flex-1">
            <div
              className="h-1.5 overflow-hidden rounded-full bg-[#C81D77]/15"
              role="progressbar"
              aria-label="Autoplay progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(autoplayProgress * 100)}
            >
              <div
                className="h-full rounded-full bg-[#C81D77] transition-[width] duration-100"
                style={{ width: `${autoplayProgress * 100}%` }}
              />
            </div>
            <p className="mt-1.5 text-center text-[10px] font-bold tracking-[0.14em] text-neutral-600 tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(trenzaReviews.length).padStart(2, '0')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next client review"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C81D77]/25 bg-white/80 text-[#C81D77] transition-colors hover:bg-[#C81D77] hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              const swiper = swiperRef.current;
              if (!swiper) return;

              if (isPlaying) {
                swiper.autoplay.stop();
              } else {
                swiper.autoplay.start();
              }
              setIsPlaying((playing) => !playing);
            }}
            aria-label={isPlaying ? 'Pause autoplay' : 'Play autoplay'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C81D77]/25 bg-white/80 text-[#C81D77] transition-colors hover:bg-[#C81D77] hover:text-white"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Desktop: Existing moving marquee */}
      <div className="hidden md:block">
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
      </div>

      <style jsx global>{`
        .reviews-coverflow .swiper-slide {
          scale: 0.9;
          opacity: 0.6;
          transition: scale 300ms ease, opacity 300ms ease;
        }

        .reviews-coverflow .swiper-slide-active {
          scale: 1;
          opacity: 1;
        }
      `}</style>
    </section>
  );
}