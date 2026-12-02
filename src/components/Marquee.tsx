import React from 'react';

interface MarqueeProps {
  navigate: (path: string) => void;
}

const REGIONS = ['Kazbegi', 'Svaneti', 'Tusheti', 'Kakheti', 'Kojori', 'Tbilisi'];

export const Marquee: React.FC<MarqueeProps> = ({ navigate }) => {
  const items = [...REGIONS, ...REGIONS];
  return (
    <section
      data-reveal
      aria-label="Destinations"
      className="border-y border-[#ECE1D2] dark:border-[#26211D] bg-white/60 dark:bg-[#1A1613]/60 backdrop-blur-sm overflow-hidden"
    >
      <div className="marquee-track flex w-max items-center gap-8 py-3.5 hover:[animation-play-state:paused]">
        {items.map((region, i) => (
          <React.Fragment key={`${region}-${i}`}>
            <button
              onClick={() => navigate(`/tours?q=${encodeURIComponent(region)}`)}
              className="font-display text-sm font-bold tracking-wide text-stone-700 dark:text-stone-300 hover:text-[#E5590C] transition-colors cursor-pointer whitespace-nowrap"
            >
              {region}
            </button>
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rotate-45 bg-[#E5590C]/50 shrink-0"
            />
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};
