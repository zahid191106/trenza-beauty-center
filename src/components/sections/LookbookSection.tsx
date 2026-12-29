'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import Image from 'next/image';
import { FaInstagram } from 'react-icons/fa6';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { CONTACT_DETAILS, getWhatsAppBookingUrl } from '@/data/salonData';

type LookbookItem = {
  id: string;
  category: string;
  title: string;
  image: string;
  imageAlt: string;
};

// Replace these existing salon-image slots with client transformation photos.
const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'japanese-headspa',
    category: 'JAPANESE HEADSPA',
    title: 'A Ritual for Scalp Renewal',
    image: '/images/services/headspa.webp',
    imageAlt: 'TRENZA spa chair placeholder for Japanese Headspa photography',
  },
  {
    id: 'balayage-gloss',
    category: 'BALAYAGE & GLOSS',
    title: 'Soft Dimension, Lasting Shine',
    image: '/images/slide-1.webp',
    imageAlt: 'Beauty portrait placeholder for Balayage and Gloss photography',
  },
  {
    id: 'russian-manicure',
    category: 'RUSSIAN MANICURE & NAIL ART',
    title: 'Precision in Every Detail',
    image: '/images/services/nails-1.webp',
    imageAlt: 'TRENZA nail art placeholder for Russian Manicure photography',
  },
  {
    id: 'classic-lash-extensions',
    category: 'CLASSIC LASH EXTENSIONS',
    title: 'Effortless, Eye-Opening Definition',
    image: '/images/slide-2.webp',
    imageAlt: 'Beauty portrait placeholder for Classic Lash Extensions photography',
  },
  {
    id: 'moroccan-bath',
    category: 'MOROCCAN BATH RITUAL',
    title: 'A Reset for Body and Mind',
    image: '/images/shop-3.webp',
    imageAlt: 'TRENZA treatment room placeholder for Moroccan Bath photography',
  },
  {
    id: 'hydrafacial-glow',
    category: 'HYDRAFACIAL GLOW',
    title: 'Fresh-Faced, Glassy Radiance',
    image: '/images/slide-3.webp',
    imageAlt: 'Beauty portrait placeholder for HydraFacial Glow photography',
  },
];

function LookbookCard({
  item,
  onPreview,
  className = '',
}: {
  item: LookbookItem;
  onPreview: (item: LookbookItem) => void;
  className?: string;
}) {
  return (
    <article
      className={`group relative aspect-4/5 cursor-pointer overflow-hidden rounded-3xl shadow-md ${className}`}
    >
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        sizes="(max-width: 767px) 80vw, (max-width: 1279px) 50vw, 640px"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-neutral-950/85 via-neutral-950/10 to-transparent"
      />

      <motion.button
        type="button"
        onClick={() => onPreview(item)}
        whileTap={{ scale: 0.98 }}
        aria-label={`Preview ${item.category}: ${item.title}`}
        className="absolute inset-0 z-10 flex flex-col items-start justify-end p-5 pb-20 text-left"
      >
        <span className="mb-2 inline-flex rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[9px] font-bold tracking-[0.16em] text-white backdrop-blur-sm sm:text-[10px]">
          {item.category}
        </span>
        <span className="max-w-sm text-xl font-semibold leading-tight text-white sm:text-2xl">
          {item.title}
        </span>
      </motion.button>

      <a
        href={getWhatsAppBookingUrl({ service: item.category })}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-5 left-5 z-20 inline-flex items-center justify-center rounded-full border border-white/60 bg-white/95 px-4 py-2 text-[9px] font-bold tracking-[0.12em] text-[#C81D77] shadow-sm transition-colors hover:bg-white sm:text-[10px]"
      >
        BOOK THIS LOOK
      </a>
    </article>
  );
}

export default function LookbookSection() {
  const [previewLook, setPreviewLook] = useState<LookbookItem | null>(null);

  useEffect(() => {
    if (!previewLook) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreviewLook(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewLook]);

  return (
    <section
      id="lookbook"
      className="relative overflow-hidden px-4 py-16 pb-20 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <Image
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        width={230}
        height={148}
        className="pointer-events-none absolute -left-10 top-10 z-0 hidden h-auto w-36 opacity-70 sm:block lg:w-64"
      />
      <Image
        src="/images/leaf-up.png"
        alt=""
        aria-hidden="true"
        width={291}
        height={197}
        className="pointer-events-none absolute -right-8 bottom-10 z-0 hidden h-auto w-32 opacity-70 sm:block lg:w-52"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="flex items-start gap-4 sm:gap-5">
            <span
              aria-hidden="true"
              className="mt-1 h-6 w-1 shrink-0 rounded-full bg-[#C81D77]"
            />
            <div>
              <h2 className="text-3xl font-semibold uppercase tracking-tight text-neutral-800 sm:text-4xl lg:text-[42px]">
                SALON <span className="text-[#C81D77]">LOOKBOOK</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
                Real hair, nail, lash, and headspa transformations from our Abu
                Dhabi studio.
              </p>
            </div>
          </div>

          <a
            href={CONTACT_DETAILS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center justify-center gap-2 rounded-full border border-[#C81D77]/45 bg-white/70 px-5 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[#C81D77] transition-colors hover:bg-white sm:text-xs"
          >
            <FaInstagram className="h-4 w-4" />
            FOLLOW @TRENZA.OFFICIALS
          </a>
        </div>

        <div className="block md:hidden">
          <Swiper
            modules={[Pagination]}
            slidesPerView={1.25}
            centeredSlides={true}
            spaceBetween={14}
            pagination={{ clickable: true }}
            className="lookbook-swiper w-full overflow-visible pb-12"
          >
            {LOOKBOOK_ITEMS.map((item) => (
              <SwiperSlide key={item.id} className="h-auto">
                <LookbookCard item={item} onPreview={setPreviewLook} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hidden md:grid md:grid-cols-4 gap-4">
          {LOOKBOOK_ITEMS.map((item, index) => (
            <LookbookCard
              key={item.id}
              item={item}
              onPreview={setPreviewLook}
              className={index === 0 || index === 3 ? 'md:col-span-2' : ''}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {previewLook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewLook(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${previewLook.category} lookbook preview`}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <div className="relative h-[min(70vh,35rem)] w-full">
                <Image
                  src={previewLook.image}
                  alt={previewLook.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, 512px"
                  className="object-cover"
                />
              </div>
              <button
                type="button"
                onClick={() => setPreviewLook(null)}
                aria-label="Close lookbook preview"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-neutral-800 shadow-md backdrop-blur-sm"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="p-5">
                <p className="text-[10px] font-bold tracking-[0.16em] text-[#C81D77]">
                  {previewLook.category}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-neutral-800">
                  {previewLook.title}
                </h3>
                <a
                  href={getWhatsAppBookingUrl({
                    service: previewLook.category,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#C81D77] px-5 py-3 text-xs font-bold tracking-[0.12em] text-white transition-colors hover:bg-dark-pink-hover"
                >
                  BOOK THIS LOOK
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .lookbook-swiper .swiper-pagination {
          bottom: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        .lookbook-swiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          margin: 0 !important;
          border-radius: 9999px;
          background: #c81d77;
          opacity: 0.3;
          transition: width 180ms ease, opacity 180ms ease;
        }

        .lookbook-swiper .swiper-pagination-bullet-active {
          width: 20px;
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
