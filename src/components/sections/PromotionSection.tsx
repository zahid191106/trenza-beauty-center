'use client';

import { MessageCircle, ArrowRight } from 'lucide-react';
import { getWhatsAppBookingUrl } from '@/data/salonData';

export default function PromoBannerSection() {
  return (
    <section
      id="offer-banner"
      aria-label="Special promotional offer"
      className="relative py-0 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-tl-[36px] rounded-br-[36px] rounded-tr-[8px] rounded-bl-[8px] bg-gradient-to-r from-light-color via-[#FBEBEF] to-white border border-pink-color/45 pink-shadow px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          {/* Decorative Leaf Accents from public/images */}
          <img
            src="/images/leaf-down.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none hidden sm:block absolute top-0 -left-6 w-28 md:w-36 h-auto opacity-65 z-0"
          />
          <img
            src="/images/leaf-up.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none hidden sm:block absolute bottom-0 -right-6 w-28 md:w-36 h-auto opacity-65 z-0"
          />

          {/* Soft Pink Glow Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-pink-color/25 via-light-color/20 to-transparent"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-10">
            {/* Left Copy & Discount Headline */}
            <div className="max-w-2xl text-center lg:text-left">
              {/* <div className="inline-flex items-center gap-1.5 bg-dark-pink/12 border border-dark-pink/30 text-dark-pink text-[11px] font-bold tracking-[0.18em] uppercase px-3.5 py-1.5 rounded-full mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Limited Time Offer
              </div> */}

              <h2 className="text-2xl sm:text-3xl lg:text-3xl font-extrabold tracking-tight text-neutral-800 uppercase leading-tight">
                Get <span className="text-dark-pink">25% Off</span> Your First Salon Visit
              </h2>

              <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed mt-3 max-w-2xl mx-auto lg:mx-0">
                Treat yourself to hair treatments, hair coloring, nail and
                eyelash services, facial treatments, or wellness services at
                TRENZA Beauty Center. Tap below to ask about the offer on WhatsApp.
              </p>

              {/* Promo Code Pill */}
              {/* <div className="mt-5 inline-flex items-center gap-2 bg-white/85 border border-dashed border-dark-pink/55 px-4 py-2 rounded-lg text-xs text-neutral-700">
                <span className="font-medium text-neutral-500">Use Code:</span>
                <span className="font-extrabold tracking-widest text-dark-pink uppercase">
                  TRENZA25
                </span>
              </div> */}
            </div>

            {/* Right CTA Button */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-3 shrink-0">
              <a
                href={getWhatsAppBookingUrl({
                  service: '25% Off First Visit Offer (Code: TRENZA25)',
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-dark-pink hover:bg-dark-pink-hover text-white text-xs sm:text-sm font-bold tracking-[0.12em] uppercase px-8 py-4 rounded-tl-[20px] rounded-br-[20px] rounded-tr-[4px] rounded-bl-[4px] transition-all shadow-md hover:shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                CLAIM OFFER NOW
                <ArrowRight className="w-4 h-4" />
              </a>

              <span className="text-sm font-medium text-neutral-600">
                Valid for new &amp; returning guests this month
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}