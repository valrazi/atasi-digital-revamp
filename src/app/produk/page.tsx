import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import produkImg from '@/assets/image/produk.png';

export const metadata: Metadata = {
  title: 'Produk Kami | Atasi Digital',
  description: 'Temukan produk-produk unggulan dari Atasi Digital yang dirancang khusus untuk mempercepat pertumbuhan bisnis dan produktivitas Anda.',
};

export default function Produk() {
  return (
    <div className="relative flex flex-col items-center text-center">

      {/* Background Atas */}
      <div className="w-full min-h-[40vh] flex flex-col justify-center items-center px-4">
        <h1 className="mb-4 text-2xl font-extrabold uppercase text-brand-pink">
          Produk Kami
        </h1>
        <p className="max-w-2xl text-base font-medium text-brand-orange md:text-lg">
          Produk unggulan untuk kebutuhan anda
        </p>
      </div>

      {/* Konten Produk */}
      <div className="relative z-10 w-full pt-10 pb-16">
        {/* Background putih sejajar */}
        <div className="absolute top-[160px] md:top-[160px] bottom-0 left-0 right-0 bg-white z-0"></div>
        {/* Gradient ke footer */}
        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-[110px]">
          {/* Gambar dengan offset yang seragam */}
          <div className="flex justify-center -mt-16">
            <Image
              src={produkImg}
              alt="Produk"
              className="object-contain w-72 md:w-96 drop-shadow-xl"
              priority
            />
          </div>
        </div>
      </div>

    </div>
  );
}
