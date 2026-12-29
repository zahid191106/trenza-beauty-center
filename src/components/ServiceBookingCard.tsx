'use client';

import { useState } from 'react';
import { Calendar, Clock, ShieldCheck } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { getWhatsAppBookingUrl } from '@/data/salonData';
import type { SalonServiceDetail } from '@/app/services/servicesData';

const SESSION_OPTIONS = [
  'Standard Session',
  'First-Time Consultation + Session',
  'Ask About Service Options',
] as const;

export default function ServiceBookingCard({
  service,
}: {
  service: SalonServiceDetail;
}) {
  const [option, setOption] = useState<string>(SESSION_OPTIONS[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');

  const whatsappHref = getWhatsAppBookingUrl({
    service: [
      `${service.name} (${service.price})`,
      `Option: ${option}`,
      preferredDate ? `Date: ${preferredDate}` : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join(' | '),
  });

  return (
    <aside className="bg-light-color/75 rounded-tl-[32px] rounded-br-[32px] rounded-tr-[8px] rounded-bl-[8px] border border-pink-color/50 pink-shadow p-6 sm:p-7 space-y-5 lg:sticky lg:top-24">
      <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-dark-pink/15">
        <div>
          <span className="block text-[10px] font-bold tracking-[0.2em] uppercase text-dark-pink">
            Starting Rate
          </span>
          <span className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
            {service.price}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 bg-white/90 border border-pink-color/40 px-3 py-1.5 rounded-full">
          <Clock className="w-3.5 h-3.5 text-dark-pink" />
          {service.duration}
        </span>
      </div>

      {/* Session Option */}
      <div>
        <span className="block text-[11px] font-bold tracking-[0.16em] uppercase text-neutral-700 mb-2">
          Booking Type
        </span>
        <div className="space-y-2">
          {SESSION_OPTIONS.map((item) => {
            const active = option === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setOption(item)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-white border-dark-pink text-neutral-900'
                    : 'bg-white/60 border-pink-color/40 text-neutral-600 hover:border-dark-pink'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Preferred Date */}
      <div>
        <label
          htmlFor="service-date"
          className="block text-[11px] font-bold tracking-[0.16em] uppercase text-neutral-700 mb-1.5"
        >
          Preferred Date (Optional)
        </label>
        <div className="relative">
          <Calendar className="w-4 h-4 text-dark-pink/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="service-date"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm bg-white border border-pink-color/50 rounded-xl focus:outline-none focus:border-dark-pink"
          />
        </div>
      </div>

      {/* Notes */}
      <div>
        <label
          htmlFor="service-notes"
          className="block text-[11px] font-bold tracking-[0.16em] uppercase text-neutral-700 mb-1.5"
        >
          Notes or Reference (Optional)
        </label>
        <textarea
          id="service-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Hair length, shade goal, allergies, or promo code..."
          className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-pink-color/50 rounded-xl focus:outline-none focus:border-dark-pink resize-none"
        />
      </div>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full inline-flex items-center justify-center gap-2 bg-dark-pink hover:bg-dark-pink-hover text-white text-xs sm:text-sm font-bold tracking-[0.12em] uppercase px-6 py-4 rounded-tl-[20px] rounded-br-[20px] rounded-tr-[4px] rounded-bl-[4px] transition-colors"
      >
        <FaWhatsapp className="w-4 h-4" />
        Book {service.name} on WhatsApp
      </a>

      <p className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-600">
        <ShieldCheck className="w-3.5 h-3.5 text-dark-pink shrink-0" />
        No online prepayment required · Instant Abu Dhabi desk reply
      </p>
    </aside>
  );
}