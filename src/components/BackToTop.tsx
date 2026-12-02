import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { scrollToTop } from '../lib/scroll';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(y > 600);
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const R = 18;
  const C = 2 * Math.PI * R;

  return (
    <button
      onClick={() => scrollToTop(true)}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] shadow-lg flex items-center justify-center text-stone-700 dark:text-stone-200 hover:text-[#E5590C] hover:border-[#E5590C]/50 transition-all cursor-pointer ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
        <circle
          cx="22"
          cy="22"
          r={R}
          fill="none"
          strokeWidth="3"
          className="stroke-stone-200 dark:stroke-stone-800"
        />
        <circle
          cx="22"
          cy="22"
          r={R}
          fill="none"
          stroke="#E5590C"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - progress)}
        />
      </svg>
      <ArrowUp className="w-5 h-5 relative" />
    </button>
  );
};
