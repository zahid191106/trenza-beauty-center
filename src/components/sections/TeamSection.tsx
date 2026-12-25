'use client';

import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Move } from 'lucide-react';
import { EffectCards } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/effect-cards';
import {
  STYLISTS,
  getWhatsAppBookingUrl,
  type Stylist,
} from '@/data/salonData';

function StylistCard({ stylist }: { stylist: Stylist }) {
  return (
    <article className="relative rounded-xl border border-neutral-200/70 shadow-[inset_0_0_24px_rgba(221,153,190,0.28),inset_0_0_10px_rgba(247,220,226,0.55),0_2px_10px_rgba(190,64,142,0.14)] pt-28 pb-8 px-6 text-center flex flex-col items-center">
      <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-37.5 h-37.5 sm:w-40.5 sm:h-40.5 overflow-hidden rounded-tl-[36px] rounded-br-[36px] rounded-tr-none rounded-bl-none bg-theme-bg-light shadow-[0_6px_16px_rgba(0,0,0,0.08)]">
        <img
          src={stylist.image}
          alt={stylist.name}
          className="w-full h-full object-cover object-top"
        />
      </div>

      <h3 className="text-[17px] font-bold tracking-wide text-neutral-800 uppercase mt-2">
        {stylist.name}
      </h3>
      <p className="text-xs font-semibold tracking-[0.12em] text-neutral-500 uppercase mt-1.5 mb-7">
        {stylist.role}
      </p>

      <a
        href={getWhatsAppBookingUrl({
          service: `${stylist.role} (${stylist.name})`,
        })}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center bg-dark-pink hover:bg-dark-pink-hover text-white text-[11px] font-bold tracking-wider uppercase px-7 py-2.5 rounded-tl-[18px] rounded-br-[18px] rounded-tr-sm rounded-bl-sm transition-colors"
      >
        BOOK NOW
      </a>
    </article>
  );
}

export default function StylistsSection() {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const activeStylist = STYLISTS[activeIndex];

  return (
    <section
      id="stylists"
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Row: Vertical Rule + Title + Two-line Copy */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-12 sm:mb-14">
          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            <span
              aria-hidden="true"
              className="h-14 sm:h-30 w-0.5 bg-dark-pink/80 shrink-0"
            />
            <div className="flex flex-col gap-4">
              <h2 className="font-semibold text-3xl sm:text-4xl lg:text-[42px] text-neutral-900 uppercase">
                MEET <span className="text-dark-pink">STYLISTS</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg md:ml-4">
                They are creative, talented, and have a strong desire
                to always better their art. Meet our Stylists.
              </p>

            </div>
          </div>
        </div>

        {/* Mobile: Interactive stacked photo deck */}
        <div className="block md:hidden overflow-hidden py-4">
          <Swiper
            modules={[EffectCards]}
            effect="cards"
            grabCursor={true}
            loop={true}
            cardsEffect={{
              perSlideRotate: 4,
              perSlideOffset: 8,
              slideShadows: false,
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            onTouchStart={() => setHasInteracted(true)}
            className="w-[260px] sm:w-[290px] mx-auto overflow-hidden"
          >
            {STYLISTS.map((stylist, index) => (
              <SwiperSlide key={stylist.id} className="overflow-hidden rounded-3xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lg">
                  <img
                    src={stylist.image}
                    alt={stylist.name}
                    className="h-full w-full object-cover"
                  />
                  {activeIndex === index && (
                    <span
                      className={`absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold text-neutral-700 shadow-sm backdrop-blur transition-opacity duration-300 ${
                        hasInteracted ? 'opacity-0' : 'opacity-100'
                      }`}
                    >
                      <Move className="h-3.5 w-3.5" />
                      Drag
                    </span>
                  )}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div
            key={activeStylist.id}
            className="team-member-details mx-auto mt-6 max-w-sm text-center"
          >
            <h3 className="text-xl font-bold tracking-wide text-neutral-800 uppercase">
              {activeStylist.name}
            </h3>
            <p className="mt-1.5 text-xs font-semibold tracking-[0.14em] text-dark-pink uppercase">
              {activeStylist.role}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              {activeStylist.bio}
            </p>
            <a
              href={getWhatsAppBookingUrl({
                service: `${activeStylist.role} (${activeStylist.name})`,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center bg-dark-pink hover:bg-dark-pink-hover text-white text-[11px] font-bold tracking-wider uppercase px-7 py-2.5 rounded-tl-[18px] rounded-br-[18px] rounded-tr-sm rounded-bl-sm transition-colors"
            >
              BOOK NOW
            </a>

            <div className="mt-6 flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous team member"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pink-color/50 bg-white text-dark-pink transition-colors hover:bg-light-color"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="min-w-16 text-sm font-bold tracking-[0.12em] text-neutral-700 tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(STYLISTS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next team member"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pink-color/50 bg-white text-dark-pink transition-colors hover:bg-light-color"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop: Existing 4-column grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-20 lg:gap-y-12 pt-8">
          {STYLISTS.map((stylist) => (
            <StylistCard key={stylist.id} stylist={stylist} />
          ))}
        </div>
      </div>

      <style jsx global>{`
        .team-member-details {
          animation: team-details-appear 240ms ease-out both;
        }

        @keyframes team-details-appear {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}