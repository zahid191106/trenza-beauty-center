import type { Metadata } from 'next';
import TeamPageClient from './TeamPageClient';

export const metadata: Metadata = {
  title: 'Our Team & Specialists | TRENZA Beauty Center Abu Dhabi',
  description:
    'Meet the hair, nail, Moroccan bath, and beauty specialists at TRENZA Beauty Center beside Al Wahda Mall in Abu Dhabi.',
  alternates: {
    canonical: '/team',
  },
};

export default function TeamPage() {
  return <TeamPageClient />;
}