'use client';

import { useState, type FormEvent } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import {
  Calendar,
  Check,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
} from 'lucide-react';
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
  const [mobileStep, setMobileStep] = useState(1);
  const [isMobileTicketExpanded, setIsMobileTicketExpanded] = useState(true);
  const [mobileValidationMessage, setMobileValidationMessage] = useState('');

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

  const handleMobileSubmit = (e: FormEvent<HTMLFormElement>) => {
    if (!name.trim() || !date) {
      e.preventDefault();
      setMobileStep(2);
      setMobileValidationMessage(
        !name.trim()
          ? 'Please enter your name before booking.'
          : 'Please choose a date before booking.'
      );
      return;
    }

    handleSubmit(e);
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
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-neutral-800 uppercase">
                Book Your Beauty <span className="text-dark-pink block mt-1">Appointment</span>
              </h2>
              <p className="text-sm sm:text-base ml-5 text-neutral-600 leading-relaxed max-w-xl">
                Choose your preferences and send the pre-filled pass
                straight to WhatsApp.
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleMobileSubmit}
          className="md:hidden bg-white/90 backdrop-blur-sm rounded-tl-[30px] rounded-br-[30px] rounded-tr-xl rounded-bl-xl border border-pink-color/40 pink-shadow p-4 pb-24 space-y-5"
        >
          <div className="relative overflow-hidden rounded-2xl border border-dashed border-[#C81D77]/25 bg-[#fdf2f7]/80 p-4">
            <span
              aria-hidden="true"
              className="absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-white"
            />
            <span
              aria-hidden="true"
              className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-white"
            />
            <button
              type="button"
              aria-expanded={isMobileTicketExpanded}
              onClick={() => setIsMobileTicketExpanded((expanded) => !expanded)}
              className="flex w-full items-center justify-between gap-3 text-left"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <img
                  src="/images/monogram.png"
                  alt=""
                  className="h-auto w-11 shrink-0"
                />
                <span className="min-w-0">
                  <span className="block font-logo text-xl font-bold leading-none text-neutral-900">
                    {SALON_INFO.brandTitle}
                  </span>
                  <span className="font-logo-sub mt-1 block text-[10px] uppercase tracking-wide text-dark-pink">
                    {SALON_INFO.brandSubtitle}
                  </span>
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-2">
                <span className="rounded-full border border-pink-color/50 bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-dark-pink">
                  WA Pass
                </span>
                <motion.span
                  animate={{ rotate: isMobileTicketExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-dark-pink"
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.span>
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isMobileTicketExpanded && (
                <motion.dl
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 overflow-hidden border-t border-dashed border-[#C81D77]/25 pt-3"
                >
                  {[
                    { label: 'Service', value: service },
                    { label: 'Stylist', value: stylist },
                    {
                      label: 'Date & Time',
                      value: `${date || 'Select date'} · ${timeSlot}`,
                    },
                    { label: 'Guest', value: name.trim() || 'Your name' },
                  ].map(({ label, value }) => (
                    <div key={label} className="min-w-0">
                      <dt className="text-[9px] font-bold uppercase tracking-widest text-dark-pink/75">
                        {label}
                      </dt>
                      <dd className="mt-0.5 truncate text-xs font-semibold text-neutral-700">
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={value}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18 }}
                            className="block truncate"
                          >
                            {value}
                          </motion.span>
                        </AnimatePresence>
                      </dd>
                    </div>
                  ))}
                </motion.dl>
              )}
            </AnimatePresence>
          </div>

          <LayoutGroup id="mobile-booking-steps">
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-pink-50 p-1">
              {[
                { number: 1, label: 'Service' },
                { number: 2, label: 'Details' },
                { number: 3, label: 'Time' },
              ].map(({ number, label }) => (
                <button
                  key={number}
                  type="button"
                  onClick={() => setMobileStep(number)}
                  aria-current={mobileStep === number ? 'step' : undefined}
                  className={`relative flex min-h-10 items-center justify-center gap-1 rounded-lg px-1.5 text-[11px] font-semibold transition-colors ${
                    mobileStep === number
                      ? 'text-dark-pink'
                      : 'text-neutral-500'
                  }`}
                >
                  {mobileStep === number && (
                    <motion.span
                      layoutId="bookingStepPill"
                      className="absolute inset-0 rounded-lg bg-white shadow-sm"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative z-10">{number}.</span>
                  <span className="relative z-10">{label}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mobileStep}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
            >
              {mobileStep === 1 && (
                <div>
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-dark-pink">
                    1. Service
                  </h3>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {BOOKING_SERVICES.map((item) => {
                      const selected = service === item;
                      return (
                        <motion.button
                          key={item}
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setService(item)}
                          className={`flex min-h-11 items-center justify-between gap-1 rounded-xl border px-2.5 py-2 text-left font-semibold transition-colors ${
                            selected
                              ? 'border-[#C81D77] bg-[#C81D77]/[0.07] text-neutral-900'
                              : 'border-pink-color/35 bg-white text-neutral-600'
                          }`}
                        >
                          <span>{item}</span>
                          {selected && (
                            <Check className="h-4 w-4 shrink-0 text-dark-pink" />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileStep(2)}
                    className="mt-4 w-full rounded-xl bg-dark-pink px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-dark-pink-hover"
                  >
                    Continue to Details →
                  </button>
                </div>
              )}

              {mobileStep === 2 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-dark-pink">
                    2. Guest &amp; Stylist
                  </h3>
                  <div>
                    <label
                      htmlFor="mobile-pass-name"
                      className="mb-1 block text-xs font-semibold text-neutral-700"
                    >
                      Your name
                    </label>
                    <input
                      id="mobile-pass-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setMobileValidationMessage('');
                      }}
                      placeholder="Your name"
                      className="h-11 w-full rounded-xl border border-pink-color/50 px-3.5 text-sm focus:border-dark-pink focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="mobile-pass-stylist"
                      className="mb-1 block text-xs font-semibold text-neutral-700"
                    >
                      Stylist
                    </label>
                    <select
                      id="mobile-pass-stylist"
                      value={stylist}
                      onChange={(e) => setStylist(e.target.value)}
                      className="h-11 w-full rounded-xl border border-pink-color/50 bg-white px-3.5 text-sm focus:border-dark-pink focus:outline-none"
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
                      htmlFor="mobile-pass-date"
                      className="mb-1 block text-xs font-semibold text-neutral-700"
                    >
                      Date
                    </label>
                    <div className="relative">
                      <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-dark-pink/70" />
                      <input
                        id="mobile-pass-date"
                        type="date"
                        required
                        value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          setMobileValidationMessage('');
                        }}
                        className="h-11 w-full rounded-xl border border-pink-color/50 pl-9 pr-3 text-sm focus:border-dark-pink focus:outline-none"
                      />
                    </div>
                  </div>
                  {mobileValidationMessage && (
                    <p role="alert" className="text-sm text-dark-pink">
                      {mobileValidationMessage}
                    </p>
                  )}
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setMobileStep(1)}
                      className="min-h-11 flex-1 rounded-xl border border-pink-color/40 px-3 text-sm font-semibold text-neutral-600"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!name.trim() || !date) {
                          setMobileValidationMessage(
                            !name.trim()
                              ? 'Please enter your name to continue.'
                              : 'Please choose a date to continue.'
                          );
                          return;
                        }
                        setMobileValidationMessage('');
                        setMobileStep(3);
                      }}
                      className="min-h-11 flex-[2] rounded-xl bg-dark-pink px-3 text-sm font-bold text-white"
                    >
                      Continue to Time →
                    </button>
                  </div>
                </div>
              )}

              {mobileStep === 3 && (
                <div>
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-dark-pink">
                    3. Time Slot &amp; Confirm
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {BOOKING_TIME_SLOTS.map((slot) => {
                      const selected = timeSlot === slot;
                      return (
                        <motion.button
                          key={slot}
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setTimeSlot(slot)}
                          className={`min-h-11 rounded-xl border px-3 py-2 text-sm font-bold transition-colors ${
                            selected
                              ? 'border-[#C81D77] bg-[#C81D77] text-white'
                              : 'border-pink-color/40 bg-white text-neutral-700'
                          }`}
                        >
                          {slot}
                        </motion.button>
                      );
                    })}
                  </div>
                  <div className="mt-4 space-y-2 rounded-xl bg-pink-50/80 p-3 text-xs text-neutral-600">
                    <p className="flex items-center gap-2 font-semibold">
                      <Clock className="h-4 w-4 shrink-0 text-dark-pink" />
                      {SALON_CONTACT.hours}
                    </p>
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-dark-pink" />
                      <span>{SALON_CONTACT.location}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileStep(2)}
                    className="mt-3 min-h-11 w-full rounded-xl border border-pink-color/40 text-sm font-semibold text-neutral-600"
                  >
                    ← Back
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <motion.button
            type="submit"
            whileTap={{ scale: 0.98 }}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-tl-[18px] rounded-br-[18px] rounded-tr-md rounded-bl-md bg-dark-pink px-4 py-3.5 text-center text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-dark-pink-hover"
          >
            <MessageCircle className="h-4 w-4 fill-current" />
            Open WhatsApp Booking
          </motion.button>
        </form>

        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-12 gap-7 items-stretch">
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