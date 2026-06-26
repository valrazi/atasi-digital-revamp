import React from 'react';
import benefitImg from '@/assets/image/benefit.png';

export default function Benefits() {
  const benefits = [
    {
      title: 'Gratis Konsultasi',
      desc: 'Jika Anda masih bingung mengenai konsep digital bisnis Anda, tidak perlu sungkan untuk berkonsultasi dengan tim IT consultant kami untuk mencapai solusi terbaik.'
    },
    {
      title: 'Harga Bersahabat',
      desc: 'Kami memahami kebutuhan anggaran Anda. Kami menawarkan skema pembayaran yang fleksibel (DP 50% di awal) serta negosiasi yang bersahabat.'
    },
    {
      title: 'Terpercaya & Profesional',
      desc: 'Didukung oleh pengembang (developer) dan desainer profesional yang berpengalaman dalam menangani berbagai macam proyek IT, sehingga kualitas terjamin.'
    }
  ];

  return (
    <section className="pt-10 pb-24 bg-white">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-[110px]">

        <div className="flex flex-col justify-between gap-5 md:gap-8 lg:gap-10 lg:flex-row-reverse lg:items-start">

          {/* RIGHT */}
          <div className="flex flex-col justify-start w-full text-center lg:justify-start lg:w-1/2 lg:text-left">
            
            {/* TEXT */}
            <div>
              <h3 className="mb-1 text-xs md:text-lg font-bold tracking-widest uppercase bg-gradient-to-r from-[#C52067] to-[#FF9100] bg-clip-text text-transparent">
                Benefit Atasi Digital
              </h3>

              <h2 className="mb-1 text-lg font-extrabold md:text-xl text-brand-pink">
                Mengapa Memilih Kami sebagai
              </h2>

              <h2 className="mb-3 text-lg font-extrabold md:text-xl text-brand-orange">
                Partner IT & Digital Anda?
              </h2>
            </div>

            {/* IMAGE */}
            <div className="flex justify-center w-full mt-3 md:mt-4">
              <img 
                src={benefitImg.src} 
                alt="Benefit Bekerja Sama Dengan Atasi Digital"
                className="object-contain w-[60%] max-w-xs md:max-w-sm mx-auto lg:mx-0 drop-shadow-lg"
              />
            </div>

          </div>

          {/* LEFT */}
          <div className="flex flex-col justify-start w-full max-w-sm gap-6 lg:justify-start md:gap-4 lg:w-1/2">
            
            {benefits.map((benefit, idx) => (
              <div 
                key={idx}
                className="p-3 md:p-4 transition-all bg-white border border-gray-100 shadow-md rounded-xl hover:shadow-lg hover:-translate-y-0.5"
              >
                <h4 className="mb-1 text-xs font-bold text-gray-900 md:text-sm">
                  {benefit.title}
                </h4>

                <p className="text-[10px] md:text-xs leading-relaxed text-gray-600">
                  {benefit.desc}
                </p>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}