'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { HERO_SLIDES, getWhatsAppBookingUrl } from '@/data/salonData';

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((slide) => (slide + 1) % HERO_SLIDES.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrent((slide) => (slide === 0 ? HERO_SLIDES.length - 1 : slide - 1));
  };

  const handleNext = () => {
    setCurrent((slide) => (slide + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="Featured salon services"
      aria-roledescription="carousel"
      className="relative h-screen -top-18 w-full overflow-hidden bg-light-color font-sans text-[#262124] "
    >
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === current;

        return (
          <div
            key={slide.image}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${HERO_SLIDES.length}: ${slide.badge}`}
            aria-hidden={!isActive}
            inert={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
            }`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-position-[68%_center] md:bg-center"
              style={{ backgroundImage: `url("${slide.image}")` }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-[#F7DCE2]/95 via-[#F7DCE2]/80 to-[#F7DCE2]/90 md:bg-linear-to-r md:from-[#F7DCE2]/90 md:via-[#F7DCE2]/95 md:to-transparent"
            />

            <div className="relative mx-auto flex h-full max-w-7xl items-center px-6 py-24 sm:px-10 md:px-20">
              <div className="w-full max-w-3xl text-center md:text-left">
                <div className="mb-5 flex items-center justify-center gap-4 md:justify-start">
                  <span className="h-1 w-16 rounded-full bg-[#BE408E]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7D315F] sm:text-xs">
                    {slide.subTitle}
                  </span>
                </div>

                <h1 className="text-[clamp(2.5rem,8vw,4rem)] font-semibold uppercase leading-[1.04] tracking-tight text-neutral-600 sm:text-6xl md:text-7xl lg:text-[78px]">
                  {slide.titleWord1}
                  <span className="mt-1 block text-[#BE408E]">{slide.titleWord2}</span>
                </h1>

                <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-neutral-600 sm:text-base sm:leading-8 md:mx-0 md:text-lg">
                  {slide.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                  <a
                    href={getWhatsAppBookingUrl({
                      service: slide.badge,
                      tagline: slide.titleWord2,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#BE408E] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#BE408E]/20 transition-colors hover:bg-[#96246E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96246E] sm:px-6 sm:text-sm"
                  >
                    <FaWhatsapp className="h-4 w-4" />
                    Book Appointment
                  </a>
                  <Link
                    href="/services"
                    className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#262124]/35 bg-[#F7DCE2]/35 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#262124] transition-colors hover:border-[#BE408E] hover:bg-[#F7DCE2]/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96246E] sm:px-6 sm:text-sm"
                  >
                    Explore Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="absolute bottom-5 left-5 z-20 rounded-full border border-[#C59B4E]/35 bg-[#FFFDFC]/90 p-2.5 text-[#262124] shadow-sm transition-colors hover:bg-[#BE408E] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96246E] md:bottom-auto md:top-1/2 md:-translate-y-1/2"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next slide"
        className="absolute bottom-5 right-5 z-20 rounded-full border border-[#C59B4E]/35 bg-[#FFFDFC]/90 p-2.5 text-[#262124] shadow-sm transition-colors hover:bg-[#BE408E] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96246E] md:bottom-auto md:top-1/2 md:-translate-y-1/2"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div
        aria-label="Choose a slide"
        className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5"
      >
        {HERO_SLIDES.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === current ? 'true' : undefined}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current
                ? 'w-8 bg-[#BE408E]'
                : 'w-2 bg-[#262124]/25 hover:bg-[#262124]/45'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
