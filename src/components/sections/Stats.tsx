import React, { useEffect, useRef, useState } from 'react';

const Stats: React.FC = () => {
  const statistics = [
    { value: 3, suffix: '+', label: 'Operated Years' },
    { value: 100, suffix: '+', label: 'Companies from Various Industries' },
    { value: 50, suffix: '+', label: 'Happy Clients' },
    { value: 90, suffix: '%', label: 'System Creation Time Efficiency' },
  ];

  const [counts, setCounts] = useState(statistics.map(() => 0));
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!statsRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          statistics.forEach((stat, idx) => {
            let start = 0;
            const end = stat.value;
            const duration = 1500; // ms
            const stepTime = Math.max(Math.floor(duration / end), 10); // minimal delay 10ms

            const timer = setInterval(() => {
              start += 1;
              setCounts((prev) => {
                const newCounts = [...prev];
                newCounts[idx] = start;
                return newCounts;
              });
              if (start >= end) clearInterval(timer);
            }, stepTime);
          });
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(statsRef.current);

    return () => {
      if (statsRef.current) observer.unobserve(statsRef.current);
    };
  }, [hasAnimated, statistics]);

  return (
    <section
      ref={statsRef}
      className="bg-gradient-to-r from-brand-orange to-brand-pink py-3 px-4 shadow-[0_10px_30px_-10px_rgba(216,27,96,0.3)]"
    >
      <div className="mx-auto max-w-7xl">

        {/* MOBILE (SCROLL + COUNT-UP) */}
        <div className="block overflow-hidden lg:hidden">
          <div className="flex w-max animate-scroll-x">
            {[...statistics, ...statistics].map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center px-6 py-6 min-w-[150px]"
              >
                <span className="text-2xl font-black leading-none text-white">
                  {counts[idx]}{stat.suffix}
                </span>

                <span className="mt-2 text-sm font-semibold text-center text-white/90">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* DESKTOP (COUNT-UP) */}
        <div className="hidden grid-cols-4 text-center divide-x lg:grid divide-white/20">
          {statistics.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center px-4 py-5"
            >
              <span className="text-4xl font-black leading-none text-white">
                {counts[idx]}{stat.suffix}
              </span>

              <span className="mt-3 text-base font-semibold text-white/90 text-center min-h-[30px] flex items-center">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Stats;