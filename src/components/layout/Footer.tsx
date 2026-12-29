'use client';

import { startTransition, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
} from 'react-icons/fa6';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import {
  ABOUT_TRENZA,
  CONTACT_DETAILS,
  SALON_INFO,
  getWhatsAppBookingUrl,
} from '@/data/salonData';
import { ALL_SALON_SERVICES } from '@/app/services/servicesData';

const QUICK_LINKS = [
  { label: 'About Trenza', href: '/about' },
  { label: 'Popular Services', href: '/services' },
  { label: 'Why Choose Us', href: '#why-trenza' },
  { label: 'Meet Stylists', href: '#stylists' },
  { label: 'Happy Clients', href: '#testimonials' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Contact Us', href: '/contact' },
];

const SOCIAL_LINKS = [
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

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    startTransition(() => {
      setYear(new Date().getFullYear());
    });
  }, []);

  return (
    <footer className="relative bg-light-color/85 border-t border-pink-color/45 overflow-x-clip">
      {/* Subtle Leaf Accents */}
      <img
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute top-10 left-0 w-28 md:w-66 h-auto opacity-50 z-0"
      />
      <img
        src="/images/leaf-up.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute bottom-10 -right-6 w-28 md:w-66 h-auto opacity-50 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-dark-pink/15">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block leading-none">
              {/* <span className="font-logo text-2xl font-bold tracking-wide text-neutral-900 block">
                {SALON_INFO.brandTitle}
              </span>
              <span className="font-logo-sub text-[10px] font-bold tracking-[0.26em] uppercase text-dark-pink">
                {SALON_INFO.brandSubtitle}
              </span> */}
              <img src="images/logo.svg" alt="Trenza Beauty Center Salon Logo" className='w-full h-full' />
            </Link>

            <p className="text-sm text-neutral-600 leading-relaxed max-w-xs">
              {ABOUT_TRENZA.lead}
            </p>

            <div className="flex items-center gap-3" aria-label="Social media links">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit TRENZA on ${label}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-pink-color/45 bg-white text-dark-pink shadow-sm transition-colors hover:bg-dark-pink hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <a
              href={getWhatsAppBookingUrl({ service: 'Footer Quick Booking' })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-dark-pink hover:bg-dark-pink-hover text-white text-sm font-bold tracking-wider uppercase px-5 py-2.5 rounded-tl-[16px] rounded-br-[16px] rounded-tr-[4px] rounded-bl-[4px] transition-colors"
            >
              <FaWhatsapp className="w-5 h-5 fill-current" />
              Book on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-semibold tracking-[0.18em] uppercase text-dark-pink mb-4 flex items-center gap-2">
              <span className="h-3.5 w-0.5 bg-dark-pink" />
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-600 hover:text-dark-pink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-base font-semibold tracking-[0.18em] uppercase text-dark-pink mb-4 flex items-center gap-2">
              <span className="h-3.5 w-0.5 bg-dark-pink" />
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {ALL_SALON_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="text-sm text-neutral-600 hover:text-dark-pink transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-base font-semibold tracking-[0.18em] uppercase text-dark-pink mb-4 flex items-center gap-2">
              <span className="h-3.5 w-0.5 bg-dark-pink" />
              Visit Us
            </h3>
            <ul className="space-y-3 text-sm text-neutral-600">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-dark-pink shrink-0 mt-0.5" />
                <span>{CONTACT_DETAILS.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-dark-pink shrink-0 mt-0.5" />
                <span>{CONTACT_DETAILS.hours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-dark-pink shrink-0" />
                <a
                  href={`https://wa.me/${CONTACT_DETAILS.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-dark-pink transition-colors"
                >
                  {CONTACT_DETAILS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-dark-pink shrink-0" />
                <span>{CONTACT_DETAILS.landlineNumber}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-dark-pink shrink-0" />
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="hover:text-dark-pink transition-colors break-all"
                >
                  {CONTACT_DETAILS.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-neutral-600">
          <p>
            © {year}{' '}
            <span className="font-semibold text-neutral-700">
              {SALON_INFO.name}
            </span>
            . All rights reserved.
          </p>
          <p>
            Direct WhatsApp appointments · No online prepayment required
          </p>
        </div>
      </div>
    </footer>
  );
}