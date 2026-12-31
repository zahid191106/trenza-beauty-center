'use client';

import React, { useState } from 'react';
import {FaWhatsapp, FaFacebook, FaInstagram, FaTiktok, FaPhone, FaMessage} from 'react-icons/fa6';
import { motion } from 'framer-motion';
import { CONTACT_DETAILS, getWhatsAppBookingUrl } from '@/data/salonData';


interface SocialChannel {
  id: string;
  platform: string;
  handle: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
  external?: boolean;
  copyValue?: string;
  icon: React.ReactNode;
}

const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@trenza.officials',
    subtitle: 'Reels & Lookbook',
    ctaLabel: 'Follow ↗',
    href: CONTACT_DETAILS.instagramUrl,
    external: true,
    icon: (
      <FaInstagram className="w-6 h-6" />
    ),
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    handle: '@trenza.officials',
    subtitle: 'Hair & Spa Clips',
    ctaLabel: 'Watch ↗',
    href: CONTACT_DETAILS.tiktokUrl,
    external: true,
    icon: (
      <FaTiktok className="w-6 h-6" />
    ),
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    handle: 'Trenza Beauty Center',
    subtitle: 'Community & Offers',
    ctaLabel: 'Visit Page ↗',
    href: CONTACT_DETAILS.facebookUrl,
    external: true,
    icon: (
       <FaFacebook className="w-6 h-6" />
    ),
  },
  {
    id: 'whatsapp',
    platform: 'WhatsApp',
    handle: '+971 56 601 9488',
    subtitle: 'Instant Booking',
    ctaLabel: 'Chat Now ↗',
    href: getWhatsAppBookingUrl(),
    external: true,
    icon: (
      <FaWhatsapp className="w-6 h-6" />
    ),
  },
  {
    id: 'mobile',
    platform: 'Direct Mobile',
    handle: CONTACT_DETAILS.phoneDisplay,
    subtitle: 'Reception Desk',
    ctaLabel: 'Call Now',
    href: `tel:${CONTACT_DETAILS.phoneDisplay}`,
    external: false,
    copyValue: CONTACT_DETAILS.phoneDisplay,
    icon: (
       <FaPhone className="w-6 h-6" />
    ),
  },
];

export default function SocialConnectSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (e: React.MouseEvent, id: string, value: string) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback if clipboard permission is blocked
    }
  };

  return (
    <section className="px-4 pb-16 pt-6 sm:px-6 sm:pb-20 lg:px-8">
      <div className="mx-auto max-w-7xl px-">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-2">
            <div className="flex items-center gap-4 sm:gap-5 shrink-0">
              <span
                aria-hidden="true"
                className="h-14 sm:h-30 w-0.5 bg-dark-pink/80 shrink-0"
              />
              <div className="flex flex-col gap-4">
                <h2 className="font-semibold text-3xl sm:text-4xl lg:text-[42px] text-neutral-900 uppercase">
                  FOLLOW &amp; <span className="text-dark-pink">CONNECT</span>
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg md:ml-4">
                  Stay updated on daily salon transformations, seasonal Abu Dhabi offers, and instant appointment booking.
                </p>

              </div>
            </div>
          </div>
        </motion.div>

        {/* 5-Card Social & Direct Mobile Grid */}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {SOCIAL_CHANNELS.map((item, index) => {
            const isLastMobileFull = index === SOCIAL_CHANNELS.length - 1;

            return (
              <motion.a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.07, ease: 'easeOut' }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                className={`group flex flex-col justify-between rounded-tl-4xl rounded-br-4xl border border-[#C81D77]/15 p-4 pink-shadow backdrop-blur-md transition-all hover:border-[#C81D77]/45 hover:shadow-md sm:p-5 ${
                  isLastMobileFull ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div>
                  {/* Top Icon + Optional Copy Button */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FCE7F0] text-[#C81D77] transition-colors duration-300 group-hover:bg-[#C81D77] group-hover:text-white">
                      {item.icon}
                    </div>

                    {item.copyValue && (
                      <button
                        type="button"
                        onClick={(e) => handleCopy(e, item.id, item.copyValue!)}
                        className="rounded-full border border-[#C81D77]/20 bg-[#FCE7F0]/70 px-2.5 py-1 text-xs cursor-pointer font-semibold text-[#C81D77] transition hover:bg-[#C81D77] hover:text-white"
                      >
                        {copiedId === item.id ? 'Copied!' : 'Copy'}
                      </button>
                    )}
                  </div>

                  {/* Platform & Handle */}
                  <div className="mt-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-600">
                      {item.platform}
                    </span>
                    <h3 className="mt-0.5 truncate text-sm font-bold text-neutral-900 sm:text-base">
                      {item.handle}
                    </h3>
                    <p className="mt-0.5 text-sm text-neutral-600">{item.subtitle}</p>
                  </div>
                </div>

                {/* Action Pill */}
                <div className="mt-4 pt-3 border-t border-[#C81D77]/10">
                  <span className="inline-flex w-full items-center justify-center rounded-full bg-[#FCE7F0] px-3.5 py-2 text-sm font-bold uppercase tracking-wide text-[#C81D77] transition-colors duration-300 group-hover:bg-[#C81D77] group-hover:text-white">
                    {item.ctaLabel}
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
