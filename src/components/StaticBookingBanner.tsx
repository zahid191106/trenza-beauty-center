'use client';

import { useState } from 'react';
import { CalendarCheck, Sparkles, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { CONTACT_DETAILS, getWhatsAppBookingUrl } from '@/data/salonData';

export default function StaticBookingBanner() {
  const [dismissed, setDismissed] = useState(false);

  const bookingUrl = getWhatsAppBookingUrl({
    service: 'Appointment Booking (All Pages)',
  });

  if (dismissed) {
    return (
      <a
        href={bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book appointment on WhatsApp"
        className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white text-sm font-bold tracking-wider uppercase px-4 py-3 rounded-tl-[18px] rounded-br-[18px] rounded-tr-[4px] rounded-bl-[4px] pink-shadow transition-colors"
      >
        <FaWhatsapp className="w-5 h-5" />
        Book Now
      </a>
    );
  }

  return (
    <div
      role="region"
      aria-label="Quick appointment booking"
      className="fixed bottom-0 inset-x-0 z-50 bg-light-color backdrop-blur-md border-t border-pink-color/60 shadow-[0_-6px_24px_rgba(201,65,140,0.14)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="hidden sm:inline-flex items-center gap-1 bg-dark-pink text-white text-sm font-bold tracking-widest uppercase px-2.5 py-1 rounded-full shrink-0">
            <Sparkles className="w-4 h-4" />
            Abu Dhabi
          </span>
          <p className="text-xs sm:text-sm text-neutral-800 font-medium truncate">
            <strong className="font-extrabold">TRENZA Beauty center</strong> —
            Airport Road, Al Nahyan Zone 1 (Taghreed Tower, beside Al Wahda Mall)
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white text-xs sm:text-sm font-bold tracking-[0.12em] uppercase px-4 sm:px-6 py-2.5 rounded-tl-[16px] rounded-br-[16px] rounded-tr-[4px] rounded-bl-[4px] transition-colors"
          >
            <FaWhatsapp className="w-5 h-5" />
            <span className="hidden xs:inline sm:inline">Book Appointment</span>
            <span className="sm:hidden">Book</span>
            <CalendarCheck className="w-5 h-5 hidden md:inline" />
          </a>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Minimize booking banner"
            className="p-2 text-neutral-500 hover:text-dark-pink transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}