import type { Metadata } from 'next';
import ContactUsContent from '@/components/pages/ContactUsContent';
import { SALON_INFO } from '@/data/salonData';

export const metadata: Metadata = {
  title: `Contact Us | ${SALON_INFO.name}`,
  description:
    'Contact TRENZA Beauty Center in Abu Dhabi by WhatsApp, phone, or email. View our address, opening hours, and directions.',
};

export default function ContactUsPage() {
  return <ContactUsContent />;
}
