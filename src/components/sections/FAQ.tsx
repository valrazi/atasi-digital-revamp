"use client";

import React, { useState } from 'react';

const FAQItem: React.FC<{
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}> = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className="mb-3">
      <button
        className={`w-full text-left px-4 py-3 flex justify-between items-center rounded-lg transition-all font-semibold text-sm
          ${isOpen
            ? 'bg-gradient-to-r from-[#FF9100] to-[#C52067] text-white shadow-md'
            : 'bg-[#C2185B] text-white hover:bg-[#D81B60]'
          }`}
        onClick={onToggle}
      >
        <span>{question}</span>

        <span
          className={`w-7 h-7 flex items-center justify-center rounded-full text-white font-bold transition-all shrink-0 ml-2
            ${isOpen ? 'bg-white/30 text-white' : 'bg-white/20 text-white'}`}
        >
          {isOpen ? '-' : '+'}
        </span>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out px-4 
          ${isOpen ? 'max-h-60 py-3 opacity-100' : 'max-h-0 py-0 opacity-0'} rounded-lg`}
        style={{
          background: isOpen ? 'linear-gradient(90deg, rgba(255,145,0,0.08), rgba(197,32,103,0.08))' : 'transparent'
        }}
      >
        <p className="text-xs leading-relaxed text-gray-600 md:text-sm">
          {answer}
        </p>
      </div>
    </div>
  );
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Bagaimana cara menggunakan jasa Atasi Digital?",
      answer: "Cukup hubungi kami melalui WhatsApp atau isi form konsultasi di halaman Kontak. Tim konsultan IT kami siap membantu menganalisis kebutuhan spesifik bisnis Anda."
    },
    {
      question: "Apa saja layanan utama yang ditawarkan Atasi Digital?",
      answer: "Kami melayani konsultasi IT, pembuatan website (company profile, e-commerce, portal berita, custom web app), pembuatan aplikasi mobile (iOS & Android), serta sistem chatbot cerdas & integrasi AI."
    },
    {
      question: "Berapa lama waktu pengerjaan project?",
      answer: "Waktu pengerjaan bergantung pada kompleksitas fitur. Website profil perusahaan umumnya membutuhkan waktu 1-2 minggu, sedangkan sistem kustom, e-commerce besar, aplikasi mobile, atau chatbot kustom memakan waktu 1-3 bulan."
    },
    {
      question: "Bagaimana dengan sistem pembayaran?",
      answer: "Kami menawarkan opsi pembayaran yang ramah anggaran. Klien dapat melakukan pembayaran uang muka (DP) sebesar 50% di awal proyek, dan pelunasan 50% sisanya dilakukan setelah proyek rampung."
    },
    {
      question: "Apakah Atasi Digital menyediakan revisi dan pemeliharaan?",
      answer: "Tentu. Semua paket layanan kami sudah mencakup kuota revisi selama masa pengembangan, serta garansi pemeliharaan (maintenance) pasca-rilis untuk memastikan sistem berjalan lancar."
    },
    {
      question: "Apakah produk website yang dibuat sudah SEO-friendly?",
      answer: "Ya, kami membangun website dan web app dengan struktur ramah mesin pencari (SEO-friendly) untuk mempermudah visibilitas bisnis Anda di Google. Kami juga menggunakan teknologi modern seperti Next.js untuk performa loading super cepat."
    }
  ];

  const handleToggle = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section className="px-4 pt-16 bg-white sm:px-6 lg:px-[110px]" id="faq">

      {/* HEADER */}
      <div className="max-w-3xl mx-auto mb-12 text-center">
        <div className="w-full text-center">
          <span className="inline-block px-6 
            bg-gradient-to-r from-[#C52067] to-[#FF9100] 
            bg-clip-text text-transparent text-base md:text-lg font-bold tracking-widest uppercase">
            FAQ
          </span>
        </div>

        <h2 className="text-xl font-extrabold md:text-xl text-brand-pink">
          Pertanyaan Umum
        </h2>

        <h2 className="text-xl font-extrabold md:text-xl text-brand-orange">
          Klien Atasi Digital
        </h2>
      </div>

      {/* CONTENT */}
      <div className="grid max-w-5xl grid-cols-1 gap-4 pb-20 mx-auto md:grid-cols-2 md:gap-6">

        <div>
          {faqs.slice(0, 3).map((faq, idx) => (
            <FAQItem 
              key={idx} 
              question={faq.question} 
              answer={faq.answer} 
              isOpen={openIndex === idx}
              onToggle={() => handleToggle(idx)}
            />
          ))}
        </div>

        <div>
          {faqs.slice(3, 6).map((faq, idx) => (
            <FAQItem 
              key={idx+3} 
              question={faq.question} 
              answer={faq.answer} 
              isOpen={openIndex === idx+3}
              onToggle={() => handleToggle(idx+3)}
            />
          ))}
        </div>

      </div>

    </section>
  );
}