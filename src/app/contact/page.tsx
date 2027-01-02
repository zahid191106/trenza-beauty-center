import type { Metadata } from 'next';
import ContactPageClient from './ContactPageClient';

export const metadata: Metadata = {
  title: 'Contact Us & Location | TRENZA Beauty Center Abu Dhabi',
  description:
    'Contact our ladies-only salon and henna lounge at Airport Road, Al Nahyan, Zone 1, Taghreed Tower, beside Al Wahda Mall in Abu Dhabi.',
  alternates: {
    canonical: '/contact',
  },
};

const salonStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  name: 'Trenza Beauty Center Salon and Henna Lounge',
  telephone: '+971 56 601 9488',
  email: 'trenza.ladies@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Airport Rd, Al Nahyan, Zone 1, Taghreed Tower',
    addressLocality: 'Abu Dhabi',
    addressCountry: 'AE',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '10:00',
      closes: '22:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: 4.4,
    reviewCount: 74,
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(salonStructuredData).replace(/</g, '\\u003c'),
        }}
      />
      <ContactPageClient />
    </>
  );
}
