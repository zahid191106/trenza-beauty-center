'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SALON_INFO, getWhatsAppBookingUrl } from '@/data/salonData';
import { ALL_SALON_SERVICES } from '@/app/services/servicesData';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about-us' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Stylists', href: '/stylists' },
  { label: 'Visit Us', href: '/contact' },
];

interface NavbarProps {
  onOpenBooking?: (defaultService?: string) => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [activeHash, setActiveHash] = useState('/');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const syncHash = () => {
      setActiveHash(window.location.pathname || '/');
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const handleBookingClick = () => {
    setMobileOpen(false);
    if (onOpenBooking) {
      onOpenBooking();
    } else {
      window.open(getWhatsAppBookingUrl(), '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="sticky top-4 z-50 px-4 sm:px-6">
      <header className="max-w-7xl mx-auto rounded-full bg-light-color/95 backdrop-blur-md border border-[#221F20]/10 shadow-[0_10px_30px_rgba(34,31,32,0.12)] px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setActiveHash('/')}
          className="flex items-center gap-0 shrink-0 group"
        >
          {/* <span className="w-9 h-9 rounded-full bg-[#B8338A] flex items-center justify-center text-white shadow-xs">
            <Sparkles className="w-4 h-4 transition-transform group-hover:rotate-12" />
          </span> */}
          <img src="images/monogram.svg" alt="" className="w-auto h-25 transition-transform group-hover:rotate-12" />
          <span className="inline-flex flex-col leading-none text-neutral-700">
            <span className="font-logo text-xl sm:text-2xl font-normal tracking-[0.04em] uppercase">
              {SALON_INFO.brandTitle}
            </span>
            <span className="font-logo-sub text-[11px] sm:text-xs font-medium tracking-wide text-neutral-600 self-end -mt-0.5">
              {SALON_INFO.brandSubtitle}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary salon navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            if (link.label === 'Services') {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setDesktopServicesOpen(true)}
                  onMouseLeave={() => setDesktopServicesOpen(false)}
                >
                  <div className="flex items-center">
                    <Link
                      href={link.href}
                      onClick={() => setActiveHash(link.href)}
                      className={`relative py-3 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'text-dark-pink font-bold'
                          : 'text-[#221F20]/80 hover:text-[#221F20]'
                      }`}
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDesktopServicesOpen((prev) => !prev)}
                      aria-label="Toggle services menu"
                      aria-expanded={desktopServicesOpen}
                      className={`ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer ${
                        isActive
                          ? 'text-dark-pink'
                          : 'text-[#221F20]/70 hover:text-[#221F20] hover:bg-[#221F20]/5'
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          desktopServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                  <span
                    className={`absolute left-0 right-8 -bottom-0.5 h-0.5 rounded-full bg-dark-pink transition-opacity ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  {desktopServicesOpen && (
                    <div className="absolute left-1/2 top-full pt-3 -translate-x-1/2">
                      <div className="w-140 rounded-3xl border border-[#221F20]/10 bg-light-color/98 p-5 shadow-[0_16px_40px_rgba(34,31,32,0.16)]">
                        <div className="mb-3 flex items-center justify-between px-2">
                          <p className="text-sm font-bold uppercase tracking-[0.18em] text-dark-pink">
                            All Services
                          </p>
                          <Link
                            href="/services"
                            className="text-sm font-semibold text-neutral-600 hover:text-dark-pink"
                          >
                            View all
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                          {ALL_SALON_SERVICES.map((service) => (
                            <Link
                              key={service.id}
                              href={`/services/${service.id}`}
                              className="rounded-xl px-3 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-white hover:text-dark-pink"
                            >
                              {service.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setActiveHash(link.href)}
                className={`relative py-1 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-dark-pink font-bold'
                    : 'text-[#221F20]/80 hover:text-[#221F20]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-dark-pink transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleBookingClick}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#B8338A] hover:bg-[#96246E] text-white text-sm font-semibold px-6 py-2.5 transition-colors cursor-pointer shadow-xs"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#221F20] hover:bg-[#221F20]/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2 rounded-3xl bg-light-color/95 backdrop-blur-md border border-[#221F20]/10 shadow-lg p-5">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => {
              const isActive = activeHash === link.href;
              if (link.label === 'Services') {
                return (
                  <div key={link.href} className="rounded-xl">
                    <div className="flex items-center">
                      <Link
                        href={link.href}
                        onClick={() => {
                          setActiveHash(link.href);
                          setMobileOpen(false);
                        }}
                        className={`flex-1 px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                          isActive
                            ? 'bg-[#B8338A]/12 text-[#B8338A]'
                            : 'text-[#221F20]/85 hover:bg-[#221F20]/5'
                        }`}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        aria-label="Toggle services menu"
                        aria-expanded={mobileServicesOpen}
                        className="ml-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-neutral-700 hover:bg-[#221F20]/5 cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobileServicesOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {mobileServicesOpen && (
                      <div className="grid grid-cols-2 gap-1 mt-2 px-1 pb-2">
                        {ALL_SALON_SERVICES.map((service) => (
                          <Link
                            key={service.id}
                            href={`/services/${service.id}`}
                            onClick={() => setMobileOpen(false)}
                            className="rounded-lg px-2 py-2 text-xs font-semibold leading-snug text-neutral-600 hover:bg-white hover:text-dark-pink"
                          >
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveHash(link.href);
                    setMobileOpen(false);
                  }}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#B8338A]/12 text-[#B8338A]'
                      : 'text-[#221F20]/85 hover:bg-[#221F20]/5'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={handleBookingClick}
              className="mt-2 w-full rounded-full bg-[#B8338A] hover:bg-[#96246E] text-white text-sm font-semibold py-3 transition-colors cursor-pointer"
            >
              Book Now
            </button>
          </nav>
        </div>
      )}
    </div>
  );
}