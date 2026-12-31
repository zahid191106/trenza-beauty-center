'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Home, Scissors, ShieldCheck } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import TeamSection from '@/components/sections/TeamSection';
import { getWhatsAppBookingUrl } from '@/data/salonData';
import SocialConnectSection from '@/components/sections/SocialConnectSection';

const VALUES = [
  {
    number: '01.',
    title: 'HOSPITAL-GRADE HYGIENE',
    description:
      'Single-use kits, medical-grade sterilization, and fresh linens for every client.',
    Icon: ShieldCheck,
  },
  {
    number: '02.',
    title: 'MASTER SPECIALISTS',
    description:
      'Dedicated experts in Moroccan bath, balayage, Korean scalp care, nails, and henna artistry.',
    Icon: Scissors,
  },
  {
    number: '03.',
    title: 'LADIES-ONLY PRIVACY',
    description:
      'Private treatment rooms and a tranquil pink-and-gold lounge designed exclusively for women.',
    Icon: Heart,
  },
  {
    number: '04.',
    title: 'SALON & HOME FLEXIBILITY',
    description:
      'Visit our Taghreed Tower studio beside Al Wahda Mall or book nail and massage care at home.',
    Icon: Home,
  },
];

const HIGHLIGHTS = [
  {
    value: '4.4 ★',
    label: 'Verified Google Rating',
    detail: '74+ reviews',
  },
  {
    value: '12+',
    label: 'Signature Rituals',
    detail: 'Hair, nail & spa',
  },
  {
    value: '100%',
    label: 'Ladies-Only',
    detail: 'Private suites',
  },
  {
    value: 'Tabby & Tamara',
    label: 'Flexible payments',
    detail: '4 interest-free payments',
  },
];

function SalonShowcase() {
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <motion.div
      ref={imageRef}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-tl-4xl rounded-br-4xl pink-shadow"
    >
      <div className="relative aspect-4/3 overflow-hidden sm:aspect-5/4">
        <motion.div style={{ y: imageY }} className="absolute inset-[-5%]">
          <Image
            src="/images/shop-1.webp"
            alt="A welcoming interior at TRENZA Beauty Center"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-t from-neutral-950/45 via-transparent to-transparent" />
      </div>
      <div className="absolute bottom-4 left-4 rounded-2xl border border-white/60 bg-white/80 px-4 py-3 shadow-lg backdrop-blur-xl sm:bottom-6 sm:left-6">
        <p className="text-xs font-bold uppercase tracking-[0.13em] text-dark-pink">
          Ladies-Only Sanctuary
        </p>
      </div>
      <div className="absolute right-4 top-4 rounded-2xl border border-white/60 bg-white/80 px-4 py-3 shadow-lg backdrop-blur-xl sm:right-6 sm:top-6">
        <p className="text-xs font-bold uppercase tracking-widest text-neutral-800">
          Tabby & Tamara Accepted
        </p>
      </div>
    </motion.div>
  );
}

