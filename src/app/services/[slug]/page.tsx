import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check, Clock, Sparkles } from 'lucide-react';
import ServiceBookingCard from '@/components/ServiceBookingCard';
import { SALON_INFO } from '@/data/salonData';
import {
  ALL_SALON_SERVICES,
  getRelatedServices,
  getServiceBySlug,
} from '../servicesData';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ALL_SALON_SERVICES.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: 'Service Not Found | TRENZA Beauty Center' };
  }

  const title = `${service.name} in Abu Dhabi | TRENZA Beauty Center`;

  return {
    title,
    description: service.seoDescription,
    keywords: service.keywords,
    openGraph: {
      title,
      description: service.seoDescription,
      type: 'website',
      siteName: SALON_INFO.name,
    },
    twitter: {
      card: 'summary',
      title,
      description: service.seoDescription,
    },
  };
}

function ServiceDetailFallback() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading service details"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto space-y-14">
        <div className="h-4 w-40 animate-pulse rounded bg-light-color" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-7 space-y-7">
            <div className="aspect-[16/10] animate-pulse rounded-tl-[36px] rounded-br-[36px] bg-light-color" />
            <div className="space-y-4">
              <div className="h-8 w-2/3 animate-pulse rounded bg-light-color" />
              <div className="h-4 w-full animate-pulse rounded bg-light-color" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-light-color" />
            </div>
          </div>
          <div className="lg:col-span-5 min-h-80 animate-pulse rounded-tl-[26px] rounded-br-[26px] bg-light-color" />
        </div>
      </div>
    </main>
  );
}

export default function ServiceDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<ServiceDetailFallback />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = getRelatedServices(service, 3);

  return (
    <main className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-x-clip">
      <img
        src="/images/leaf-up.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute top-14 -left-6 w-28 md:w-36 h-auto opacity-80 z-0"
      />
      <img
        src="/images/leaf-down.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute bottom-8 -right-6 w-28 md:w-36 h-auto opacity-80 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-14">
        {/* Breadcrumb Back Link */}
        <div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-neutral-600 hover:text-dark-pink transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Services
          </Link>
        </div>

        {/* Main 2-Column Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-7">
            <div className="relative aspect-[16/10] rounded-tl-[36px] rounded-br-[36px] rounded-tr-[10px] rounded-bl-[10px] border border-pink-color/45 pink-shadow overflow-hidden bg-light-color">
              <img
                src={service.image}
                alt={service.name}
                className="w-full h-full object-cover object-center"
              />
              {service.popular && (
                <span className="absolute top-4 left-4 inline-flex items-center gap-1 bg-dark-pink text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  Most Requested
                </span>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="h-12 w-[2px] bg-dark-pink/80 shrink-0"
                />
                <div>
                  <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-dark-pink">
                    {service.category}
                  </p>
                  <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 uppercase leading-tight">
                    {service.name}
                  </h1>
                </div>
              </div>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {service.summary}
              </p>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {service.details}
              </p>
              <p className="text-xs sm:text-sm text-neutral-500">
                Visit {SALON_INFO.name} at {SALON_INFO.address}.
              </p>
            </div>

            {/* What's Included */}
            <div className="bg-white rounded-tl-[26px] rounded-br-[26px] rounded-tr-[6px] rounded-bl-[6px] border border-pink-color/35 pink-shadow p-6">
              <h2 className="text-sm font-extrabold tracking-wider uppercase text-neutral-900 mb-4">
                What&apos;s Included
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-neutral-700">
                {service.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 bg-light-color/45 px-3.5 py-2.5 rounded-xl"
                  >
                    <Check className="w-4 h-4 text-dark-pink shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ServiceBookingCard service={service} />
          </div>
        </div>

        {/* Related Services */}
        <section className="pt-8 border-t border-pink-color/35 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide text-neutral-900 uppercase">
              Pair With Another Service
            </h2>
            <Link
              href="/services"
              className="text-xs font-bold tracking-wider uppercase text-dark-pink hover:underline"
            >
              View All 12
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/services/${item.id}`}
                className="group bg-white rounded-tl-[24px] rounded-br-[24px] rounded-tr-[6px] rounded-bl-[6px] border border-pink-color/35 pink-shadow overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[16/9] bg-light-color overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="text-base font-extrabold text-neutral-900 group-hover:text-dark-pink transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-neutral-500 mt-1 line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-dark-pink">{item.price}</span>
                    <span className="inline-flex items-center gap-1 text-neutral-500">
                      <Clock className="w-3.5 h-3.5 text-dark-pink/75" />
                      {item.duration}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}