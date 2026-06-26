import React from 'react';
import visimisiImg from '@/assets/image/visimisi.png';

export default function VisionMission() {
  return (
    <section  className="bg-gradient-to-r from-brand-pink via-brand-pink via-70% to-[#FF9100] rounded-t-[2.5rem] md:rounded-t-[6rem] overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-[110px] py-10 md:py-10">
        
        {/* 🔥 JUDUL FULL WIDTH */}
        <h2 className="mb-10 text-center text-lg md:text-xl font-extrabold uppercase tracking-widest text-[#FF9100] drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)]">
          VISI & MISI ATASI DIGITAL
        </h2>

        {/* CONTENT */}
        <div className="flex flex-col lg:flex-row lg:items-stretch">

          {/* LEFT TEXT */}
          <div className="w-full text-center text-white lg:w-3/5 lg:text-left">
            
            {/* VISI */}
            <div className="mb-5">
              <h3 className="inline-block pb-1 text-sm font-bold uppercase border-b-2 border-orange-400 md:text-base">
                VISI KAMI
              </h3>

              <p className="mt-2 text-xs leading-relaxed md:text-sm text-white/90">
                Menjadi mitra IT dan solusi digital terpercaya yang membantu bisnis berkembang melalui inovasi pembuatan website, pengembangan aplikasi mobile, implementasi chatbot AI, serta desain modern yang berdampak nyata.
              </p>
            </div>

            {/* MISI */}
            <div>
              <h3 className="inline-block pb-1 text-sm font-bold uppercase border-b-2 border-orange-400 md:text-base">
                MISI KAMI
              </h3>

              <ol className="pl-5 mt-2 space-y-1 text-xs list-decimal md:text-sm text-white/90 text-left">
                <li>Menyediakan layanan konsultasi IT dan pembuatan website responsif, modern, dan berkinerja tinggi.</li>
                <li>Membangun aplikasi mobile (iOS/Android) yang tangguh dan mempermudah operasional bisnis klien.</li>
                <li>Mengembangkan sistem chatbot otomatis berbasis AI untuk meningkatkan efisiensi operasional dan komunikasi pelanggan.</li>
                <li>Menciptakan desain UI/UX modern yang estetik, fungsional, dan berpusat pada kepuasan pengguna.</li>
                <li>Memberikan pelayanan terbaik dengan profesionalitas pengembang demi kepuasan jangka panjang klien.</li>
              </ol>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative w-full lg:w-2/5 min-h-[250px] lg:min-h-0">
            <img
              src={visimisiImg.src}
              alt="Tim Atasi Digital"
              className="absolute bottom-[-60px] right-0 w-[80%] max-w-md object-contain drop-shadow-xl"
            />
          </div>

        </div>

      </div>
    </section>
  );
}