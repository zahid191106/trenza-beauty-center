import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Clock3 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { getWhatsAppBookingUrl, SALON_INFO } from '@/data/salonData';

export const metadata: Metadata = {
  title: `About Us | ${SALON_INFO.name}`,
  description: 'Learn more about TRENZA Beauty Center. This page is coming soon.',
};

export default function AboutUsPage() {
  return (
    <main className="relative isolate min-h-[calc(100vh-18rem)] overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.78),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(201,65,140,0.12),transparent_34%)]"
      />
      <Image
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        width={176}
        height={176}
        className="pointer-events-none absolute -left-10 top-8 -z-10 hidden w-32 opacity-75 sm:block md:w-44"
      />
      <Image
        src="/images/leaf-up.png"
        alt=""
        aria-hidden="true"
        width={192}
        height={192}
        className="pointer-events-none absolute -bottom-8 -right-8 -z-10 hidden w-36 opacity-75 sm:block md:w-48"
      />

      <section className="mx-auto flex min-h-[520px] max-w-5xl items-center justify-center">
        <div className="relative w-full overflow-hidden rounded-[32px] border border-white/70 bg-white/65 px-6 py-12 text-center shadow-[0_24px_70px_rgba(190,64,142,0.14)] backdrop-blur-sm sm:px-12 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 h-1 w-44 -translate-x-1/2 rounded-b-full bg-dark-pink"
          />

          <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-pink-color/50 bg-light-color/80 text-dark-pink shadow-pink-shadow">
            <Clock3 className="h-9 w-9" strokeWidth={1.7} />
          </div>

          <p className="mb-3 font-logo-sub text-[11px] font-bold uppercase tracking-[0.28em] text-dark-pink">
            Our Story
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold uppercase leading-[1.08] tracking-[0.04em] text-neutral-900 sm:text-5xl lg:text-[64px]">
            Coming Soon
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-neutral-600 sm:text-base">
            We are putting together a closer look at the heart, team, and
            experience behind TRENZA Beauty Center. Please check back soon.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex w-full items-center justify-center gap-2 rounded-tl-[18px] rounded-br-[18px] rounded-tr-[4px] rounded-bl-[4px] border border-dark-pink/30 bg-white/70 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-dark-pink transition-colors hover:border-dark-pink hover:bg-white sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <a
              href={getWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-tl-[18px] rounded-br-[18px] rounded-tr-[4px] rounded-bl-[4px] bg-dark-pink px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-dark-pink-hover sm:w-auto"
            >
              <FaWhatsapp className="h-4 w-4" />
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}