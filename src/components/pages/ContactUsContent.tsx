'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ArrowUpRight,
} from 'lucide-react';
import {
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
} from 'react-icons/fa6';
import {
  CONTACT_DETAILS,
  getWhatsAppBookingUrl,
  SALON_INFO,
} from '@/data/salonData';

const MAP_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d560.7655446281547!2d54.371806636665774!3d24.469634705863864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e671cadcfcc8d%3A0x6fa70d84147aa463!2sTrenza%20Beauty%20Center%20Salon%20and%20Henna%20Lounge!5e1!3m2!1sen!2s!4v1797946135492!5m2!1sen!2s';
const MAPS_DIRECTIONS_URL =
  'https://maps.app.goo.gl/DGYNNcRqmsj8sSeX9?g_st=iw';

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
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

const SOCIAL_LINKS = [
  { label: 'Facebook', href: CONTACT_DETAILS.facebookUrl, Icon: FaFacebook },
  { label: 'Instagram', href: CONTACT_DETAILS.instagramUrl, Icon: FaInstagram },
  { label: 'TikTok', href: CONTACT_DETAILS.tiktokUrl, Icon: FaTiktok },
];

export default function ContactUsContent() {
  const [copyStatus, setCopyStatus] = useState<'copied' | 'error' | null>(null);
  const [isMapInteractive, setIsMapInteractive] = useState(false);
  const copyFeedbackTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const whatsappUrl = getWhatsAppBookingUrl({
    service: 'Appointment from Contact Us Page',
  });

  useEffect(
    () => () => {
      if (copyFeedbackTimeout.current) {
        clearTimeout(copyFeedbackTimeout.current);
      }
    },
    []
  );

  const handleCopyAddress = async () => {
    if (copyFeedbackTimeout.current) {
      clearTimeout(copyFeedbackTimeout.current);
    }

    try {
      await navigator.clipboard.writeText(SALON_INFO.address);
      setCopyStatus('copied');
    } catch (error) {
      console.error('Unable to copy the salon address', error);
      setCopyStatus('error');
    }

    copyFeedbackTimeout.current = setTimeout(() => setCopyStatus(null), 1800);
  };

  const phoneHref = `tel:${CONTACT_DETAILS.phoneDisplay.replace(/[^\d+]/g, '')}`;

  return (
    <main className="overflow-x-clip">
      <section className="relative px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        />

        <div className="relative mx-auto max-w-7xl">
          <Reveal className="grid items-end gap-8 border-b border-pink-color/35 pb-10 lg:grid-cols-[1fr_420px] lg:pb-14">
            <div>
              <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-dark-pink">
                <span className="h-px w-10 bg-dark-pink" />
                Get in touch
              </p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-tight text-neutral-900 sm:text-6xl lg:text-[78px]">
                Let&apos;s plan your
                <span className="block text-dark-pink">next appointment.</span>
              </h1>
            </div>

            <div className="lg:pb-2">
              <p className="max-w-md text-base leading-8 text-neutral-600">
                Contact our team by WhatsApp, phone, or email. We are happy to
                help you choose a service and find a comfortable time.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit TRENZA on ${label}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-pink-color/50 bg-white text-dark-pink shadow-sm transition-all hover:-translate-y-1 hover:bg-dark-pink hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid overflow-hidden rounded-[32px] border border-pink-color/40 bg-[#fffafa] shadow-[0_20px_60px_rgba(111,51,82,0.10)] lg:grid-cols-[1fr_1.15fr]">
            <Reveal className="p-6 sm:p-8 lg:p-10">
              <div className="flex items-center justify-between border-b border-pink-color/25 pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-dark-pink">
                    Direct contact
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-neutral-900">
                    Talk to TRENZA
                  </h2>
                </div>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-dark-pink text-white">
                  <FaWhatsapp className="h-5 w-5" />
                </span>
              </div>

              <div className="divide-y divide-pink-color/20">
                <a
                  href={phoneHref}
                  className="group flex items-start gap-4 py-5"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-dark-pink" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                      Phone
                    </span>
                    <span className="mt-1 block text-base font-bold text-neutral-900 group-hover:text-dark-pink">
                      {CONTACT_DETAILS.phoneDisplay}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-pink-color transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-dark-pink" />
                </a>

                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="group flex items-start gap-4 py-5"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-dark-pink" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                      Email
                    </span>
                    <span className="mt-1 block break-all text-base font-bold text-neutral-900 group-hover:text-dark-pink">
                      {CONTACT_DETAILS.email}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-pink-color transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-dark-pink" />
                </a>

                <div className="flex items-start gap-4 py-5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-dark-pink" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                      Opening hours
                    </span>
                    <span className="mt-1 block text-base font-bold text-neutral-900">
                      {CONTACT_DETAILS.hours}
                    </span>
                  </div>
                </div>

              </div>

              <div className="mt-5 flex items-center justify-between border-t border-pink-color/20 pt-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                  Follow us
                </span>
                <div
                  className="flex items-center gap-2"
                  aria-label="Social media links"
                >
                  {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit TRENZA on ${label}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pink-color/45 bg-white text-dark-pink shadow-sm transition-colors hover:bg-dark-pink hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-dark-pink px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition-all hover:-translate-y-0.5 hover:bg-dark-pink-hover"
              >
                <FaWhatsapp className="h-4 w-4" />
                Start a WhatsApp chat
              </a>
            </Reveal>

            <Reveal delay={100} className="relative min-h-[480px] lg:min-h-[620px]">
              <iframe
                title="TRENZA Beauty center location in Abu Dhabi"
                src={MAP_EMBED_SRC}
                className={`absolute inset-0 h-full w-full border-0 ${
                  isMapInteractive ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
              {!isMapInteractive && (
                <button
                  type="button"
                  onClick={() => setIsMapInteractive(true)}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80 bg-white/95 px-5 py-3 text-xs font-bold text-neutral-800 shadow-xl"
                >
                  Tap map to explore
                </button>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 pt-6 sm:px-6 sm:pb-20 lg:px-8">
        <Reveal className="mx-auto grid max-w-7xl gap-4 md:grid-cols-[1fr_1fr]">
          <article className="relative overflow-hidden rounded-tl-[36px] rounded-br-[36px] border border-pink-color/40 bg-light-color/35 p-7 sm:p-9">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 h-44 w-44 rounded-full border border-pink-color/25"
            />
            <MapPin className="h-6 w-6 text-dark-pink" />
            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-dark-pink">
              Salon address
            </p>
            <h2 className="mt-2 max-w-lg text-xl font-semibold leading-8 text-neutral-900 sm:text-2xl">
              {SALON_INFO.address}
            </h2>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-dark-pink px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-dark-pink-hover"
              >
                <Navigation className="h-4 w-4" />
                Get directions
              </a>
              <button
                type="button"
                onClick={() => void handleCopyAddress()}
                className="inline-flex items-center gap-2 rounded-full border border-pink-color/55 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-dark-pink"
              >
                {copyStatus === 'copied' ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copyStatus === 'copied'
                  ? 'Copied'
                  : copyStatus === 'error'
                    ? 'Copy failed'
                    : 'Copy address'}
              </button>
            </div>
          </article>

          <article className="rounded-tl-[36px] rounded-br-[36px] bg-dark-pink p-7 text-white sm:p-9">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/70">
              Need an appointment?
            </p>
            <h2 className="mt-3 max-w-lg text-2xl font-semibold leading-tight sm:text-3xl">
              Send us a message and we&apos;ll arrange your visit.
            </h2>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-dark-pink"
              >
                <FaWhatsapp className="h-4 w-4" />
                WhatsApp
              </a>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/50 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white"
              >
                View services
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        </Reveal>
      </section>
    </main>
  );
}
