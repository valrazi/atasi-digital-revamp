import React from 'react';
import { Monitor, Phone, SquareDashedBottomCode, PenTool } from 'lucide-react';
import layananImg from '../../assets/image/layanan.png';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Pembuatan Website',
      desc: 'Kami menyediakan layanan pembuatan website profesional yang modern, responsif, dan menarik. Cocok untuk memperkuat identitas digital bisnis Anda.',
      icon: <Monitor size={20} />,
    },
    {
      title: 'Pembuatan Aplikasi',
      desc: 'Kami bantu Anda membangun aplikasi mobile yang user-friendly dan responsif, siap mendukung operasional dan kebutuhan bisnis di era digital.',
      icon: <Phone size={20} />,
    },
    {
      title: 'Desain UI/UX',
      desc: 'Desain antarmuka yang estetis dan fungsional untuk memberikan pengalaman terbaik kepada pengguna website atau aplikasi Anda.',
      icon: <SquareDashedBottomCode size={20} />,
    },
    {
      title: 'Desain Grafis',
      desc: 'Layanan desain kreatif untuk berbagai kebutuhan visual bisnis, mulai dari branding, ilustrasi, hingga konten promosi.',
      icon: <PenTool size={20} />,
    }
  ];

  return (
    <section id="produk" className="pt-20 pb-10 bg-white">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-[110px]">

        {/* Container flex */}
        <div className="flex flex-col gap-5 md:gap-8 lg:flex-row lg:items-start">
          
          {/* LEFT */}
          <div className="flex flex-col justify-start w-full text-center lg:justify-start lg:w-1/2 lg:text-left">
            <div>
              <h3 className="mb-1 text-xs md:text-lg font-bold tracking-widest uppercase bg-gradient-to-r from-[#C52067] to-[#FF9100] bg-clip-text text-transparent">
                Layanan Atasi Digital
              </h3>

              <h2 className="mb-1 text-lg font-extrabold md:text-xl text-brand-pink">
                4 Layanan Atasi Digital Solusi Digital
              </h2>

              <h2 className="mb-3 text-lg font-extrabold md:text-xl text-brand-orange">
                Solusi Digital Impian Terpercaya
              </h2>
            </div>

            <div className="flex justify-center w-full mt-3 lg:mt-0">
              <img 
                src={layananImg} 
                alt="Ilustrasi"
                className="object-contain w-[60%] max-w-xs md:max-w-sm mx-auto lg:mx-0 drop-shadow-lg"
              />
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col justify-start w-full gap-6 lg:justify-start lg:w-1/2">
            {services.map((service, idx) => (
              <div 
                key={idx}
                className="flex items-start gap-3 p-3 transition-all bg-white border border-gray-100 shadow-md rounded-xl hover:shadow-xl"
              >
                {/* ICON */}
                <div className="p-2 rounded-lg bg-gradient-to-r from-[#FF9100] to-[#C52067] text-white shrink-0">
                  {service.icon}
                </div>

                {/* TEXT */}
                <div>
                  <h4 className="mb-1 text-xs font-bold text-gray-900 md:text-sm">
                    {service.title}
                  </h4>
                  <p className="text-[10px] md:text-xs leading-relaxed text-gray-600">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Services;