import type { Metadata } from 'next';
import AboutUsContent from '@/components/pages/AboutUsContent';

export const metadata: Metadata = {
  title: 'About Us | TRENZA Beauty center Abu Dhabi',
  description:
    'Learn about TRENZA Beauty center in Al Nahyan Zone 1, Taghreed Tower, beside Al Wahda Mall, Abu Dhabi. Explore our hair, nail, lash, facial, Moroccan bath, and Japanese headspa services.',
};

export default function AboutUsPage() {
  return <AboutUsContent />;
}