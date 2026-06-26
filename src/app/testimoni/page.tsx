import React from 'react';
import type { Metadata } from 'next';
import TestimoniClient from '@/components/sections/TestimoniClient';

export const metadata: Metadata = {
  title: 'Testimoni & Review Klien | Atasi Digital',
  description: 'Temukan apa kata klien kami mengenai hasil kerja Atasi Digital. Komitmen kami adalah menghadirkan solusi teknologi terbaik bagi bisnis Anda.',
};

export default function TestimoniPage() {
  return <TestimoniClient />;
}
