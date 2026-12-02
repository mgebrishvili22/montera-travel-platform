import React, { useState } from 'react';
import { Seo } from '../components/Seo';
import { useLanguage } from '../context/LanguageContext';
import { ChevronDown, Mail } from 'lucide-react';

interface FaqPageProps {
  navigate: (path: string) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ navigate }) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);

  const items = [
    { q: t.home.faqQ1, a: t.home.faqA1 },
    { q: t.home.faqQ2, a: t.home.faqA2 },
    { q: t.home.faqQ3, a: t.home.faqA3 },
    { q: t.home.faqQ4, a: t.home.faqA4 },
    { q: t.home.faqQ5, a: t.home.faqA5 },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <Seo title={`${t.home.faqT} — Montera`} description={t.home.faqD} />

      <div className="text-center max-w-xl mx-auto space-y-2">
        <div className="flex items-center justify-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full bg-[#E5590C]" />
          <span className="text-xs font-semibold text-[#E5590C]">{t.home.faqT}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100">
          {t.home.faqT}
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400">{t.home.faqD}</p>
      </div>

      <div className="space-y-3">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div
              key={i}
              className={`bg-white dark:bg-[#1B1815] border rounded-2xl overflow-hidden transition-colors ${
                isOpen
                  ? 'border-[#E5590C]/50'
                  : 'border-[#ECE1D2] dark:border-[#2E2A25]'
              }`}
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
              >
                <span className="font-display font-bold text-sm sm:text-base text-stone-900 dark:text-stone-100">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-[#E5590C]' : 'text-stone-400'
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 animate-enter">
                  <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-6 rounded-2xl bg-stone-100 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white dark:bg-stone-800 text-[#E5590C] flex items-center justify-center shrink-0 shadow-xs">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              support@montera.com
            </p>
            <p className="text-xs text-stone-500">24h</p>
          </div>
        </div>
        <a
          href="mailto:support@montera.com"
          className="px-5 py-2.5 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs font-bold transition-colors shrink-0"
        >
          {t.home.faqCta}
        </a>
      </div>

      <div className="text-center">
        <button
          onClick={() => navigate('/tours')}
          className="text-sm font-bold text-[#E5590C] hover:text-[#C2470A] transition-colors cursor-pointer"
        >
          {t.home.viewAllTours} →
        </button>
      </div>
    </div>
  );
};
