'use client';

import { STYLISTS, getWhatsAppBookingUrl } from '@/data/salonData';

export default function StylistsSection() {
  return (
    <section
      id="stylists"
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-x-clip"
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
              <h2 className="font-logo font-semibold text-3xl sm:text-4xl lg:text-[42px] text-neutral-900 uppercase">
                MEET <span className="text-dark-pink">STYLISTS</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg md:ml-4">
                They are creative, talented, and have a strong desire
                to always better their art. Meet our Stylists.
              </p>

            </div>
          </div>
        </div>

        {/* 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-20 lg:gap-y-12 pt-8">
          {STYLISTS.map((stylist) => (
            <article
              key={stylist.id}
              className="relative rounded-xl border border-neutral-200/70 shadow-[inset_0_0_24px_rgba(221,153,190,0.28),inset_0_0_10px_rgba(247,220,226,0.55),0_2px_10px_rgba(190,64,142,0.14)] pt-28 pb-8 px-6 text-center flex flex-col items-center"
            >
              {/* Overlapping Leaf-Shaped Portrait */}
              <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-37.5 h-37.5 sm:w-40.5 sm:h-40.5 overflow-hidden rounded-tl-[36px] rounded-br-[36px] rounded-tr-none rounded-bl-none bg-theme-bg-light shadow-[0_6px_16px_rgba(0,0,0,0.08)]">
                <img
                  src={stylist.image}
                  alt={stylist.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Stylist Name & Role */}
              <h3 className="text-[17px] font-bold tracking-wide text-neutral-800 uppercase mt-2">
                {stylist.name}
              </h3>
              <p className="text-xs font-semibold tracking-[0.12em] text-neutral-500 uppercase mt-1.5 mb-7">
                {stylist.role}
              </p>

              {/* Leaf-Shaped BOOK NOW Button */}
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
          ))}
        </div>
      </div>
    </section>
  );
}