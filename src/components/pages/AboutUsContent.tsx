'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Clock,
  Heart,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import {
  ABOUT_TRENZA,
  CONTACT_DETAILS,
  getWhatsAppBookingUrl,
  SALON_SERVICES,
} from '@/data/salonData';

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

const VALUES = [
  {
    Icon: Sparkles,
    title: 'Personalized beauty',
    text: 'Every appointment begins with your goals, your style, and your comfort.',
  },
  {
    Icon: ShieldCheck,
    title: 'Clean, considered care',
    text: 'A calm setting with careful preparation, professional products, and hygienic practice.',
  },
  {
    Icon: Heart,
    title: 'Warm, attentive service',
    text: 'Clear guidance and thoughtful care from consultation to your finishing touch.',
  },
];

const SERVICES = [
  'Hair treatments & coloring',
  'Japanese headspa',
  'Nails & nail art',
  'EYEBROWS (MICRO-SHADING)',
  'Facials & skincare',
  'Moroccan bath & massage',
];

export default function AboutUsContent() {
  const bookingUrl = getWhatsAppBookingUrl({
    service: 'Appointment from About Us Page',
  });

  return (
    <main className="overflow-x-clip">
      <section className="relative px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-105 bg-linear-to-b from-light-color/80 to-transparent" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          <Reveal className="order-2 lg:order-1">
            <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-dark-pink">
              <span className="h-px w-9 bg-dark-pink" />
              About Trenza
            </p>
            <h1 className="max-w-xl text-4xl font-semibold leading-[1.05] tracking-tight text-neutral-900 sm:text-5xl lg:text-[64px]">
              Beauty that feels
              <span className="block font-logo text-dark-pink">personal.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-neutral-600">
              A serene beauty destination in Abu Dhabi for polished hair,
              expressive nails, effortless lashes, restorative facials, and
              wellness rituals designed around you.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-dark-pink px-6 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_12px_30px_rgba(201,65,140,0.22)] transition-all hover:-translate-y-0.5 hover:bg-dark-pink-hover"
              >
                <FaWhatsapp className="h-4 w-4" />
                Book on WhatsApp
              </a>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-pink-color/70  px-6 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-dark-pink transition-all hover:-translate-y-0.5 hover:border-dark-pink"
              >
                Explore services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-pink-color/35 pt-5 text-sm font-semibold text-neutral-600">
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-dark-pink text-dark-pink" />
                4.4 Google rating
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-dark-pink" />
                {CONTACT_DETAILS.hours}
              </span>
            </div>
          </Reveal>

          <Reveal delay={120} className="order-1 lg:order-2">
            <div className="relative mx-auto max-w-145">
              <div className="relative aspect-4/5 overflow-hidden rounded-t-[120px] rounded-b-[28px] border-10 border-light-color bg-light-color shadow-[0_24px_60px_rgba(111,51,82,0.16)] sm:rounded-t-[170px]">
                <Image
                  src={ABOUT_TRENZA.image}
                  alt={ABOUT_TRENZA.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 44vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-neutral-950/35 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-6 left-0 max-w-57.5 rounded-2xl border border-white/70 /95 p-4 shadow-xl backdrop-blur-md sm:-left-7 sm:p-5">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-dark-pink">
                  Find us
                </p>
                <p className="mt-1.5 text-sm font-bold leading-snug text-neutral-900">
                  Taghreed Tower
                </p>
                <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                  Beside Al Wahda Mall
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="grid grid-cols-[1fr_0.72fr] items-end gap-3 sm:gap-5">
              <div className="relative aspect-4/5 overflow-hidden rounded-tl-[60px] rounded-br-[40px]">
                <Image
                  src="/images/shop-1.webp"
                  alt="TRENZA beauty salon interior"
                  fill
                  sizes="(max-width: 1024px) 58vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-3/4 overflow-hidden rounded-tr-[40px] rounded-bl-[50px] border-6 border-light-color/70">
                <Image
                  src="/images/shop-2.webp"
                  alt="TRENZA salon experience"
                  fill
                  sizes="(max-width: 1024px) 38vw, 22vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-dark-pink">
              Our approach
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-tight text-neutral-900 sm:text-4xl">
              More than a salon visit.
              <span className="block text-dark-pink">A moment for yourself.</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-neutral-600 sm:text-base">
              We created TRENZA as a welcoming place to slow down, refresh, and
              leave feeling confident. From a precise cut or fresh color to a
              complete spa ritual, our team listens first and recommends only
              what suits you.
            </p>

            <div className="mt-7 grid gap-5 sm:gap-3 sm:grid-cols-3">
              {[
                { value: `${SALON_SERVICES.length}`, label: 'Service options' },
                { value: 'Daily', label: 'Open 7 days' },
                { value: 'WhatsApp', label: 'Easy booking' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="border-l-2 border-pink-color/70 pl-4"
                >
                  <p className="text-lg font-bold text-neutral-900 sm:text-xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-light-color/35 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-col justify-between gap-5">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-dark-pink">
                The Trenza experience
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
                Care in every detail
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-neutral-600">
              Beautiful results come from the right combination of skill,
              conversation, comfort, and craft.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-px overflow-hidden rounded-[28px] border border-pink-color/40 bg-pink-color/30 md:grid-cols-3">
            {VALUES.map(({ Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 90}>
                <article className="h-full  p-7 sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-dark-pink text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-neutral-900">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-neutral-600">
                    {text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal className="mx-auto max-w-7xl">
          <div className="grid overflow-hidden rounded-tl-[48px] rounded-br-[48px] border border-pink-color/45  shadow-[0_18px_50px_rgba(111,51,82,0.10)] lg:grid-cols-[0.72fr_1.28fr]">
            <div className="relative hidden min-h-95 lg:block">
              <Image
                src="/images/shop-3.webp"
                alt="Beauty services at TRENZA"
                fill
                sizes="32vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-r from-transparent to-dark-pink/10" />
            </div>

            <div className="p-7 sm:p-10 lg:p-12">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-dark-pink">
                Explore our menu
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
                Beauty and wellness,
                <span className="block text-dark-pink">all under one roof.</span>
              </h2>

              <div className="mt-7 grid gap-1 sm:grid-cols-2">
                {SERVICES.map((service) => (
                  <div
                    key={service}
                    className="flex items-center gap-3 rounded-xl bg-light-color/35 px-4 py-3 text-sm font-semibold text-neutral-700"
                  >
                    <Check className="h-4 w-4 shrink-0 text-dark-pink" />
                    {service}
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-dark-pink px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-dark-pink-hover"
                >
                  View all services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="flex items-center gap-2 text-xs font-semibold text-neutral-600">
                  <MapPin className="h-4 w-4 text-dark-pink" />
                  Airport Road, Abu Dhabi
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-tl-[52px] rounded-br-[52px] bg-dark-pink px-6 py-12 text-center text-white sm:px-10 sm:py-14">
          <div
            aria-hidden="true"
            className="absolute -left-16 -top-20 h-64 w-64 rounded-full border border-white/15"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full border border-white/15"
          />

          <div className="relative">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-white/75">
              Your next appointment
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Make time to feel beautifully yourself.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/85">
              Choose your service or ask our team for guidance. We will help you
              find a comfortable time at TRENZA.
            </p>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-green-700 hover:bg-green-800  px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition-all hover:-translate-y-0.5"
            >
              <FaWhatsapp className="h-5 w-5" />
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
