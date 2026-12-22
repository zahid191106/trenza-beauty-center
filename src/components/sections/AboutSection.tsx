'use client';

import { MessageCircle, Sparkles } from 'lucide-react';
import {
  ABOUT_TRENZA,
  SALON_INFO,
  getWhatsAppBookingUrl,
} from '@/data/salonData';

export default function AboutTrenzaSection() {
  return (
    <section
      id="about"
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      {/* Decorative Leaf Accents from public/images */}
      <img
        src="/images/leaf-up.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute top-18 left-0 w-28 md:w-36 lg:w-84 h-auto opacity-85 z-0"
      />
      <img
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute bottom-8 -right-8 w-28 md:w-36 lg:w-84 h-auto opacity-85 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Row: Vertical Rule + Title + Two-line Copy */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-12 sm:mb-14">
          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            <span
              aria-hidden="true"
              className="h-14 sm:h-30 w-0.5 bg-dark-pink/80 shrink-0"
            />
            <div className="flex flex-col gap-4">
              <h2 className="font-logo font-semibold text-3xl sm:text-4xl lg:text-[42px] text-neutral-900 uppercase">
                ABOUT <span className="text-dark-pink">Trenza</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg md:ml-4">
                {ABOUT_TRENZA.lead}
              </p>

            </div>
          </div>

        </div>

        {/* Two-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Leaf-Framed Studio Photo */}
          <div className="lg:col-span-6">
            <div className="relative rounded-tl-[40px] rounded-br-[40px] rounded-tr-sm rounded-bl-sm border border-pink-color/40 pink-shadow overflow-hidden bg-light-color aspect-4/3">
              <img
                src={ABOUT_TRENZA.image}
                alt={ABOUT_TRENZA.imageAlt}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right: Story Card, Metrics & WhatsApp CTA */}
          <div className="lg:col-span-6 bg-white rounded-tl-[40px] rounded-br-[40px] rounded-tr-sm rounded-bl-sm border border-pink-color/35 pink-shadow p-6 sm:p-8 lg:px-10">
            <div className="inline-flex items-center gap-1.5 text-dark-pink text-sm font-bold tracking-[0.16em] uppercase rounded-full">
              {/* <Sparkles className="w-4 h-4" /> */}
              <img src="images/monogram.png" alt="" className='w-6 h-full' />
              {ABOUT_TRENZA.eyebrow}
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-neutral-800 uppercase leading-snug">
              {SALON_INFO.tagline}
            </h3>

            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-5">
              {ABOUT_TRENZA.body}
            </p>

            {/* Compact Highlight Strip */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 py-5 border-y border-pink-color/25 mb-7">
              {ABOUT_TRENZA.highlights.map((item) => (
                <div key={item.label} className="text-left">
                  <div className="text-lg sm:text-2xl font-extrabold text-dark-pink">
                    {item.value}
                  </div>
                  <div className="text-xs font-semibold text-neutral-500 mt-0.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppBookingUrl({ service: 'Salon Consultation' })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-dark-pink hover:bg-dark-pink-hover text-white text-sm font-bold tracking-[0.12em] uppercase px-7 py-3.5 rounded-tl-[18px] rounded-br-[18px] rounded-tr-sm rounded-bl-sm transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                BOOK ON WHATSAPP
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center border border-pink-color/60 hover:border-dark-pink text-neutral-800 hover:text-dark-pink text-sm font-bold tracking-[0.12em] uppercase px-6 py-3.5 rounded-tl-[18px] rounded-br-[18px] rounded-tr-sm rounded-bl-sm transition-colors"
              >
                EXPLORE SERVICES
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}