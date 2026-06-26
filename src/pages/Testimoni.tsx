import React, { useRef, useState } from 'react';
import { Star, User } from 'lucide-react';
import { motion, useMotionValue, useAnimationFrame } from 'framer-motion';

const testimonials = [
  {
    name: "Ivalavi Pahlevi",
    role: "Mahasiswa",
    text: "Memudahkan saya untuk mengerjakan tugas membuat website, pokoknya terbaik dan keren.",
    rating: 5,
  },
  {
    name: "Ivalavi Pahlevi",
    role: "Mahasiswa",
    text: "Memudahkan saya untuk mengerjakan tugas membuat website, pokoknya terbaik dan keren.",
    rating: 5,
  },
  {
    name: "Ivalavi Pahlevi",
    role: "Mahasiswa",
    text: "Memudahkan saya untuk mengerjakan tugas membuat website, pokoknya terbaik dan keren.",
    rating: 5,
  },
];

const Testimoni: React.FC = () => {
  const x = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const speed = 0.05; // makin kecil makin smooth

  useAnimationFrame((_, delta) => {
    if (isPaused) return;

    const width = containerRef.current?.scrollWidth || 0;

    let next = x.get() - delta * speed;

    // looping tanpa glitch
    if (Math.abs(next) >= width / 2) {
      next = 0;
    }

    x.set(next);
  });

  return (
    <div className="relative flex flex-col items-center text-center">

      {/* HEADER */}
      <div className="w-full min-h-[40vh] flex flex-col justify-center items-center px-4">
        <h1 className="mb-4 text-2xl font-extrabold uppercase text-brand-pink">
          Testimoni
        </h1>
        <p className="max-w-2xl text-base font-medium text-brand-orange md:text-lg">
          Apa Kata Klien Kami?
        </p>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 w-full pb-40">

        {/* BACKGROUND (TIDAK DIUBAH) */}
        <div className="absolute top-[160px] bottom-0 left-0 right-0 bg-white z-0"></div>

        {/* AREA CARD */}
        <div className="relative z-20 w-full py-6 -mt-16 overflow-hidden">

          <motion.div
            ref={containerRef}
            className="flex gap-6 px-4 md:px-10 will-change-transform"
            style={{ x }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            {[...testimonials, ...testimonials].map((item, idx) => (
              <div
                key={idx}
                className="w-[280px] md:w-[300px] flex-shrink-0 flex flex-col p-4 bg-white border border-gray-100 rounded-xl
                shadow-[0_10px_25px_rgba(0,0,0,0.06)] hover:scale-[1.03] transition"
              >
                {/* HEADER */}
                <div className="flex items-center mb-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF9100] to-[#C52067] flex items-center justify-center mr-3">
                    <User className="w-5 h-5 text-white" />
                  </div>

                  <div className="text-left">
                    <h3 className="text-sm font-bold text-gray-900">
                      {item.name}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {item.role}
                    </p>
                  </div>
                </div>

                {/* TEXT */}
                <p className="mb-3 text-xs leading-relaxed text-justify text-gray-700">
                  {item.text}
                </p>

                {/* RATING */}
                <div className="flex items-center gap-1 mt-auto">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Testimoni;