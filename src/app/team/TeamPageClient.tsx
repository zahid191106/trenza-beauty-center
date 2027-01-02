'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  Heart,
  MapPin,
  ShieldCheck,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { EffectCards } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/effect-cards';
import { STYLISTS, type Stylist } from '@/data/salonData';
import SocialConnectSection from '@/components/sections/SocialConnectSection';

const SPECIALTY_FILTERS = [
  'All Specialists',
  'Hair & Styling',
  'Nails & Art',
  'Moroccan Bath',
  'Waxing & Threading',
] as const;

const SALON_PROMISES = [
  { label: 'Ladies-only sanctuary', Icon: Heart },
  { label: 'Hospital-grade hygiene', Icon: ShieldCheck },
  { label: 'Tabby & Tamara available', Icon: CreditCard },
  { label: 'Airport Rd · beside Al Wahda Mall', Icon: MapPin },
];

type SpecialtyFilter = (typeof SPECIALTY_FILTERS)[number];
const EFFECT_CARDS_MIN_LOOP_SLIDES = 9;

function matchesFilter(stylist: Stylist, filter: SpecialtyFilter): boolean {
  const role = stylist.role.toLowerCase();

  switch (filter) {
    case 'All Specialists':
      return true;
    case 'Hair & Styling':
      return role.includes('hair');
    case 'Nails & Art':
      return role.includes('nail');
    case 'Moroccan Bath':
      return role.includes('moroccan bath');
    case 'Waxing & Threading':
      return role.includes('waxing') || role.includes('threading');
  }
}

function getSpecialtyTags(role: string): string[] {
  const normalizedRole = role.toLowerCase();
  const tags: string[] = [];

  if (normalizedRole.includes('hair')) {
    tags.push('Hair Care', 'Styling');
  }
  if (normalizedRole.includes('nail')) {
    tags.push('Nail Art', 'Manicure');
  }
  if (normalizedRole.includes('moroccan bath')) {
    tags.push('Moroccan Bath', 'Hammam');
  }
  if (normalizedRole.includes('waxing')) {
    tags.push('Waxing');
  }
  if (normalizedRole.includes('threading')) {
    tags.push('Threading');
  }

  return tags;
}

function bookingHref(stylist: Stylist): string {
  const message = `Hello TRENZA Beauty Center Salon and Henna Lounge, I would like to book with ${stylist.name}, ${stylist.role}. Please let me know available appointments.`;
  return `https://wa.me/971566019488?text=${encodeURIComponent(message)}`;
}


