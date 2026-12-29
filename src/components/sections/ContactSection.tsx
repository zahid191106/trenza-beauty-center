'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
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

const SALON_ADDRESS = SALON_INFO.address;

const MAP_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d560.7655446281547!2d54.371806636665774!3d24.469634705863864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e671cadcfcc8d%3A0x6fa70d84147aa463!2sTrenza%20Beauty%20Center%20Salon%20and%20Henna%20Lounge!5e1!3m2!1sen!2s!4v1797946135492!5m2!1sen!2s';

const MAPS_DIRECTIONS_URL = `https://maps.app.goo.gl/DGYNNcRqmsj8sSeX9?g_st=iw`;

const contactListVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const contactRowVariants: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
};

function ContactIntro() {
  return (
    <div className="space-y-3">
      <h2 className="text-2xl sm:text-3xl  font-bold tracking-tight text-neutral-900 leading-tight">
        Visit Our Salon or{' '}
        <span className="text-dark-pink">Reach Out</span>
      </h2>
      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-xl">
        Step into TRENZA Beauty center for hair coloring, Japanese headspa,
        nails, lashes, facials, Moroccan bath, and massage. Our team is ready to
        assist you daily with instant WhatsApp scheduling.
      </p>
    </div>
  );
}

export default function ContactSection() {
  const [copyStatus, setCopyStatus] = useState<'copied' | 'error' | null>(null);
  const [isMapInteractive, setIsMapInteractive] = useState(false);
  const copyFeedbackTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const whatsappUrl = getWhatsAppBookingUrl({
    service: 'Salon Inquiry from Contact Card',
  });

  const contactRows = [
    {
      label: 'Location',
      value: SALON_ADDRESS,
      mobileHref: MAPS_DIRECTIONS_URL,
      Icon: MapPin,
    },
    {
      label: 'Phone & WhatsApp',
      value: CONTACT_DETAILS.phoneDisplay,
      href: `https://wa.me/${CONTACT_DETAILS.whatsappNumber}`,
      mobileHref: `tel:${CONTACT_DETAILS.phoneDisplay.replace(/[^\d+]/g, '')}`,
      Icon: Phone,
    },
    {
      label: 'Email',
      value: CONTACT_DETAILS.email,
      href: `mailto:${CONTACT_DETAILS.email}`,
      mobileHref: `mailto:${CONTACT_DETAILS.email}`,
      Icon: Mail,
    },
    {
      label: 'Opening Hours',
      value: CONTACT_DETAILS.hours,
      href: undefined,
      Icon: Clock,
    },
  ];

  const socialLinks = [
    {
      label: 'Facebook',
      href: CONTACT_DETAILS.facebookUrl,
      Icon: FaFacebook,
    },
    {
      label: 'Instagram',
      href: CONTACT_DETAILS.instagramUrl,
      Icon: FaInstagram,
    },
    {
      label: 'TikTok',
      href: CONTACT_DETAILS.tiktokUrl,
      Icon: FaTiktok,
    },
  ];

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
      await navigator.clipboard.writeText(SALON_ADDRESS);
      setCopyStatus('copied');
    } catch (error) {
      console.error('Unable to copy the salon address', error);
      setCopyStatus('error');
    }

    copyFeedbackTimeout.current = setTimeout(() => setCopyStatus(null), 1800);
  };

  return (
    <section
      id="contact"
      className="relative py-16 pb-24 sm:py-20 md:pb-20 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      {/* Subtle Leaf Accents from public/images */}
      <img
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute top-10 left-16 w-28 md:w-84 h-auto opacity-75 z-0"
      />
      <img
        src="/images/leaf-up.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute bottom-6 -right-6 w-28 md:w-94 h-auto opacity-75 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="bg-light-color/55 rounded-tl-[36px] rounded-br-[36px] rounded-tr-[14px] rounded-bl-[14px] border border-pink-color/45 pink-shadow p-6 sm:p-8 lg:p-10">
          <div className="block space-y-6 md:hidden">
            <ContactIntro />

            <motion.ul
              variants={contactListVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-3"
            >
              {contactRows.map(
                ({ label, value, href, mobileHref, Icon }) => {
                  const rowHref = mobileHref ?? href;
                  const rowContent = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-pink-color/70 bg-dark-pink text-white shadow-xs">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-bold text-neutral-900">
                          {label}
                        </span>
                        <span className="block break-words text-xs text-neutral-600">
                          {value}
                        </span>
                      </span>
                    </>
                  );

                  return (
                    <motion.li
                      key={label}
                      variants={contactRowVariants}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-3 rounded-2xl border border-[#C81D77]/10 bg-white/65 p-3"
                    >
                      {rowHref ? (
                        <a
                          href={rowHref}
                          target={
                            rowHref.startsWith('https://')
                              ? '_blank'
                              : undefined
                          }
                          rel={
                            rowHref.startsWith('https://')
                              ? 'noopener noreferrer'
                              : undefined
                          }
                          className="flex min-w-0 flex-1 items-center gap-3"
                        >
                          {rowContent}
                        </a>
                      ) : (
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          {rowContent}
                        </div>
                      )}

                      {label === 'Location' && (
                        <button
                          type="button"
                          onClick={() => void handleCopyAddress()}
                          aria-label={
                            copyStatus === 'copied'
                              ? 'Address copied'
                              : 'Copy salon address'
                          }
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#C81D77]/15 bg-white px-2.5 py-1.5 text-[10px] font-bold text-[#C81D77]"
                        >
                          {copyStatus === 'copied' ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          {copyStatus === 'copied'
                            ? 'Copied!'
                            : copyStatus === 'error'
                              ? 'Copy failed'
                              : 'Copy'}
                        </button>
                      )}
                    </motion.li>
                  );
                }
              )}
            </motion.ul>

            <div className="flex items-center gap-3" aria-label="Social media links">
              {socialLinks.map(({ label, href, Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit TRENZA on ${label}`}
                  whileTap={{ scale: 0.92 }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pink-color/45 bg-white text-dark-pink shadow-sm transition-colors hover:bg-dark-pink hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-dark-pink py-3.5 px-6 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-md transition-colors hover:bg-dark-pink-hover"
              >
                <FaWhatsapp className="h-4 w-4" />
                Chat on WhatsApp
              </motion.a>
              <motion.a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C81D77]/35 bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-dark-pink transition-colors hover:bg-light-color"
              >
                <MapPin className="h-4 w-4" />
                Get Directions
              </motion.a>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative h-72 overflow-hidden rounded-2xl border border-[#C81D77]/15 bg-white shadow-md sm:h-80"
            >
              <iframe
                title="TRENZA Beauty center location map in Al Nahyan Zone 1, Abu Dhabi"
                src={MAP_EMBED_SRC}
                className={`h-full w-full border-0 ${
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
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/70 bg-white/85 px-4 py-2 text-xs font-semibold text-neutral-800 shadow-sm backdrop-blur-md"
                >
                  Tap map to explore
                </button>
              )}
            </motion.div>
          </div>

          <div className="hidden md:grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Heading, Intro & 4 Circular Icon Rows */}
            <div className="lg:col-span-6 space-y-6">
              <ContactIntro />

              <ul className="space-y-4">
                {contactRows.map(({ label, value, href, Icon }) => (
                  <li key={label} className="flex items-center gap-4">
                    <span className="w-11 h-11 shrink-0 rounded-full bg-dark-pink border border-pink-color/70 text-white flex items-center justify-center shadow-xs">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs sm:text-sm font-bold text-neutral-900">
                        {label}
                      </span>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel={
                            href.startsWith('http')
                              ? 'noopener noreferrer'
                              : undefined
                          }
                          className="text-xs sm:text-sm text-neutral-600 hover:text-dark-pink transition-colors break-words"
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="block text-xs sm:text-sm text-neutral-600">
                          {value}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-3" aria-label="Social media links">
                {socialLinks.map(({ label, href, Icon }) => (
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

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-dark-pink hover:bg-dark-pink-hover text-white text-xs font-bold tracking-[0.12em] uppercase px-6 py-3 rounded-tl-[16px] rounded-br-[16px] rounded-tr-[4px] rounded-bl-[4px] transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
                <a
                  href={MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-white hover:bg-light-color text-dark-pink border border-pink-color/70 text-xs font-bold tracking-[0.12em] uppercase px-5 py-3 rounded-tl-[16px] rounded-br-[16px] rounded-tr-[4px] rounded-bl-[4px] transition-colors"
                >
                  Open in Maps
                </a>
              </div>
            </div>

            {/* Right Column: Rounded Map Card */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-pink-color/50 bg-white shadow-sm h-72 sm:h-80 lg:h-110">
                <iframe
                  title="TRENZA Beauty center location map in Al Nahyan Zone 1, Abu Dhabi"
                  src={MAP_EMBED_SRC}
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />

                {/* Floating Address Pill matching the screenshot's top-left card */}
                {/* <div className="hidden sm:block absolute top-3.5 left-3.5 max-w-[240px] bg-white/95 backdrop-blur-xs rounded-xl border border-pink-color/40 shadow-md p-3">
                  <p className="text-[11px] font-extrabold text-neutral-900 leading-snug">
                    TRENZA Beauty center
                  </p>
                  <p className="text-[10px] text-neutral-600 leading-snug mt-0.5">
                    Taghreed Tower, Al Nahyan Zone 1, Abu Dhabi
                  </p>
                  <a
                    href={MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center mt-2 bg-dark-pink hover:bg-dark-pink-hover text-white text-[10px] font-bold px-2.5 py-1 rounded-md transition-colors"
                  >
                    Open in Maps
                  </a>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}