export default function AboutUsContent() {
  const bookingUrl = getWhatsAppBookingUrl({
    service: 'Appointment at TRENZA Beauty Center',
  });

  return (
    <main className="relative isolate overflow-x-clip">
      <Image
        src="/images/leaf-up.svg"
        alt=""
        aria-hidden="true"
        width={270}
        height={270}
        className="pointer-events-none absolute -left-28 top-24 -z-10 opacity-[0.08]"
      />
      <Image
        src="/images/leaf-up.svg"
        alt=""
        aria-hidden="true"
        width={320}
        height={320}
        className="pointer-events-none absolute -right-36 top-184 -z-10 rotate-180 opacity-[0.07]"
      />

      {/* Header section */}
      <section className="px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-9 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-500"
          >
            <Link href="/" className="transition-colors hover:text-dark-pink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-dark-pink">
              About Us
            </span>
          </nav>

          <div className="flex items-start gap-4 sm:gap-6">
            <span
              aria-hidden="true"
              className="mt-1 h-20 w-1 shrink-0 rounded-full bg-dark-pink sm:h-24"
            />
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-neutral-500 sm:text-base">
                Our place, our philosophy
              </p>
              <h1 className="mt-3 text-4xl font-semibold uppercase leading-[1.05] tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl">
                The <span className="text-dark-pink">TRENZA Story</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">
                A calm, ladies-only beauty and wellness sanctuary in the heart
                of Abu Dhabi.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:mt-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SalonShowcase />
            </div>

            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
              className="rounded-tl-4xl rounded-br-4xl border border-dark-pink/15 p-6 shadow-pink-shadow backdrop-blur-xl md:p-8 lg:col-span-6"
            >
              <p className="text-sm font-bold uppercase tracking-widest text-dark-pink">
                Beauty with intention
              </p>
              <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-neutral-900 sm:text-3xl">
                One sanctuary.
                <span className="block text-dark-pink">
                  Many ways to feel renewed.
                </span>
              </h2>
              <p className="mt-4 text-sm leading-7 text-neutral-600 sm:text-base">
                TRENZA brings together beauty traditions and modern expertise
                in a welcoming, ladies-only space. Our holistic approach
                blends restorative Korean head spa therapies and Moroccan
                hammam traditions with precision hair coloring, thoughtful
                nail artistry, and henna.
              </p>
              <p className="mt-4 text-sm leading-7 text-neutral-600 sm:text-base">
                Whether you visit our studio in Taghreed Tower or arrange
                selected beauty and wellness services at home in Abu Dhabi,
                every experience is shaped around your comfort, your time, and
                the care you deserve.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Hair & color', 'Korean head spa', 'Moroccan hammam', 'Nail artistry', 'Henna'].map(
                  (service) => (
                    <span
                      key={service}
                      className="rounded-full border border-dark-pink bg-dark-pink px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      {service}
                    </span>
                  )
                )}
              </div>
              <div className="w-full mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={getWhatsAppBookingUrl({ service: 'Salon Consultation' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-dark-pink hover:bg-dark-pink-hover text-white text-xs font-bold tracking-[0.12em] uppercase px-7 py-2 rounded-tl-[18px] rounded-br-[18px] rounded-tr-sm rounded-bl-sm transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  BOOK ON WHATSAPP
                </a>
  
                <a
                  href="/services"
                  className="inline-flex items-center justify-center border border-pink-color/60 hover:border-dark-pink text-neutral-800 hover:text-dark-pink text-xs font-bold tracking-[0.12em] uppercase px-6 py-2 rounded-tl-[18px] rounded-br-[18px] rounded-tr-sm rounded-bl-sm transition-colors"
                >
                  EXPLORE SERVICES
                </a>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/*  What Defines Us */}
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-4">
            <span aria-hidden="true" className="h-12 w-1 rounded-full bg-dark-pink" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-dark-pink">
                Our promise to you
              </p>
              <h2 className="mt-1 text-2xl font-semibold uppercase tracking-tight text-neutral-900 sm:text-3xl">
                What <span className="text-dark-pink">Defines Us</span>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ number, title, description, Icon }, index) => (
              <motion.article
                key={number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                  ease: 'easeOut',
                }}
                className="group rounded-tl-4xl rounded-br-4xl border border-dark-pink/15 p-6 pink-shadow backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/95 hover:shadow-[0_18px_40px_rgba(124,48,88,0.12)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-base font-bold tracking-[0.12em] text-dark-pink">
                    {number}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-dark-pink/10 text-dark-pink transition-colors group-hover:bg-dark-pink group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-6 text-sm font-bold leading-6 tracking-[0.07em] text-neutral-900">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-neutral-600">
                  {description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 rounded-tl-4xl rounded-br-4xl border border-dark-pink/15  p-5 pink-shadow backdrop-blur-md sm:grid-cols-2 sm:p-7 lg:grid-cols-4 lg:gap-3">
          {HIGHLIGHTS.map((highlight, index) => (
            <motion.div
              key={highlight.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="text-center"
            >
              <p className="text-xl font-bold tracking-tight text-dark-pink sm:text-2xl">
                {highlight.value}
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-widest text-neutral-800">
                {highlight.label}
              </p>
              <p className="mt-1 text-xs text-neutral-500">{highlight.detail}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <TeamSection />
      <SocialConnectSection />

      <section className="px-4 pb-16 pt-6 sm:px-6 sm:pb-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-tl-4xl rounded-br-4xl border border-dark-pink/15 bg-white/90 p-6 shadow-md backdrop-blur-xl sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full border border-dark-pink/10"
          />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-widest text-dark-pink">
              Visit our Abu Dhabi studio
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900">
              Your moment of care awaits.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-600">
              Airport Road, Al Nahyan, Zone 1, Taghreed Tower, beside Al Wahda
              Mall, Abu Dhabi
            </p>
            <p className="mt-2 text-sm font-semibold text-neutral-800">
              Daily: 10:00 AM – 10:00 PM
            </p>
          </div>
          <div className="relative mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-dark-pink px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#a91864]"
            >
              Book on WhatsApp
            </a>
            <Link
              href="/services"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-dark-pink/50 bg-white/70 px-6 py-3 text-xs font-bold uppercase tracking-widest text-dark-pink transition-colors hover:border-dark-pink hover:bg-[#fff6fa]"
            >
              Explore services
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
