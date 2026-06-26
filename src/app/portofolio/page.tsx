import React from 'react';
import type { Metadata } from 'next';
import PortfolioGrid from '@/components/sections/PortfolioGrid';

export const metadata: Metadata = {
  title: 'Portfolio Proyek Kami | Atasi Digital',
  description: 'Lihat daftar portofolio proyek yang telah berhasil diselesaikan oleh Atasi Digital, mulai dari website instansi, sistem digital, e-commerce, hingga aplikasi mobile.',
};

export default function PortofolioPage() {
  return <PortfolioGrid />;
}
