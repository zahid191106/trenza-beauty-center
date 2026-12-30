import type { Metadata } from 'next';
import AboutUsContent from '@/components/pages/AboutUsContent';

export const metadata: Metadata = {
  title: 'About Us | TRENZA Beauty Center Abu Dhabi',
  description:
    'Discover TRENZA Beauty Center Salon and Henna Lounge, a ladies-only salon on Airport Road in Al Nahyan, Zone 1, beside Al Wahda Mall in Abu Dhabi.',
  alternates: {
    canonical: '/about-us',
  },
};

export default function AboutUsPage() {
  return <AboutUsContent />;
}