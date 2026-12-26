'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import {
  ABOUT_TRENZA,
  SALON_INFO,
  getWhatsAppBookingUrl,
} from '@/data/salonData';

export default function AboutTrenzaSection() {
  const [isStoryExpanded, setIsStoryExpanded] = useState(false);

  return (
    <section
      id="about"
      className="relative py-16 pb-24 sm:py-20 lg:py-24 md:pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8 overflow-x-clip"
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
        <div className="block pb-2 md:hidden">
          <div className="mb-6 flex items-start gap-4">
            <span
              aria-hidden="true"
              className="mt-1 h-14 w-0.5 shrink-0 bg-[#C81D77]"
            />
            <div>
              <h2 className="text-3xl font-semibold uppercase leading-tight text-neutral-900">
                ABOUT <span className="text-[#C81D77]">Trenza</span>
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-neutral-600">
                {ABOUT_TRENZA.lead}
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg"
          >
            <img
              src={ABOUT_TRENZA.image}
              alt={ABOUT_TRENZA.imageAlt}
              className="h-full w-full object-cover object-center"
            />
            <span className="absolute right-3 top-3 max-w-[calc(100%-1.5rem)] rounded-full border border-white/40 bg-white/80 px-3 py-2 text-[10px] font-semibold leading-tight text-neutral-800 shadow-sm backdrop-blur-md sm:text-xs">
              Taghreed Tower • Beside Al Wahda Mall
            </span>
            <span className="absolute bottom-3 left-3 rounded-full border border-white/40 bg-white/80 px-3 py-2 text-[10px] font-semibold text-neutral-800 shadow-sm backdrop-blur-md sm:text-xs">
              Tamara &amp; Tabby Available
            </span>
          </motion.div>

          <div className="-mt-8 relative z-10 mx-2 rounded-3xl border border-[#C81D77]/15 bg-white/95 p-6 shadow-md backdrop-blur-xl">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full text-sm font-bold uppercase tracking-[0.16em] text-dark-pink">
              <img src="images/monogram.png" alt="" className="h-full w-6" />
              {ABOUT_TRENZA.eyebrow}
            </div>

            <h3 className="text-xl font-extrabold uppercase leading-snug tracking-tight text-neutral-800">
              {SALON_INFO.tagline}
            </h3>

            <motion.div
              initial={false}
              animate={{ height: isStoryExpanded ? 'auto' : '4.5rem' }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="mt-3 overflow-hidden"
            >
              <p
                className={`text-sm leading-6 text-neutral-600 ${
                  isStoryExpanded ? '' : 'line-clamp-3'
                }`}
              >
                {ABOUT_TRENZA.body}
              </p>
            </motion.div>
            <button
              type="button"
              aria-expanded={isStoryExpanded}
              onClick={() => setIsStoryExpanded((expanded) => !expanded)}
              className="mt-2 text-sm font-bold text-[#C81D77]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isStoryExpanded ? 'show-less' : 'read-more'}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="inline-block"
                >
                  {isStoryExpanded ? 'Show less ↑' : 'Read more ↓'}
                </motion.span>
              </AnimatePresence>
            </button>

            <motion.div
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.1 },
                },
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-5 grid grid-cols-3 gap-2"
            >
              {ABOUT_TRENZA.highlights.map((item) => (
                <motion.div
                  key={item.label}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.35, ease: 'easeOut' },
                    },
                  }}
                  className="rounded-2xl bg-[#FCE7F0]/60 p-3 text-center"
                >
                  <div className="text-base font-extrabold text-dark-pink">
                    {item.value}
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold leading-tight text-neutral-500">
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <a
              href={getWhatsAppBookingUrl({ service: 'Salon Consultation' })}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-dark-pink px-5 py-4 text-sm font-bold tracking-[0.12em] text-white transition-colors hover:bg-dark-pink-hover"
            >
              <MessageCircle className="h-5 w-5" />
              BOOK ON WHATSAPP
            </a>
          </div>
        </div>

        {/* Header Row: Vertical Rule + Title + Two-line Copy */}
        <div className="hidden md:flex md:flex-row md:items-center md:gap-6 mb-12 sm:mb-14">
          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            <span
              aria-hidden="true"
              className="h-14 sm:h-30 w-0.5 bg-dark-pink/80 shrink-0"
            />
            <div className="flex flex-col gap-4">
              <h2 className="font-semibold text-3xl sm:text-4xl lg:text-[42px] text-neutral-900 uppercase">
                ABOUT <span className="text-dark-pink">Trenza</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg md:ml-4">
                {ABOUT_TRENZA.lead}
              </p>

            </div>
          </div>

        </div>

        {/* Two-Column Content */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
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