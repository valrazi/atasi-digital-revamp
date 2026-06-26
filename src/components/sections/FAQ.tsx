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
          className={`w-7 h-7 flex items-center justify-center rounded-full text-white font-bold transition-all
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

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Bagaimana cara menggunakan jasa Atasi Digital?",
      answer: "Cukup hubungi kami melalui WhatsApp atau isi form konsultasi di website. Kami akan bantu dari awal hingga selesai."
    },
    {
      question: "Bagaimana dengan sistem pembayaran?",
      answer: "Waktu pengerjaan bergantung pada kompleksitas fitur. Website company profile umumnya 1-2 minggu, sementara e-commerce dan aplikasi kustom dapat memakan waktu 1-3 bulan."
    },
    {
      question: "Berapa lama waktu pengerjaan project?",
      answer: "Tentu. Setiap paket sudah termasuk siklus revisi agar hasil akhir sesuai dengan ekspektasi visual maupun fungsional Anda."
    },
    {
      question: "Apakah Atasi Digital menyediakan revisi?",
      answer: "Ya, kami membangun website dengan struktur yang SEO-friendly. Kami juga menawarkan layanan SEO berkelanjutan sebagai layanan tambahan."
    },
    {
      question: "Apakah bisa konsultasi sebelum memesan jasa?",
      answer: "Keamanan adalah prioritas kami. Semua pembuatan web dan aplikasi dilengkapi standar enkripsi SSL dan penanganan server yang handal."
    },
    {
      question: "Apakah Atasi Digital menerima berbagai jenis project?",
      answer: "Sangat bisa. Tim Desainer UI/UX kami akan membuat purwarupa desain yang spesifik mengikuti brand guidelines yang Anda miliki."
    }
  ];

  const handleToggle = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null); // klik lagi untuk menutup
    } else {
      setOpenIndex(index); // buka item baru & tutup item lama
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
          Client Atasi Digital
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
};

export default FAQ;