function SpecialistCard({
  stylist,
  index,
}: {
  stylist: Stylist;
  index: number;
}) {
  const tags = getSpecialtyTags(stylist.role);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.08, duration: 0.45, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="group relative flex h-full flex-col items-center rounded-xl border border-neutral-200/70 bg-white/90 px-5 pb-8 pt-28 text-center pink-shadow backdrop-blur-xl sm:px-4"
    >
      <div className="absolute -top-14 left-1/2 h-37.5 w-37.5 -translate-x-1/2 overflow-hidden rounded-tl-[36px] rounded-br-[36px] rounded-tr-none rounded-bl-none bg-[#FCE7F0] pink-shadow sm:h-40.5 sm:w-40.5">
        <Image
          src={stylist.image}
          alt={`${stylist.name}, ${stylist.role}`}
          fill
          sizes="(max-width: 768px) 150px, 162px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <h2 className="mt-2 text-[17px] font-bold uppercase tracking-wide text-neutral-800">
        {stylist.name}
      </h2>
      <p className="mb-2 mt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-dark-pink">
        {stylist.role}
      </p>
      <p className="mb-2 text-sm leading-6 text-neutral-600">{stylist.bio}</p>
      {/* <div className="mt-4 flex min-h-8 flex-wrap justify-center gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[#C81D77]/10 bg-[#FCE7F0]/65 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-neutral-600"
          >
            {tag}
          </span>
        ))}
      </div> */}

      <a
        href={bookingHref(stylist)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex w-full items-center justify-center rounded-tl-[18px] rounded-br-[18px] rounded-tr-sm rounded-bl-sm bg-[#C81D77] px-5 py-3 text-center text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#a81764] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77] sm:text-[11px]"
      >
        Book with {stylist.name.toUpperCase()}
      </a>
    </motion.article>
  );
}

export default function TeamPageClient() {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeFilter, setActiveFilter] =
    useState<SpecialtyFilter>('All Specialists');
  const [activeStylistId, setActiveStylistId] = useState(STYLISTS[0].id);

  const filteredStylists = useMemo(
    () => STYLISTS.filter((stylist) => matchesFilter(stylist, activeFilter)),
    [activeFilter]
  );
  const mobileSlides = Array.from(
    {
      length: Math.max(
        EFFECT_CARDS_MIN_LOOP_SLIDES,
        filteredStylists.length
      ),
    },
    (_, index) => filteredStylists[index % filteredStylists.length]
  );
  const activeIndex = Math.max(
    0,
    filteredStylists.findIndex((stylist) => stylist.id === activeStylistId)
  );
  const activeStylist = filteredStylists[activeIndex] ?? filteredStylists[0];

  function selectFilter(filter: SpecialtyFilter) {
    const matches = STYLISTS.filter((stylist) => matchesFilter(stylist, filter));
    setActiveFilter(filter);
    setActiveStylistId(matches[0]?.id ?? STYLISTS[0].id);
  }

  function selectStylist(stylist: Stylist) {
    const index = filteredStylists.findIndex((item) => item.id === stylist.id);

    if (index === -1) {
      setActiveFilter('All Specialists');
      setActiveStylistId(stylist.id);
      return;
    }

    setActiveStylistId(stylist.id);
    swiperRef.current?.slideToLoop(index);
  }

  return (
    <main className="relative isolate min-h-screen overflow-x-clip px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <img 
        src="/images/leaf-down.png"
        alt=""
        className="pointer-events-none absolute left-0 top-10 -z-10 opacity-30 hidden w-44 sm:block lg:w-60"
      />
      <img
        src="/images/leaf-up.png"
        alt=""
        className="pointer-events-none absolute right-0 bottom-10 -z-10 hidden w-48 md:block lg:w-64"
      />

      <div className="mx-auto max-w-7xl pb-24">
        <nav aria-label="Breadcrumb" className="mb-9">
          <ol className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-[#C81D77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-[#C81D77]/65" />
            </li>
            <li aria-current="page" className="text-neutral-800">
              Our Team
            </li>
          </ol>
        </nav>

        <header className="mb-10 flex items-start gap-4 sm:mb-14 sm:gap-6">
          <span
            aria-hidden="true"
            className="mt-1 h-20 w-1 shrink-0 rounded-full bg-[#C81D77] sm:h-24"
          />
          <div>
            <p className="mb-3 font-logo-sub text-[10px] font-bold uppercase tracking-[0.22em] text-[#C81D77] sm:text-xs">
              The people behind your glow
            </p>
            <h1 className="text-3xl font-semibold uppercase leading-tight tracking-tight text-[#221F20] sm:text-4xl lg:text-5xl">
              Meet our
              <span className="block text-[#C81D77]">Beauty specialists</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-600 sm:text-base">
              Dedicated hair stylists, nail artists, hammam therapists, and
              beauty technicians in Abu Dhabi.
            </p>
          </div>
        </header>

        <div
          aria-label="Filter specialists by specialty"
          className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2 sm:mb-10 sm:flex-wrap"
        >
          {SPECIALTY_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;

            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => selectFilter(filter)}
                className={`relative shrink-0 overflow-hidden rounded-full border px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.1em] transition-colors sm:px-5 sm:text-xs ${
                  isActive
                    ? 'border-[#C81D77] text-white'
                    : 'border-[#C81D77]/15 bg-white/70 text-neutral-600 backdrop-blur-md hover:border-[#C81D77]/40 hover:text-[#C81D77]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="teamFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#C81D77]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        <section aria-label="Our specialists">
          <div className="hidden gap-x-6 gap-y-20 pt-8 md:grid md:grid-cols-2 lg:grid-cols-4 lg:gap-y-12">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredStylists.map((stylist, index) => (
                <SpecialistCard
                  key={stylist.id}
                  stylist={stylist}
                  index={index}
                />
              ))}
            </AnimatePresence>
          </div>

          <div className="block pb-12 md:hidden">
            <Swiper
              key={activeFilter}
              modules={[EffectCards]}
              effect="cards"
              grabCursor={true}
              loop={true}
              cardsEffect={{
                perSlideRotate: 4,
                perSlideOffset: 8,
                slideShadows: false,
              }}
              initialSlide={activeIndex}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => {
                const stylist =
                  filteredStylists[swiper.realIndex % filteredStylists.length];
                if (stylist) setActiveStylistId(stylist.id);
              }}
              className="mx-auto w-[min(78vw,300px)] overflow-visible"
            >
              {mobileSlides.map((stylist, index) => (
                <SwiperSlide
                  key={`${stylist.id}-${index}`}
                  className="overflow-hidden rounded-3xl"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#FCE7F0] shadow-xl">
                    <Image
                      src={stylist.image}
                      alt={`${stylist.name}, ${stylist.role}`}
                      fill
                      sizes="(max-width: 768px) 78vw, 300px"
                      className="object-cover object-top"
                    />
                    <span className="absolute bottom-4 left-4 rounded-full border border-white/65 bg-white/85 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-neutral-700 shadow-sm backdrop-blur-md">
                      {stylist.role}
                    </span>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeStylist.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="mx-auto mt-7 max-w-sm text-center"
              >
                <p className="text-2xl font-bold uppercase tracking-wide text-neutral-900">
                  {activeStylist.name}
                </p>
                {/* <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#C81D77]">
                  {activeStylist.role}
                </p> */}
                <p className="mt-3 text-sm leading-6 text-neutral-600">
                  {activeStylist.bio}
                </p>
                <p className="mt-4 text-xs font-bold tracking-[0.12em] text-neutral-500 tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredStylists.length).padStart(2, '0')}
                </p>
                <div className="mt-4 flex items-center justify-center gap-5">
                  <button
                    type="button"
                    onClick={() => swiperRef.current?.slidePrev()}
                    aria-label="Previous specialist"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C81D77]/25 bg-white text-[#C81D77] transition-colors hover:bg-[#FCE7F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
                  >
                    <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => swiperRef.current?.slideNext()}
                    aria-label="Next specialist"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C81D77]/25 bg-white text-[#C81D77] transition-colors hover:bg-[#FCE7F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
                  >
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
                <a
                  href={bookingHref(activeStylist)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#C81D77] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#a81764] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
                >
                  Book with {activeStylist.name.toUpperCase()} on WhatsApp
                </a>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 rounded-3xl border border-[#C81D77]/10 bg-white/70 p-3 backdrop-blur-lg">
              <p className="mb-3 px-1 text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                Quick-select a specialist
              </p>
              <div className="grid grid-cols-4 gap-2">
                {STYLISTS.map((stylist) => (
                  <button
                    key={stylist.id}
                    type="button"
                    aria-label={`Select ${stylist.name}`}
                    aria-pressed={activeStylistId === stylist.id}
                    onClick={() => selectStylist(stylist)}
                    className="flex min-w-0 flex-col items-center gap-1.5 rounded-2xl px-1 py-2 transition-colors hover:bg-[#FCE7F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
                  >
                    <span
                      className={`relative h-12 w-12 overflow-hidden rounded-full border-2 ${
                        activeStylistId === stylist.id
                          ? 'border-[#C81D77]'
                          : 'border-white'
                      }`}
                    >
                      <Image
                        src={stylist.image}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover object-top"
                      />
                    </span>
                    <span className="max-w-full truncate text-[9px] font-bold uppercase tracking-wide text-neutral-700">
                      {stylist.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <motion.aside
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative isolate mt-2 overflow-hidden rounded-[2rem] border border-[#C81D77]/15 bg-gradient-to-br from-white via-[#FCE7F0]/90 to-[#F7DCE2] p-5 shadow-[0_18px_48px_rgba(190,64,142,0.12)] backdrop-blur-xl sm:mt-10 sm:p-8 lg:p-9"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 z-0 hidden h-64 w-64 rounded-full border border-[#C81D77]/10 sm:block"
          >
            <span className="absolute inset-6 rounded-full border border-dashed border-[#C81D77]/10" />
            <span className="absolute inset-12 rounded-full border border-[#C81D77]/10" />
          </div>
          <div className="relative grid gap-7 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C81D77]/15 bg-white/75 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#C81D77] shadow-sm sm:text-[10px]">
                <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                The TRENZA difference
              </span>
              <h2 className="mt-4 text-2xl font-semibold uppercase leading-tight tracking-tight text-[#221F20] sm:text-3xl">
                Your comfort comes first
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-600">
                Thoughtful beauty care in a private, welcoming space, right in
                the heart of Abu Dhabi.
              </p>

              <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                {SALON_PROMISES.map(({ label, Icon }) => (
                  <li
                    key={label}
                    className="flex min-h-16 items-center gap-2.5 rounded-2xl border border-white/80 bg-white/70 p-3 shadow-sm backdrop-blur-md"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C81D77]/10 text-[#C81D77]">
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span className="text-[9px] font-bold uppercase leading-4 tracking-[0.08em] text-neutral-700 sm:text-[10px]">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="https://wa.me/971566019488?text=Hello%20TRENZA%20Beauty%20Center%20Salon%20and%20Henna%20Lounge%2C%20I%20would%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#C81D77] px-6 py-3 text-center text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_10px_22px_rgba(200,29,119,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#a81764] hover:shadow-[0_14px_26px_rgba(200,29,119,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77] sm:text-xs lg:self-center"
            >
              Book an appointment
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.aside>
      </div>

      <SocialConnectSection />
    </main>
  );
}
