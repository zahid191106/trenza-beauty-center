'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-cards';
import { FEATURED_SERVICES, getWhatsAppBookingUrl, type FeaturedService } from '@/data/salonData';

function FeaturedServiceCard({ service }: { service: FeaturedService }) {
  return (
    <article className="group h-full rounded-xl shadow-pink-shadow transition-all duration-300 overflow-hidden flex flex-col bg-white">
      <div className="aspect-4/3 w-full overflow-hidden bg-theme-bg-light">
        <img
          src={service.image}
          alt={service.imageAlt}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="px-5 py-6 sm:px-6 text-center flex-1 flex flex-col items-center justify-between">
        <div>
          <h3 className="text-base sm:text-lg font-bold tracking-wide text-neutral-800 uppercase mb-2.5">
            {service.title}
          </h3>
          <p className="text-sm text-neutral-600 leading-relaxed mb-6">
            {service.description}
          </p>
        </div>

        <a
          href={getWhatsAppBookingUrl({ service: service.title })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center bg-dark-pink hover:bg-dark-pink-hover text-white text-sm font-bold tracking-wider uppercase px-7 py-2.5 rounded-tl-[18px] rounded-br-[18px] rounded-tr-sm rounded-bl-sm transition-colors"
        >
          BOOK NOW
        </a>
      </div>
    </article>
  );
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-x-clip"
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

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Row: Left Title + Vertical Rule + Right Subcopy */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-10 sm:mb-12">
          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            <span
              aria-hidden="true"
              className="h-11 sm:h-30 w-0.5 bg-dark-pink shrink-0"
            />
            <div className="flex flex-col gap-4">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-neutral-800 uppercase">
                POPULAR <span className="text-dark-pink">SERVICES</span>
              </h2>
              <p className="text-sm sm:text-base ml-5 text-neutral-600 leading-relaxed max-w-xl">
                Explore our hair, nail, lash, facial, and wellness services.
                <span className="block sm:mt-0.5">
                  Contact us to ask about pricing and availability.
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Mobile: Swipeable stacked cards */}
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
            className="w-[calc(100%-16px)] max-w-sm mx-auto overflow-hidden"
          >
            {FEATURED_SERVICES.map((service) => (
              <SwiperSlide key={service.id} className="h-auto overflow-hidden rounded-xl">
                <FeaturedServiceCard service={service} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop: Existing multi-column grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6">
          {FEATURED_SERVICES.map((service) => (
            <FeaturedServiceCard key={service.id} service={service} />
          ))}
        </div>
        {/* <div className="mt-10 text-end">
          <Link href="/services" className="hidden text-[14px] font-bold text-[#e43d91] sm:block">
            View all services 
            <ArrowRight className="ml-2 inline" size={16} />
          </Link>
        </div> */}
      </div>
    </section>
  );
}