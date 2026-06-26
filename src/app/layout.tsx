import React from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Atasi Digital | Konsultan IT, Pembuatan Website, Mobile App & Chatbot AI',
  description: 'Atasi Digital adalah partner IT consultant terpercaya. Kami melayani pembuatan website profesional, pengembangan aplikasi mobile (iOS/Android), dan sistem chatbot AI untuk transformasi bisnis Anda.',
  keywords: [
    'IT Consultant',
    'Konsultan IT',
    'Jasa Pembuatan Website',
    'Pembuatan Website Depok',
    'Aplikasi Mobile',
    'Developer Android iOS',
    'Chatbot AI',
    'Atasi Digital',
    'UI/UX Design',
    'Desain Grafis',
  ],
  authors: [{ name: 'Atasi Digital' }],
  creator: 'Atasi Digital',
  publisher: 'Atasi Digital',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://atasidigital.com',
    title: 'Atasi Digital | Konsultan IT & Transformasi Bisnis Digital',
    description: 'Solusi digital terpercaya untuk pembuatan website, aplikasi mobile, dan chatbot pintar berbasis AI.',
    siteName: 'Atasi Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atasi Digital | Konsultan IT & Solusi Digital',
    description: 'Jasa pembuatan website, mobile app, dan chatbot pintar berbasis AI.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col font-sans bg-[#FFF5F0] antialiased">
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
