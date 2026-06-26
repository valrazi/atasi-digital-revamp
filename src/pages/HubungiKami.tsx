import React from 'react';

const HubungiKami: React.FC = () => {
  return (
    <div className="relative flex flex-col items-center text-center">
      {/* Background Atas */}
      <div className="w-full min-h-[40vh] flex flex-col justify-center items-center px-4">
        <h1 className="mb-4 text-2xl font-extrabold uppercase text-brand-pink">
          Hubungi Kami
        </h1>
        <p className="max-w-2xl text-base font-medium text-brand-orange md:text-lg">
          Kami Siap Membantu Kebutuhan Digital Anda
        </p>
      </div>

      {/* Konten Hubungi Kami */}
      <div className="relative z-10 w-full pt-10 min-h-[50vh]">
        {/* Background putih sejajar */}
        <div className="absolute top-[160px] md:top-[160px] bottom-0 left-0 right-0 bg-white z-0"></div>
        {/* Gradient ke footer */}
        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-[110px]">
          {/* Offset yang seragam supaya garis potong sempurna meskipun belum ada konten */}
          <div className="-mt-16 w-full h-10"></div>
        </div>
      </div>
    </div>
  );
};

export default HubungiKami;