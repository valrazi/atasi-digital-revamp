import React from 'react';
import Link from 'next/link';
import posting1 from '@/assets/image/posting1.png';
import posting2 from '@/assets/image/posting2.png';
import posting3 from '@/assets/image/posting3.png';

export default function Hero() {
  return (
    <section className="bg-[#FFF5F0] pt-5 pb-10 px-4 sm:px-6">
      <div className="flex flex-col items-center mx-auto text-center max-w-6xl">

        {/* Sub Title */}
        <h2 className="mb-2 text-sm font-bold tracking-wide text-gray-700 uppercase md:text-lg">
          IT Consultant & Solusi Digital
        </h2>

        {/* Title */}
        <div className="mb-3 space-y-1">
          <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-brand-pink">
            Partner Terpercaya untuk
          </h1>
          <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-brand-orange">
            Website, Aplikasi Mobile & Chatbot
          </h1>
        </div>

        {/* Description */}
        <p className="max-w-xl mb-5 text-xs md:text-sm text-black leading-relaxed">
          Atasi Digital membantu bisnis Anda bertransformasi ke ranah digital secara profesional. Kami merancang dan membangun website modern, aplikasi mobile yang responsif, hingga sistem chatbot pintar berbasis AI.
        </p>

        {/* Button */}
        <Link
          href="/kontak"
          className="inline-flex items-center justify-center px-4 py-2 
          bg-gradient-to-r from-[#FF9100] to-[#C52067] 
          text-white rounded-xl font-semibold text-sm 
          hover:opacity-90 transition-all hover:scale-105 
          shadow-md shadow-orange-500/20 mb-5"
        >
          Konsultasi Sekarang!
        </Link>

        {/* Image */}
        <div className="flex flex-wrap items-center justify-center gap-3">

          <img
            src={posting1.src}
            alt="Mockup 1"
            className="w-[45%] md:w-[25%] object-contain rounded-xl shadow-lg animate-fade-up 
            animate-float-slow"
          />

          <img
            src={posting2.src}
            alt="Mockup 2"
            className="w-[17%] md:w-[9%] object-contain rounded-xl shadow-lg 
            animate-fade-up"
            style={{ animationDelay: '0.2s' }}
          />

          <img
            src={posting3.src}
            alt="Mockup 3"
            className="w-[45%] md:w-[25%] object-contain rounded-xl shadow-lg 
            animate-fade-up animate-float-slow"
            style={{ animationDelay: '0.4s' }}
          />

        </div>

      </div>
    </section>
  );
}