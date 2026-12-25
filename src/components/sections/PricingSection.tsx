'use client';

import { MessageCircle } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { PRICE_PLANS, getWhatsAppBookingUrl } from '@/data/salonData';

function PricePlanCard({
  plan,
  mobile = false,
}: {
  plan: (typeof PRICE_PLANS)[number];
  mobile?: boolean;
}) {
  return (
    <article
      className={`relative ${mobile ? 'bg-[#FCE7F0]' : 'bg-'} rounded-tl-[28px] rounded-br-[28px] rounded-tr-md rounded-bl-md ${
        plan.featured
          ? 'border-dark-pink/60 bg-linear-to-b from-light-color/45 via-white to-white'
          : 'border-pink-color/35'
      } pink-shadow p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 pb-4 mb-5 border-b border-pink-color/30">
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold tracking-wide text-neutral-800 uppercase">
              {plan.title}
            </h3>
            <p className="text-sm text-neutral-500 mt-1">{plan.subtitle}</p>
          </div>

          {plan.featured && (
            <span className="shrink-0 inline-flex items-center gap-1 bg-dark-pink text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full">
              Popular
            </span>
          )}
        </div>

        <ul className="space-y-4">
          {plan.items.map((item) => (
            <li
              key={item.name}
              className="flex items-start justify-between gap-3 pb-3.5 border-b border-dashed border-pink-color/35 last:border-b-0 last:pb-0"
            >
              <div className="min-w-0">
                <span className="block text-sm font-bold text-neutral-800">
                  {item.name}
                </span>
                <span className="block text-xs text-neutral-600 mt-0.5">
                  {item.note}
                </span>
              </div>

              <span className="shrink-0 text-sm sm:text-[15px] font-extrabold text-dark-pink whitespace-nowrap">
                {item.price}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 pt-5 border-t border-pink-color/25">
        <a
          href={getWhatsAppBookingUrl({
            service: `${plan.title} Price Plan`,
          })}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full inline-flex items-center justify-center gap-2 text-xs font-bold tracking-[0.12em] uppercase px-5 py-3 rounded-tl-[18px] rounded-br-[18px] rounded-tr-sm rounded-bl-sm transition-colors ${
            plan.featured
              ? 'bg-dark-pink hover:bg-dark-pink-hover text-white'
              : 'bg-light-color hover:bg-dark-pink text-dark-pink hover:text-white border border-pink-color/50'
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          Book on WhatsApp
        </a>
      </div>
    </article>
  );
}

function MobileStackedPricePlan({
  plan,
  index,
  count,
  scrollYProgress,
}: {
  plan: (typeof PRICE_PLANS)[number];
  index: number;
  count: number;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const targetScale = 1 - (count - index) * 0.04;
  const scale = useTransform(
    scrollYProgress,
    [index * 0.25, 1],
    [1, targetScale]
  );

  return (
    <motion.div
      style={{
        top: `calc(96px + ${index * 16}px)`,
        scale,
        zIndex: index + 1,
        transformOrigin: 'top center',
      }}
      className="sticky"
    >
      <PricePlanCard plan={plan} mobile />
    </motion.div>
  );
}

export default function PricePlansSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="pricing"
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      {/* Decorative Leaf Accents from public/images */}
      <img
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute top-14 -left-6 w-28 md:w-36 lg:w-84 h-auto opacity-85 z-0"
      />
      <img
        src="/images/leaf-up.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute bottom-8 -right-6 w-28 md:w-36 lg:w-84 h-auto opacity-85 z-0"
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
              <h2 className="font-semibold text-3xl sm:text-4xl lg:text-[42px] text-neutral-900 uppercase">
                PRICE <span className="text-dark-pink">PLANS</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg md:ml-4">
                Transparent starting prices across all hair, nail, lash, facial, and
                spa services. Final quotes may vary by hair length or custom add-ons.
              </p>

            </div>
          </div>
        </div>

        {/* Mobile: Scroll-driven sticky price plan stack */}
        <div
          ref={containerRef}
          className="block md:hidden space-y-8 pb-24"
        >
          {PRICE_PLANS.map((plan, index) => (
            <MobileStackedPricePlan
              key={plan.id}
              plan={plan}
              index={index}
              count={PRICE_PLANS.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>

        {/* Desktop: 3-column price plan grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {PRICE_PLANS.map((plan) => (
            <PricePlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}