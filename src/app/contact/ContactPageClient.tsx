'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import SocialProofSection from '@/components/sections/SocialConnectSection';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CarFront,
  Check,
  ChevronRight,
  Clock3,
  Copy,
  CreditCard,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6';

const PHONE_DISPLAY = '+971 56 601 9488';
const PHONE_NUMBER = '971566019488';
const EMAIL = 'trenza.ladies@gmail.com';
const ADDRESS =
  'Taghreed Tower, Airport Rd, Al Nahyan Zone 1 (Beside Al Wahda Mall)';
const HOURS = 'Daily: 10:00 AM – 10:00 PM';
const MAPS_URL = 'https://maps.app.goo.gl/ozMSojsVfcPnrMMr8';
const MAP_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d560.7655446281547!2d54.371806636665774!3d24.469634705863864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e671cadcfcc8d%3A0x6fa70d84147aa463!2sTrenza%20Beauty%20Center%20Salon%20and%20Henna%20Lounge!5e1!3m2!1sen!2s!4v1797946135492!5m2!1sen!2s';

const INQUIRY_TYPES = [
  'Salon Appointment',
  'Home Service (Nails & Massage)',
  'Bridal / Henna Package',
  'Price & Offer Question',
];

const ARRIVAL_DETAILS = [
  { label: 'Beside Al Wahda Mall', Icon: MapPin },
  { label: 'Free & Garage Parking Available', Icon: CarFront },
  { label: 'Tabby & Tamara Accepted', Icon: CreditCard },
  { label: 'Instagram: @trenza.officials', Icon: FaInstagram },
];

function BotanicalMark({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 260"
      fill="none"
      className={className}
    >
      <path
        d="M92 250C88 198 88 146 99 97C107 61 124 31 156 8M94 181C68 161 45 132 38 101C35 82 40 62 54 46C75 68 87 90 91 115M99 130C123 117 141 98 148 72C152 56 148 39 138 24C119 42 106 64 101 89M89 220C65 207 47 190 36 168C28 151 29 132 38 116C57 132 74 152 85 176"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 101C56 103 75 110 91 125M148 72C132 77 115 89 101 105M37 168C54 171 72 182 84 195"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  detail,
}: {
  eyebrow: string;
  title: string;
  detail?: string;
}) {
  return (
    <div className="mb-6 flex items-start gap-3">
      <span
        aria-hidden="true"
        className="mt-1 h-10 w-1 shrink-0 rounded-full bg-[#C81D77]"
      />
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C81D77]">
          {eyebrow}
        </p>
        <h2 className="mt-1 text-2xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-3xl">
          {title}
        </h2>
        {detail && (
          <p className="mt-2 max-w-xl text-sm leading-6 text-neutral-600">
            {detail}
          </p>
        )}
      </div>
    </div>
  );
}

