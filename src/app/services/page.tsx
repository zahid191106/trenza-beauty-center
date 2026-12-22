import type { Metadata } from 'next';
import { MessageCircle } from 'lucide-react';
import ServicesCatalogClient from '@/components/ServicesCatalogClient';
import { getWhatsAppBookingUrl, SALON_INFO } from '@/data/salonData';
import { ALL_SALON_SERVICES } from './servicesData';

export const metadata: Metadata = {
  title: 'Beauty Services in Abu Dhabi | TRENZA Beauty Center',
  description:
    'Explore hair, nail, lash, facial, and wellness services at TRENZA Beauty Center in Abu Dhabi. View details and book on WhatsApp.',
  keywords: [
    ...new Set(ALL_SALON_SERVICES.flatMap((service) => service.keywords)),
  ],
  openGraph: {
    title: 'Beauty Services in Abu Dhabi | TRENZA Beauty Center',
    description:
      'Explore hair, nail, lash, facial, and wellness services at TRENZA Beauty Center in Abu Dhabi.',
    type: 'website',
    siteName: SALON_INFO.name,
  },
  twitter: {
    card: 'summary',
    title: 'Beauty Services in Abu Dhabi | TRENZA Beauty Center',
    description:
      'Explore hair, nail, lash, facial, and wellness services at TRENZA Beauty Center in Abu Dhabi.',
  },
};

export default function ServicesPage() {
  return (
    <main className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-x-clip">
      <img
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute top-24 -left-6 w-28 md:w-36 lg:w-84 h-auto opacity-85 z-0"
      />
      <img
        src="/images/leaf-up.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute bottom-8 -right-6 w-28 md:w-36 lg:w-84 h-auto opacity-85 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-10">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-pink-color/35">
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            <span
              aria-hidden="true"
              className="h-16 w-[2px] bg-dark-pink/80 shrink-0 mt-1 sm:mt-0"
            />
            <div>
              <p className="font-logo-sub text-[11px] font-bold tracking-[0.24em] uppercase text-dark-pink mb-1.5">
                Full Treatment Menu
              </p>
              <h1 className="font-logo text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-wide text-neutral-900 uppercase leading-none">
                Our Services
              </h1>
              <p className="text-xs sm:text-sm text-neutral-500 mt-3 max-w-xl">
                Explore hair treatments and coloring, hair cuts, hairstyles,
                Japanese headspa massage, nail extensions and nail art, eyelash
                extensions, facial treatments, waxing, threading, Moroccan bath,
                and massage at {SALON_INFO.address}.
              </p>
            </div>
          </div>

          <a
            href={getWhatsAppBookingUrl({
              service: 'Custom Multi-Service Package',
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start lg:self-auto shrink-0 inline-flex items-center gap-2 bg-dark-pink hover:bg-dark-pink-hover text-white text-xs font-bold tracking-[0.12em] uppercase px-6 py-3.5 rounded-tl-[18px] rounded-br-[18px] rounded-tr-[4px] rounded-bl-[4px] transition-colors"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            Custom Package Inquiry
          </a>
        </header>

        <ServicesCatalogClient />
      </div>
    </main>
  );
}