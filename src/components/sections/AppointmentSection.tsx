'use client';

import { useState, type FormEvent } from 'react';
import { Calendar, Check, Clock, MapPin, MessageCircle } from 'lucide-react';
import {
  BOOKING_SERVICES,
  BOOKING_STYLISTS,
  BOOKING_TIME_SLOTS,
  SALON_CONTACT,
  SALON_INFO,
  getWhatsAppBookingUrl,
} from '@/data/salonData';

export default function BookingSection() {
  const [name, setName] = useState('');
  const [service, setService] = useState<string>(BOOKING_SERVICES[0]);
  const [stylist, setStylist] = useState<string>(BOOKING_STYLISTS[0]);
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState<string>(BOOKING_TIME_SLOTS[1]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const summary = [
      service,
      stylist !== BOOKING_STYLISTS[0] ? `Stylist: ${stylist}` : null,
      date ? `Date: ${date}` : null,
      timeSlot ? `Time: ${timeSlot}` : null,
      name.trim() ? `Client: ${name.trim()}` : null,
    ]
      .filter(Boolean)
      .join(' | ');

    window.open(
      getWhatsAppBookingUrl({ service: summary }),
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="book"
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      {/* Leaf Accents */}
      <img
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute top-10 -left-6 w-28 md:w-84 h-auto opacity-85 z-0"
      />
      <img
        src="/images/leaf-up.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute bottom-6 -right-6 w-28 md:w-84 h-auto opacity-85 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Row: Vertical Rule + Title + Copy */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-10 sm:mb-12">
          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            <span
              aria-hidden="true"
              className="h-11 sm:h-30 w-0.5 bg-dark-pink shrink-0"
            />
            <div className="flex flex-col gap-4">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-logo font-semibold tracking-tight text-neutral-800 uppercase">
                Book Your Beauty <span className="text-dark-pink block mt-1">Appointment</span>
              </h2>
              <p className="text-sm sm:text-base ml-5 text-neutral-600 leading-relaxed max-w-xl">
                Choose your preferences and send the pre-filled pass
                straight to WhatsApp.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left: Salon Appointment Card (Perforated Look) */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white rounded-tl-[36px] rounded-br-[36px] rounded-tr-[10px] rounded-bl-[10px] border border-pink-color/40 pink-shadow p-6 sm:p-8 space-y-6"
          >
            {/* 1. Service */}
            <div>
              <label className="block text-base font-bold tracking-[0.16em] uppercase text-dark-pink mb-2.5">
                1. Service
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {BOOKING_SERVICES.map((item) => {
                  const selected = service === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setService(item)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left text-sm font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-light-color/80 border-dark-pink text-neutral-900'
                          : 'bg-white border-pink-color/35 text-neutral-600 hover:border-pink-color'
                      }`}
                    >
                      <span>{item}</span>
                      {selected && (
                        <Check className="w-5 h-5 text-dark-pink shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Stylist, Name & Date */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div>
                <label
                  htmlFor="pass-name"
                  className="block text-base font-bold tracking-[0.16em] uppercase text-dark-pink mb-1.5"
                >
                  2. Name
                </label>
                <input
                  id="pass-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-pink-color/50 focus:outline-none focus:border-dark-pink"
                />
              </div>

              <div>
                <label
                  htmlFor="pass-stylist"
                  className="block text-base font-bold tracking-[0.16em] uppercase text-dark-pink mb-1.5"
                >
                  Stylist
                </label>
                <select
                  id="pass-stylist"
                  value={stylist}
                  onChange={(e) => setStylist(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-pink-color/50 bg-white focus:outline-none focus:border-dark-pink"
                >
                  {BOOKING_STYLISTS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="pass-date"
                  className="block text-base font-bold tracking-[0.16em] uppercase text-dark-pink mb-1.5"
                >
                  Date
                </label>
                <div className="relative">
                  <Calendar className="w-3.5 h-3.5 text-dark-pink/70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="pass-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-pink-color/50 focus:outline-none focus:border-dark-pink"
                  />
                </div>
              </div>
            </div>

            {/* 3. Time Slot */}
            <div>
              <span className="block text-base font-bold tracking-[0.16em] uppercase text-dark-pink mb-2">
                3. Time Slot
              </span>
              <div className="flex flex-wrap gap-2">
                {BOOKING_TIME_SLOTS.map((slot) => {
                  const selected = timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`px-3.5 py-2 text-sm font-bold rounded-full border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-dark-pink border-dark-pink text-white'
                          : 'bg-white border-pink-color/45 text-neutral-700 hover:border-dark-pink'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-dark-pink hover:bg-dark-pink-hover text-white text-sm font-bold tracking-[0.16em] uppercase py-3.5 px-6 rounded-tl-[20px] rounded-br-[20px] rounded-tr-md rounded-bl-md transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              Open WhatsApp Booking
            </button>
          </form>

          {/* Right: Compact Interactive Picker */}
           <div className="lg:col-span-5 relative bg-light-color rounded-tl-[36px] rounded-br-[36px] rounded-tr-[10px] rounded-bl-[10px] border border-pink-color/60 pink-shadow p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-dashed border-dark-pink/35 pb-4 mb-5">
                <div className="flex items-center gap-3">
                  <img src="images/monogram.png" alt="" className='w-16 h-auto' />
                  <div>
                    <p className="font-logo text-lg sm:text-3xl font-bold text-neutral-900">
                      {SALON_INFO.brandTitle}
                    </p>
                    <p className="font-logo-sub text-sm uppercase text-dark-pink">
                      {SALON_INFO.brandSubtitle}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest bg-white text-dark-pink px-3 py-1 rounded-full border border-pink-color/50">
                  WA Pass
                </span>
              </div>

              <dl className="space-y-3.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-900 text-sm font-bold uppercase tracking-wider">
                    Service:
                  </dt>
                  <dd className="font-semibold text-neutral-600 text-right">
                    {service}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-900 text-sm font-bold uppercase tracking-wider">
                    Stylist:
                  </dt>
                  <dd className="font-semibold text-neutral-600 text-right">
                    {stylist}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-900 text-sm font-bold uppercase tracking-wider">
                    Date &amp; Time:
                  </dt>
                  <dd className="font-semibold text-neutral-600 text-right">
                    {date || 'Select date'} · {timeSlot}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-900 text-sm font-bold uppercase tracking-wider">
                    Guest:
                  </dt>
                  <dd className="font-semibold text-neutral-600 text-right">
                    {name.trim() || 'Your name'}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-4 border-t border-dashed border-dark-pink/35 flex flex-wrap items-center justify-between gap-2 text-sm sm:text-base text-neutral-600">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-5 h-5 text-dark-pink" />
                {SALON_CONTACT.hours}
              </span>
              <span className="flex items-start gap-1.5">
                {SALON_CONTACT.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}