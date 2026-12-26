'use client';

import { useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';
import {
  MENU_CATEGORIES,
  POPULAR_MENU_ITEMS,
  getWhatsAppBookingUrl,
  type MenuCategory,
  type MenuServiceItem,
} from '@/data/salonData';

function ServiceCard({
  item,
  mobile = false,
}: {
  item: MenuServiceItem;
  mobile?: boolean;
}) {
  return (
    <article
      className={`group bg-dark-pink/10 ${
        mobile
          ? 'rounded-2xl'
          : 'rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md'
      } border border-pink-color/35 pink-shadow p-5 sm:p-6 flex flex-col justify-between gap-2 transition-transform duration-300 hover:-translate-y-0.5`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-extrabold tracking-wide text-neutral-800 uppercase">
              {item.name}
            </h3>
            <div className="flex items-center gap-2 text-sm text-neutral-600 tracking-wider mt-1">
              <span>{item.description}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-dashed border-pink-color/40">
        <span className="text-sm font-medium text-neutral-600">
          Ask us about pricing and availability
        </span>

        <a
          href={getWhatsAppBookingUrl({ service: item.name })}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-1.5 bg-dark-pink hover:bg-dark-pink-hover text-white text-sm font-bold tracking-wider uppercase px-4 py-2 rounded-tl-[14px] rounded-br-[14px] rounded-tr-sm rounded-bl-sm transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          BOOK
        </a>
      </div>
    </article>
  );
}

export default function MenuPricesSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const swiperRef = useRef<SwiperInstance | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? POPULAR_MENU_ITEMS
      : POPULAR_MENU_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    swiperRef.current?.slideTo(0, 0);
  }, [activeCategory]);

  return (
    <section
      id="menu"
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8  overflow-x-clip"
    >
      {/* Decorative Leaf Accents from public/images */}
      {/* <img
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute top-10 -left-10 w-28 md:w-36 lg:w-84 h-auto opacity-85 z-0"
      /> */}
      <img
        src="/images/leaf-up.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute bottom-8 -right-6 w-28 md:w-36 lg:w-84 h-auto opacity-85 z-0"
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
                <span className="text-dark-pink">SERVICES</span>
              </h2>
              <p className="text-sm sm:text-base ml-5 text-neutral-600 leading-relaxed max-w-xl">
                Explore our salon services and book directly on WhatsApp.
              </p>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="overflow-x-auto no-scrollbar scroll-smooth md:overflow-visible mb-8 sm:mb-10">
          <div className="flex flex-nowrap md:flex-wrap items-center gap-2.5">
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 px-5 py-2.5 text-xs font-bold tracking-wider uppercase rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-dark-pink border-dark-pink text-white'
                      : 'bg-white border-pink-color/45 text-neutral-700 hover:border-dark-pink hover:text-dark-pink'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile: Center-focused peek carousel */}
        <div className="block md:hidden overflow-hidden rounded-3xl bg-light-color/55 py-5">
          <Swiper
            modules={[Pagination]}
            slidesPerView={1.2}
            centeredSlides={true}
            spaceBetween={14}
            grabCursor={true}
            // pagination={{ clickable: true }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            className="services-swiper w-full overflow-hidden px-0 pb-10"
          >
            {filteredItems.map((item) => (
              <SwiperSlide key={item.id} className="h-auto overflow-hidden rounded-2xl">
                <ServiceCard item={item} mobile />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop: Two-column menu & price list */}
        <div className="hidden md:grid md:grid-cols-2 gap-5 sm:gap-6">
          {filteredItems.map((item) => (
            <ServiceCard key={item.id} item={item} />
          ))}
        </div>
      </div>

      <style jsx global>{`
        .services-swiper .swiper-slide {
          opacity: 0.68;
          transform: scale(0.94);
          transition: opacity 240ms ease, transform 240ms ease;
        }

        .services-swiper .swiper-slide-active {
          opacity: 1;
          transform: scale(1);
        }

        .services-swiper .swiper-pagination {
          bottom: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        .services-swiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          margin: 0 !important;
          border-radius: 9999px;
          background: #c81d77;
          opacity: 0.3;
          transition: width 180ms ease, opacity 180ms ease;
        }

        .services-swiper .swiper-pagination-bullet-active {
          width: 20px;
          opacity: 1;
        }
      `}</style>
    </section>
  );
}