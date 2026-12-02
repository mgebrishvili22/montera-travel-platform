import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../locales/translations';
import { Globe, ChevronDown, Check } from 'lucide-react';

const LANGUAGES: { code: Language; label: string; displayCode: string }[] = [
  { code: 'ka', label: 'ქართული', displayCode: 'GE' },
  { code: 'en', label: 'English', displayCode: 'EN' },
  { code: 'ru', label: 'Русский', displayCode: 'RU' },
];

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-stone-900/80 text-stone-700 dark:text-stone-300 hover:text-[#E5590C] hover:border-[#E5590C]/40 transition-all text-xs font-bold shadow-xs cursor-pointer"
        title="Change Language / ენის შეცვლა"
        aria-label="Change Language"
      >
        <Globe className="w-3.5 h-3.5 text-stone-400" />
        <span className="text-xs font-bold text-[#1C160F] dark:text-[#EFEAE2]">
          {currentLang.displayCode}
        </span>
        <ChevronDown className={`w-3 h-3 text-stone-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1.5 w-36 rounded-xl bg-white dark:bg-[#1C1815] border border-stone-200 dark:border-stone-800 shadow-xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
          {LANGUAGES.map((lang) => {
            const isSelected = lang.code === language;
            return (
              <button
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-orange-50 dark:bg-orange-950/40 text-[#E5590C]'
                    : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-[11px] text-stone-400 dark:text-stone-500 w-5">
                    {lang.displayCode}
                  </span>
                  <span>{lang.label}</span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#E5590C]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
