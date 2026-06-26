"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

import portfolio1 from '@/assets/image/portfolio1.png';
import portfolio2 from '@/assets/image/portfolio2.png';
import portfolio3 from '@/assets/image/portfolio3.png';
import portfolio4 from '@/assets/image/portfolio4.png';
import portfolio5 from '@/assets/image/portfolio5.png';
import portfolio6 from '@/assets/image/portfolio6.png';
import portfolio7 from '@/assets/image/portfolio7.png';
import portfolio8 from '@/assets/image/portfolio8.png';
import portfolio9 from '@/assets/image/portfolio9.png';

const portfolioData = [
  { img: portfolio1, title: "Bethel Christian High School Website" },
  { img: portfolio2, title: "Bocorocco Entrepreneurship Website" },
  { img: portfolio3, title: "Smart Posyandu Website" },
  { img: portfolio4, title: "Jeda Kopi : QR Code-Based Digital Ordering System" },
  { img: portfolio5, title: "E-Commerce Electronic Platform" },
  { img: portfolio6, title: "Digital Atasi App Landing Page and Transactions" },
  { img: portfolio7, title: "E-Commerce Davoz Bakery Website" },
  { img: portfolio8, title: "Posyandu Gelatik Mobile Application" },
  { img: portfolio9, title: "E-Recruitment BSI Syariah Website" },
];

export default function PortfolioGrid() {
  const [selectedItem, setSelectedItem] = useState<null | { img: any; title: string }>(null);

  return (
    <>
      {/* ====== SECTION ====== */}
      <section className="relative flex flex-col items-center text-center">

        {/* Background Atas */}
        <div className="w-full min-h-[40vh] flex flex-col justify-center items-center px-4">
          <h1 className="mb-4 text-2xl font-extrabold uppercase text-brand-pink">
            Portfolio
          </h1>
          <p className="max-w-2xl text-base font-medium text-brand-orange md:text-lg">
            Beberapa Proyek yang Telah Kami Kerjakan
          </p>
        </div>

        {/* Grid Portofolio */}
        <div className="relative z-10 w-full pt-10">
          {/* Background putih mulai agak bawah dari gambar baris pertama */}
          <div className="absolute top-[160px] md:top-[160px] bottom-0 left-0 right-0 bg-white z-0"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-[110px]">

            {/* Grid */}
            <div className="grid grid-cols-1 gap-8 -mt-16 sm:grid-cols-2 md:grid-cols-3 md:gap-12">

              {portfolioData.map((item, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedItem(item)}
                  className="p-4 transition duration-300 bg-white shadow-md cursor-pointer group rounded-xl hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="p-3 bg-white rounded-lg relative overflow-hidden">
                    <Image
                      src={item.img}
                      alt={item.title}
                      className="object-cover w-full transition duration-300 rounded-md h-44 md:h-48 group-hover:scale-105"
                      placeholder="blur"
                    />
                  </div>
                  <div className="mt-4">
                    <h3 className="text-sm font-semibold leading-snug text-gray-800 md:text-base">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>

        {/* Background Bawah / Gradient */}
        <div className="relative z-0 w-full h-32 -mt-8">
          <div className="absolute inset-0 bg-white"></div>
          <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </section>

      {/* ====== MODAL ====== */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-sm p-5 bg-white shadow-lg rounded-2xl md:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* TOMBOL CLOSE (RELATIF KE CONTAINER MODAL) */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 p-1 text-white transition bg-yellow-400 rounded-full shadow-lg hover:bg-yellow-500 z-20"
            >
              <X size={18} />
            </button>

            {/* HEADER MODAL */}
            <div className="flex justify-center mb-3">
              <h2 className="text-xs font-semibold leading-snug text-center text-gray-800 md:text-sm break-words max-w-[85%]">
                {selectedItem.title}
              </h2>
            </div>

            {/* IMAGE */}
            <div className="relative w-full h-64 md:h-72">
              <Image
                src={selectedItem.img}
                alt={selectedItem.title}
                fill
                className="object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
