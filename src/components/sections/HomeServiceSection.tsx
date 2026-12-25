'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Check, Home, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { getWhatsAppBookingUrl } from '@/data/salonData';

export default function HomeServiceSection() {
  const [selectedService, setSelectedService] = useState<'nails' | 'massage'>(
    'nails'
  );
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const bookingUrl = getWhatsAppBookingUrl({
    service:
      selectedService === 'nails'
        ? 'Home Service - Nail Services'
        : 'Home Service - Massage',
    tagline: 'Please confirm location and availability',
  });

  return (
    <section
      id="home-service"
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <img
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute top-10 -left-6 w-28 md:w-36 h-auto opacity-65 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="block md:hidden pb-24">
          <div
            ref={imageRef}
            className="relative h-[340px] w-full overflow-hidden rounded-3xl"
          >
            <motion.img
              src="/images/shop-4.webp"
              alt="TRENZA Beauty Center nail and beauty treatment space"
              style={{ scale: imageScale, y: imageY }}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-xs font-extrabold tracking-[0.12em] text-[#C81D77] shadow-sm backdrop-blur-md">
              <MapPin className="h-4 w-4" />
              AT YOUR LOCATION • ABU DHABI
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="-mt-14 relative z-10 mx-2 rounded-3xl border border-[#C81D77]/15 bg-white/95 p-6 shadow-xl backdrop-blur-xl"
          >
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-neutral-800">
              HOME SERVICE FOR{' '}
              <span className="text-[#C81D77]">NAILS &amp; MASSAGE</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              Enjoy professional nail care or a relaxing massage in the comfort
              of your home. Contact TRENZA to confirm your location, preferred
              service, appointment time, and availability.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3">
              {[
                {
                  id: 'nails',
                  title: 'NAIL SERVICES',
                  description:
                    'Manicure, pedicure, nail extensions, and nail art.',
                  Icon: Sparkles,
                },
                {
                  id: 'massage',
                  title: 'MASSAGE',
                  description:
                    'Relaxing, aromatherapy, or deep-tissue massage appointments.',
                  Icon: Home,
                },
              ].map(({ id, title, description, Icon }, index) => {
                const isSelected = selectedService === id;

                return (
                  <motion.button
                    key={id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setSelectedService(
                        id === 'nails' ? 'nails' : 'massage'
                      )
                    }
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.1,
                      ease: 'easeOut',
                    }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex w-full items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-colors ${
                      isSelected
                        ? 'border-[#C81D77] bg-[#C81D77]/5'
                        : 'border-pink-color/35 bg-light-color/60'
                    }`}
                  >
                    <span>
                      <span className="mb-2 flex items-center gap-2 text-[#C81D77]">
                        <Icon className="h-4 w-4" />
                        <span className="text-sm font-bold tracking-wide">
                          {title}
                        </span>
                      </span>
                      <span className="block text-xs leading-relaxed text-neutral-600">
                        {description}
                      </span>
                    </span>
                    {isSelected && (
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#C81D77]"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-dark-pink px-5 py-4 text-sm font-bold tracking-[0.12em] text-white transition-colors hover:bg-dark-pink-hover"
            >
              <MessageCircle className="h-4 w-4 fill-current" />
              {selectedService === 'nails'
                ? 'BOOK HOME NAIL SERVICE'
                : 'BOOK HOME MASSAGE'}
            </a>
          </motion.div>
        </div>

        <div className="hidden grid-cols-1 items-stretch gap-6 md:grid lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 min-h-72 lg:min-h-96 rounded-tl-[36px] rounded-br-[36px] rounded-tr-md rounded-bl-md overflow-hidden border border-pink-color/45 pink-shadow">
            <img
              src="/images/shop-4.webp"
              alt="TRENZA Beauty Center nail and beauty treatment space"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 bg-white rounded-tl-[36px] rounded-br-[36px] rounded-tr-md rounded-bl-md border border-pink-color/45 pink-shadow p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-12 h-12 rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm bg-light-color border border-pink-color text-dark-pink flex items-center justify-center">
                <Home className="w-5 h-5" />
              </span>
              <span className="text-xs font-extrabold tracking-[0.18em] uppercase text-dark-pink">
                At your location
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-neutral-800 uppercase leading-tight">
              Home Service for{' '}
              <span className="text-dark-pink">Nails &amp; Massage</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl">
              Enjoy professional nail care or a relaxing massage in the comfort
              of your home. Contact TRENZA to confirm your location, preferred
              service, appointment time, and availability.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7">
              <div className="rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm border border-pink-color/35 bg-light-color/60 p-4">
                <div className="flex items-center gap-2 text-dark-pink mb-2">
                  <Sparkles className="w-4 h-4" />
                  <h3 className="text-sm font-bold tracking-wide uppercase">Nail Services</h3>
                </div>
                <p className="text-xs sm:text-sm text-neutral-600">
                  Manicure, pedicure, nail extensions, and nail art.
                </p>
              </div>

              <div className="rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm border border-pink-color/35 bg-light-color/60 p-4">
                <div className="flex items-center gap-2 text-dark-pink mb-2">
                  <Home className="w-4 h-4" />
                  <h3 className="text-sm font-bold tracking-wide uppercase">Massage</h3>
                </div>
                <p className="text-xs sm:text-sm text-neutral-600">
                  Relaxing, aromatherapy, or deep-tissue massage appointments.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mt-7">
              <a
                href={getWhatsAppBookingUrl({
                  service: 'Home Service - Nails & Massage',
                  tagline: 'Please confirm location and availability',
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-dark-pink hover:bg-dark-pink-hover text-white text-sm font-bold tracking-[0.12em] uppercase px-7 py-3.5 rounded-tl-[18px] rounded-br-[18px] rounded-tr-sm rounded-bl-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                Book Home Service
              </a>
              <span className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-xs sm:text-sm font-medium text-neutral-600">
                <MapPin className="w-4 h-4 text-dark-pink" />
                Abu Dhabi
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
