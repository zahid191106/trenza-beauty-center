import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Cinzel_Decorative, Quicksand } from 'next/font/google';
import { Footer, Navbar, TopBar } from "@/components";
import "./globals.css";
import StaticBookingBanner from "@/components/StaticBookingBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const trenzaSerif = Cinzel_Decorative({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-trenza-serif',
});

const trenzaSans = Quicksand({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-trenza-sans',
});

export const metadata: Metadata = {
  title: "Trenza Beauty Center",
  description:
    "Discover expert hair, skin, bridal, and beauty services at Trenza Beauty Center.",
  icons: {
    icon: [
      {
        url: '/images/monogram.svg?v=2',
        type: 'image/svg+xml',
        sizes: 'any',
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${trenzaSerif.variable} ${trenzaSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <TopBar />
        <Navbar />
        {children}
        <StaticBookingBanner />
        <Footer />
      </body>
    </html>
  );
}