export default function ContactPageClient() {
  const [copyState, setCopyState] = useState<'copied' | 'error' | null>(null);
  const [isMapInteractive, setIsMapInteractive] = useState(false);
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      setCopyState('copied');
    } catch (error) {
      console.error('Unable to copy the salon address', error);
      setCopyState('error');
    }
  };

  const handleInquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const phone = String(formData.get('phone') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const whatsappMessage = [
      'Hello TRENZA Beauty Center Salon and Henna Lounge,',
      '',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Inquiry: ${inquiryType}`,
      `Message: ${message}`,
    ].join('\n');

    window.open(
      `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <main className="relative isolate min-h-screen overflow-x-clip">
      <img
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute top-14 -left-6 w-28 md:w-36 lg:w-74 h-auto opacity-34 z-0"
      />
      <img
        src="/images/leaf-up.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute bottom-14 -right-6 w-28 md:w-36 lg:w-74 h-auto opacity-34 z-0"
      />

      <div className="relative mx-auto max-w-7xl pb-14 pt-8 sm:pb-20 ">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-xs font-medium text-neutral-500"
        >
          <Link className="transition-colors hover:text-[#C81D77]" href="/">
            Home
          </Link>
          <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
          <span aria-current="page" className="text-neutral-800">
            Contact Us
          </span>
        </nav>

        <header className="mb-9 max-w-4xl sm:mb-12">
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="mt-1 h-14 w-1.5 shrink-0 rounded-full bg-[#C81D77] sm:h-[4.5rem]"
            />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-neutral-500 sm:text-xs">
                TRENZA Beauty Center · Abu Dhabi
              </p>
              <h1 className="mt-3 text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.045em] text-neutral-900 sm:text-6xl lg:text-7xl">
                Visit our
                <span className="mt-1 block text-[#C81D77]">
                  Abu Dhabi studio
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-neutral-600 sm:text-base">
                Book an appointment, ask about bridal or home services, or visit
                us beside Al Wahda Mall.
              </p>
            </div>
          </div>
        </header>

        <section
          aria-label="Quick contact options"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <motion.a
            href={`https://wa.me/${PHONE_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.45, delay: 0 }}
            className="group relative overflow-hidden rounded-tl-4xl rounded-br-4xl pink-shadow border border-[#C81D77]/15 bg-white/80 p-5 backdrop-blur-xl transition-shadow hover:shadow-[0_18px_40px_rgba(80,24,52,0.12)]"
          >
            <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#FCE7F0] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#C81D77]">
              <span className="h-2 w-2 rounded-full bg-[#C81D77]" />
              Instant Reply
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C81D77] text-white shadow-md shadow-[#C81D77]/20">
              <FaWhatsapp className="h-5 w-5" />
            </span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-neutral-500">
              WhatsApp Direct
            </p>
            <p className="mt-1 text-lg font-bold text-neutral-900">
              {PHONE_DISPLAY}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#C81D77]">
              Start a chat
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </motion.a>

          <motion.a
            href="tel:+971566019488"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="group rounded-tl-4xl rounded-br-4xl pink-shadow border border-[#C81D77]/15 bg-white/80 p-5 backdrop-blur-xl transition-shadow hover:shadow-[0_18px_40px_rgba(80,24,52,0.12)]"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FCE7F0] text-[#C81D77]">
              <Phone className="h-5 w-5" />
            </span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-neutral-500">
              Call Salon
            </p>
            <p className="mt-1 text-lg font-bold text-neutral-900">
              {PHONE_DISPLAY}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#C81D77]">
              Call our team
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </motion.a>

          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="rounded-tl-4xl rounded-br-4xl pink-shadow border border-[#C81D77]/15 bg-white/80 p-5 backdrop-blur-xl"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FCE7F0] text-[#C81D77]">
              <MapPin className="h-5 w-5" />
            </span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-neutral-500">
              Location &amp; Parking
            </p>
            <p className="mt-1 min-h-12 text-sm font-semibold leading-6 text-neutral-900">
              {ADDRESS}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void handleCopyAddress()}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C81D77]/25 bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#C81D77] transition-colors hover:bg-[#FCE7F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
              >
                {copyState === 'copied' ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copyState === 'copied' ? 'Copied!' : 'Copy Address'}
              </button>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-neutral-600 hover:text-[#C81D77]"
              >
                Directions
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
            {copyState === 'error' && (
              <p role="status" className="mt-2 text-xs text-red-700">
                Unable to copy the address. Please select and copy it manually.
              </p>
            )}
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="rounded-tl-4xl rounded-br-4xl pink-shadow border border-[#C81D77]/15 bg-white/80 p-5 backdrop-blur-xl"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FCE7F0] text-[#C81D77]">
              <Clock3 className="h-5 w-5" />
            </span>
            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
              Opening Hours &amp; Email
            </p>
            <p className="mt-1 text-sm font-bold text-neutral-900">{HOURS}</p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-4 inline-flex max-w-full items-center gap-2 break-all text-sm font-semibold text-[#C81D77] transition-colors hover:text-[#a81764]"
            >
              <Mail className="h-4 w-4 shrink-0" />
              {EMAIL}
            </a>
          </motion.article>
        </section>

        <section className="mt-12 grid grid-cols-1 items-start gap-8 lg:mt-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="border border-[#C81D77]/15 p-6 rounded-tl-4xl rounded-br-4xl pink-shadow backdrop-blur-xl md:p-8">
              <SectionHeading
                eyebrow="Instant WhatsApp message"
                title="How can we help?"
                detail="Share a few details and we’ll help you plan your visit or service."
              />
              <form className="space-y-4" onSubmit={handleInquirySubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold text-neutral-700">
                      Name
                    </span>
                    <input
                      required
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#C81D77]/20 px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-[#C81D77] focus:ring-2 focus:ring-[#C81D77]/15"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold text-neutral-700">
                      Phone number
                    </span>
                    <input
                      required
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+971 ..."
                      className="w-full rounded-xl border border-[#C81D77]/20 px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-[#C81D77] focus:ring-2 focus:ring-[#C81D77]/15"
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold text-neutral-700">
                    Inquiry type
                  </span>
                  <select
                    value={inquiryType}
                    onChange={(event) => setInquiryType(event.target.value)}
                    className="w-full rounded-xl border border-[#C81D77]/20 px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-[#C81D77] focus:ring-2 focus:ring-[#C81D77]/15"
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold text-neutral-700">
                    Message
                  </span>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder="Tell us what you’re looking for..."
                    className="w-full resize-y rounded-xl border border-[#C81D77]/20 px-4 py-3 text-sm leading-6 text-neutral-900 outline-none transition focus:border-[#C81D77] focus:ring-2 focus:ring-[#C81D77]/15"
                  />
                </label>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C81D77] px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg shadow-[#C81D77]/20 transition-all hover:-translate-y-0.5 hover:bg-[#a81764] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
                >
                  <FaWhatsapp className="h-5 w-5" />
                  Send via WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </button>
                <p className="text-center text-xs leading-5 text-neutral-700">
                  Your message opens in WhatsApp so you can review it before
                  sending.
                </p>
              </form>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Find the salon"
              title="Come visit us"
              detail="We’re on Airport Road in Taghreed Tower, right beside Al Wahda Mall."
            />
            <div className="rounded-3xl border border-[#C81D77]/15 bg-white/80 p-3 shadow-[0_20px_50px_rgba(80,24,52,0.10)] backdrop-blur-xl sm:p-4">
              <div className="relative min-h-[360px] overflow-hidden rounded-2xl border border-[#C81D77]/15 bg-[#FCE7F0]">
                <iframe
                  title="Trenza Beauty Center Salon and Henna Lounge on Google Maps"
                  src={MAP_EMBED_SRC}
                  className={`absolute inset-0 h-full w-full border-0 ${
                    isMapInteractive
                      ? 'pointer-events-auto'
                      : 'pointer-events-none'
                  }`}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <AnimatePresence>
                  {!isMapInteractive && (
                    <motion.button
                      type="button"
                      onClick={() => setIsMapInteractive(true)}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/80 bg-white/95 px-5 py-3 text-xs font-bold text-neutral-800 shadow-xl backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
                    >
                      <MapPin className="h-4 w-4 text-[#C81D77]" />
                      Tap map to explore
                    </motion.button>
                  )}
                </AnimatePresence>
                {isMapInteractive && (
                  <button
                    type="button"
                    onClick={() => setIsMapInteractive(false)}
                    className="absolute left-3 top-3 rounded-full border border-white/80 bg-white/95 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-neutral-700 shadow-lg backdrop-blur-md"
                  >
                    Lock map
                  </button>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/10 to-transparent" />
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ARRIVAL_DETAILS.map(({ label, Icon }) => (
                  <div
                    key={label}
                    className="flex min-h-11 items-center gap-2.5 rounded-xl border border-[#C81D77]/10 bg-white/75 px-3 py-2.5 text-xs font-semibold text-neutral-700 backdrop-blur-md"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#C81D77]" />
                    {label === 'Instagram: @trenza.officials' ? (
                      <a
                        href="https://www.instagram.com/trenza.officials/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#C81D77]"
                      >
                        {label}
                      </a>
                    ) : (
                      <span>{label}</span>
                    )}
                  </div>
                ))}
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C81D77]/35 bg-white/80 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#C81D77] transition-all hover:-translate-y-0.5 hover:bg-[#FCE7F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81D77]"
              >
                <Navigation className="h-4 w-4" />
                Open in Google Maps
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <SocialProofSection />

      </div>
    </main>
  );
}
