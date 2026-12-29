'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Sparkles, ShieldCheck, Heart, Clock } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { WHY_CHOOSE_TRENZA, getWhatsAppBookingUrl } from '@/data/salonData';

const ICONS = {
  sparkles: Sparkles,
  shield: ShieldCheck,
  heart: Heart,
  clock: Clock,
};

export default function WhyChooseTrenzaSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 70%', 'end 60%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  const progressScale = useTransform(smoothProgress, [0, 1], [0, 1]);
  const bookingUrl = getWhatsAppBookingUrl({ service: 'Consultation & Booking' });

  return (
    <section
      id="why-trenza"
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      {/* Decorative Leaf Accents from public/images */}
      <img
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute top-18 -left-6 w-28 md:w-84 h-auto opacity-85 z-0"
      />
      <img
        src="/images/leaf-up.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute bottom-8 -right-6 w-28 md:w-36 lg:w-44 h-auto opacity-85 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Row: Vertical Rule + Title + Two-line Copy */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 ">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-12 sm:mb-14">
            <div className="flex items-center gap-4 sm:gap-5 shrink-0">
              <span
                aria-hidden="true"
                className="h-14 sm:h-30 w-0.5 bg-dark-pink/80 shrink-0"
              />
              <div className="flex flex-col gap-4">
                <h2 className="font-semibold text-3xl sm:text-4xl lg:text-[42px] text-neutral-900 uppercase">
                  WHY CHOOSE <span className="text-dark-pink">TRENZA</span>
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg md:ml-4">
                  Crafted around comfort, cleanliness, and artistry—so every visit
                  feels restorative from arrival to finish.
                </p>

              </div>
            </div>
          </div>

          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex self-start md:self-auto shrink-0 items-center gap-2 bg-dark-pink hover:bg-dark-pink-hover text-white text-[11px] font-bold tracking-wider uppercase px-6 py-3 rounded-tl-[18px] rounded-br-[18px] rounded-tr-sm rounded-bl-sm transition-colors"
          >
            <FaWhatsapp className="w-4 h-4" />
            BOOK ON WHATSAPP
          </a>
        </div>

        <div className="block pb-24 md:hidden">
          <div ref={timelineRef} className="relative pl-12">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-[15px] w-[2px] bg-[#C81D77]/15"
            >
              <motion.div
                className="absolute inset-0 origin-top bg-[#C81D77]"
                style={{ scaleY: progressScale }}
              />
            </div>

            {WHY_CHOOSE_TRENZA.map((item, index) => {
              const Icon = ICONS[item.icon];
              const number = `0${index + 1}`;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  whileTap={{ scale: 0.98 }}
                  className="relative -ml-12 mb-4 last:mb-0 pl-12"
                >
                  <motion.span
                    aria-label={`Milestone ${number}`}
                    initial={{
                      scale: 1,
                      backgroundColor: '#FFF7FB',
                      color: '#C81D77',
                    }}
                    whileInView={{
                      scale: 1.12,
                      backgroundColor: '#C81D77',
                      color: '#FFFFFF',
                    }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="absolute left-0 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#C81D77]/20 text-xs font-bold"
                  >
                    {number}
                  </motion.span>

                  <div className="rounded-2xl border border-[#C81D77]/15 bg-white/85 p-4 shadow-sm backdrop-blur-md">
                    <div className="mb-2.5 flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C81D77] text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="text-sm font-extrabold uppercase tracking-wide text-neutral-800">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full justify-center items-center gap-2 rounded-tl-[18px] rounded-br-[18px] rounded-tr-sm rounded-bl-sm bg-dark-pink px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-dark-pink-hover"
          >
            <FaWhatsapp className="h-4 w-4" />
            BOOK ON WHATSAPP
          </a>
        </div>

        {/* 4-Column Desktop Cards Grid */}
        <div className="hidden md:grid md:grid-cols-4 gap-5 sm:gap-6">
          {WHY_CHOOSE_TRENZA.map((item, index) => {
            const Icon = ICONS[item.icon];
            return (
              <article
                key={item.id}
                className="group rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md border border-pink-color/35 pink-shadow p-6 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-12 h-12 rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm bg-light-color border border-pink-color text-dark-pink flex items-center justify-center group-hover:bg-dark-pink group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-extrabold tracking-widest text-dark-pink uppercase">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-[17px] font-extrabold tracking-wide text-neutral-800 uppercase mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}