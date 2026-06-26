import React from 'react';
import visimisiImg from '../../assets/image/visimisi.png';

const VisionMission: React.FC = () => {
  return (
    <section  className="bg-gradient-to-r from-brand-pink via-brand-pink via-70% to-[#FF9100] rounded-t-[2.5rem] md:rounded-t-[6rem] overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-[110px] py-10 md:py-10">
        
        {/* 🔥 JUDUL FULL WIDTH (FIX CENTER) */}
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
                Menjadi mitra digital terpercaya yang membantu bisnis berkembang melalui solusi website dan desain yang inovatif, profesional, dan berdampak.
              </p>
            </div>

            {/* MISI */}
            <div>
              <h3 className="inline-block pb-1 text-sm font-bold uppercase border-b-2 border-orange-400 md:text-base">
                MISI KAMI
              </h3>

              <ol className="pl-5 mt-2 space-y-1 text-xs list-decimal md:text-sm text-white/90">
                <li>Menyediakan layanan pembuatan website yang responsif, modern, dan sesuai kebutuhan klien.</li>
                <li>Menciptakan desain UI/UX yang user-friendly dan menarik.</li>
                <li>Memberikan pelayanan yang cepat, ramah, dan berorientasi pada kepuasan pelanggan.</li>
                <li>Terus berinovasi mengikuti tren dan teknologi terbaru di dunia digital.</li>
              </ol>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative w-full lg:w-2/5 min-h-[250px] lg:min-h-0">
            <img
              src={visimisiImg}
              alt="Tim Atasi Digital"
              className="absolute bottom-[-60px] right-0 w-[80%] max-w-md object-contain drop-shadow-xl"
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default VisionMission;