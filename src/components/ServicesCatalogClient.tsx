'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Check, Clock, Search, Sparkles } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import {
  ALL_SALON_SERVICES,
  SALON_SERVICE_CATEGORIES,
  type SalonServiceCategory,
} from '@/app/services/servicesData';
import { getWhatsAppBookingUrl } from '@/data/salonData';

export default function ServicesCatalogClient() {
  const [activeCategory, setActiveCategory] =
    useState<SalonServiceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_SALON_SERVICES.filter((service) => {
      const matchesCategory =
        activeCategory === 'All' || service.category === activeCategory;
      const matchesQuery =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.summary.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Filter Pills + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {SALON_SERVICE_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2.5 text-xs font-bold tracking-wider uppercase rounded-tl-[16px] rounded-br-[16px] rounded-tr-[4px] rounded-bl-[4px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-dark-pink border-dark-pink text-white'
                    : 'bg-white border-pink-color/50 text-neutral-700 hover:border-dark-pink hover:text-dark-pink'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <label className="relative block w-full md:w-72">
          <span className="sr-only">Search services</span>
          <Search className="w-4 h-4 text-dark-pink/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search headspa, nails, facial..."
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-white border border-pink-color/50 rounded-xl focus:outline-none focus:border-dark-pink"
          />
        </label>
      </div>

      {/* Services Grid */}
      {filteredServices.length === 0 ? (
        <div className="bg-light-color/50 border border-pink-color/40 rounded-2xl p-10 text-center space-y-3">
          <p className="text-sm font-bold text-neutral-800">
            No matching services found.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              setSearchQuery('');
            }}
            className="inline-flex items-center justify-center bg-dark-pink hover:bg-dark-pink-hover text-white text-xs font-bold tracking-wider uppercase px-5 py-2.5 rounded-tl-[14px] rounded-br-[14px] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="group bg-white rounded-tl-[26px] rounded-br-[26px] rounded-tr-[6px] rounded-bl-[6px] border border-pink-color/35 pink-shadow overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="relative aspect-[16/10] bg-light-color overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {service.popular && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-dark-pink text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full">
                      <Sparkles className="w-3 h-3" />
                      Popular
                    </span>
                  )}
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-2">
                    <span className="text-dark-pink">{service.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-dark-pink/75" />
                      {service.duration}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <h2 className="text-lg font-extrabold text-neutral-900 leading-snug">
                      {service.name}
                    </h2>
                    <span className="shrink-0 text-sm sm:text-base font-extrabold text-dark-pink whitespace-nowrap">
                      {service.price}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                    {service.summary}
                  </p>

                  <ul className="space-y-1.5 text-xs text-neutral-700">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-dark-pink shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                </div>
              </div>

              <div className="flex flex-col md:flex-row md:gap-4 px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-dashed border-pink-color/35">
                <a
                  href={getWhatsAppBookingUrl({
                    service: `${service.name} (${service.price})`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-full inline-flex gap-3 items-center justify-center border border-dark-pink text-white bg-dark-pink hover:bg-dark-pink-hover text-sm font-bold tracking-[0.12em] uppercase px-5 py-3 rounded-tl-[18px] rounded-br-[18px] rounded-tr-[4px] rounded-bl-[4px] transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  Book
                </a>
                <Link
                    href={`/services/${service.id}`}
                    className="mt-4 w-full inline-flex items-center justify-center border border-dark-pink text-dark-pink hover:bg-dark-pink hover:text-white text-sm font-bold tracking-[0.12em] uppercase px-5 py-3 rounded-tl-[18px] rounded-br-[18px] rounded-tr-[4px] rounded-bl-[4px] transition-colors"
                  >
                    View Details
                  </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}