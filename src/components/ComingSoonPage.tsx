import Link from 'next/link';
import { ArrowLeft, Clock, MapPin, Sparkles } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { CONTACT_DETAILS, getWhatsAppBookingUrl } from '@/data/salonData';

interface ComingSoonPageProps {
  title?: string;
  subtitle?: string;
  description?: string;
}

export default function ComingSoonPage({
  title = 'Coming Soon',
  subtitle = 'TRENZA Beauty center',
  description = 'We are putting the finishing touches on this page. In the meantime, you can explore our 12 services or book your appointment directly on WhatsApp.',
}: ComingSoonPageProps) {
  return (
    <main className="relative min-h-[75vh] flex items-center justify-center py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-x-clip">
      {/* Decorative Leaf Accents */}
      <img
        src="/images/leaf-up.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute top-10 -left-6 w-28 md:w-36 lg:w-44 h-auto opacity-80 z-0"
      />
      <img
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute bottom-8 -right-6 w-28 md:w-36 lg:w-44 h-auto opacity-80 z-0"
      />

      <div className="relative z-10 max-w-2xl w-full mx-auto">
        <div className="bg-light-color/60 rounded-tl-[36px] rounded-br-[36px] rounded-tr-[12px] rounded-bl-[12px] border border-pink-color/50 pink-shadow p-8 sm:p-12 text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 bg-dark-pink text-white text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            {subtitle}
          </span>

          <div className="space-y-3">
            <h1 className="font-logo text-3xl sm:text-5xl font-bold tracking-wide text-neutral-900 uppercase leading-tight">
              {title}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-lg mx-auto">
              {description}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={getWhatsAppBookingUrl({
                service: `${title} Page Inquiry`,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-dark-pink hover:bg-dark-pink-hover text-white text-xs font-bold tracking-[0.12em] uppercase px-6 py-3.5 rounded-tl-[18px] rounded-br-[18px] rounded-tr-[4px] rounded-bl-[4px] transition-colors"
            >
              <FaWhatsapp className="w-4 h-4" />
              Book on WhatsApp
            </a>

            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-light-color text-dark-pink border border-pink-color/60 text-xs font-bold tracking-[0.12em] uppercase px-6 py-3.5 rounded-tl-[18px] rounded-br-[18px] rounded-tr-[4px] rounded-bl-[4px] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>

          {/* Salon Location & Hours Footer Strip */}
          <div className="pt-6 border-t border-dark-pink/15 flex flex-col sm:flex-row items-center justify-center gap-4 text-[11px] text-neutral-600">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-dark-pink shrink-0" />
              Taghreed Tower, Al Nahyan Zone 1, Abu Dhabi
            </span>
            <span className="hidden sm:inline text-pink-color">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-dark-pink shrink-0" />
              {CONTACT_DETAILS.hours}
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}