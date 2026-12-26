'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import Image from 'next/image';
import { getWhatsAppBookingUrl } from '@/data/salonData';

const FAQ_ITEMS = [
  {
    id: 'ladies-only-privacy',
    question: 'Is TRENZA Beauty Center a ladies-only salon with private rooms?',
    answer:
      'Yes. Our dedicated ladies-only suite includes private treatment rooms for Moroccan bath, massage, waxing, and facials, so you can enjoy your service in comfort and privacy.',
  },
  {
    id: 'installment-payments',
    question: 'Do you accept Tabby and Tamara installment payments?',
    answer:
      'Yes. At reception, you can split salon packages and treatments into 4 interest-free payments through Tabby or Tamara.',
  },
  {
    id: 'home-service-areas',
    question: 'Which areas in Abu Dhabi do you cover for Home Service?',
    answer:
      'Our home nail and massage visits cover Al Wahda, Al Nahyan, Corniche, Al Reem Island, Saadiyat, and nearby Abu Dhabi neighborhoods.',
  },
  {
    id: 'parking',
    question: 'Where can I park when visiting your Taghreed Tower branch?',
    answer:
      'Convenient parking options are available beside Al Wahda Mall and around Taghreed Tower in Al Nahyan Zone 1.',
  },
  {
    id: 'whatsapp-booking',
    question: 'How do I reschedule or customize a WhatsApp booking?',
    answer:
      'Message our team on WhatsApp at +971 56 6019 488. We confirm available slots immediately and can help customize your booking or arrange a flexible reschedule.',
  },
];

function FaqHeader() {
  return (
    <div className="flex items-start gap-4 sm:gap-5">
      <span
        aria-hidden="true"
        className="mt-1 h-6 w-1 shrink-0 rounded-full bg-[#C81D77]"
      />
      <div>
        <h2 className="text-3xl font-semibold uppercase tracking-tight text-neutral-800 sm:text-4xl lg:text-[42px]">
          COMMON <span className="text-[#C81D77]">QUESTIONS</span>
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
          Quick answers about bookings, payments, ladies-only privacy, and home
          services in Abu Dhabi.
        </p>
      </div>
    </div>
  );
}

function WhatsAppCta({ className = '' }: { className?: string }) {
  return (
    <a
      href={getWhatsAppBookingUrl({ service: 'Questions about salon services' })}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#C81D77] px-5 py-3 text-center text-[10px] font-bold tracking-[0.1em] text-white shadow-md transition-colors hover:bg-dark-pink-hover sm:text-xs ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      STILL HAVE QUESTIONS? CHAT ON WHATSAPP
    </a>
  );
}

function FaqAccordion({
  openItemId,
  onToggle,
  idPrefix,
}: {
  openItemId: string | null;
  onToggle: (itemId: string) => void;
  idPrefix: string;
}) {
  return (
    <div className="space-y-3">
      {FAQ_ITEMS.map((item) => {
        const isOpen = openItemId === item.id;
        const answerId = `${idPrefix}-answer-${item.id}`;

        return (
          <motion.article
            key={item.id}
            layout
            className="overflow-hidden rounded-2xl border border-[#C81D77]/15 bg-white/85 shadow-sm backdrop-blur-md"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={answerId}
              onClick={() => onToggle(item.id)}
              className="flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5"
            >
              <span className="text-sm font-bold leading-snug text-neutral-800 sm:text-base">
                {item.question}
              </span>
              <motion.span
                aria-hidden="true"
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C81D77]/10 text-xl font-medium leading-none text-[#C81D77]"
              >
                +
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={answerId}
                  key={answerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    height: { duration: 0.28, ease: 'easeInOut' },
                    opacity: { duration: 0.2 },
                  }}
                  className="overflow-hidden"
                >
                  <p className="px-4 pb-5 text-sm leading-relaxed text-neutral-600 sm:px-5">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        );
      })}
    </div>
  );
}

export default function FaqSection() {
  const [openItemId, setOpenItemId] = useState<string | null>(FAQ_ITEMS[0].id);
  const handleToggle = (itemId: string) => {
    setOpenItemId((currentId) => (currentId === itemId ? null : itemId));
  };

  return (
    <section
      id="faqs"
      className="relative overflow-hidden bg-[#FCE7F0]/55 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <Image
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        width={230}
        height={148}
        className="pointer-events-none absolute -left-10 top-10 z-0 hidden h-auto w-36 opacity-70 sm:block lg:w-64"
      />
      <Image
        src="/images/leaf-up.png"
        alt=""
        aria-hidden="true"
        width={291}
        height={197}
        className="pointer-events-none absolute -right-8 bottom-10 z-0 hidden h-auto w-32 opacity-70 sm:block lg:w-52"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="hidden md:grid md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4 flex flex-col items-start gap-6">
            <FaqHeader />
            <p className="rounded-full border border-[#C81D77]/15 bg-white/75 px-4 py-2 text-[10px] font-semibold leading-relaxed text-neutral-600 shadow-sm sm:text-xs">
              Ladies-Only • Tabby &amp; Tamara • Instant WhatsApp
            </p>
            <WhatsAppCta className="mt-auto w-full" />
          </div>
          <div className="md:col-span-8">
            <FaqAccordion
              idPrefix="desktop"
              openItemId={openItemId}
              onToggle={handleToggle}
            />
          </div>
        </div>

        <div className="block pb-24 md:hidden">
          <FaqHeader />
          <div className="mt-7">
            <FaqAccordion
              idPrefix="mobile"
              openItemId={openItemId}
              onToggle={handleToggle}
            />
          </div>
          <WhatsAppCta className="mt-6 w-full" />
        </div>
      </div>
    </section>
  );
}
