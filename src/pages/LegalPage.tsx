import React from 'react';
import { Seo } from '../components/Seo';
import { useLanguage } from '../context/LanguageContext';
import { legal, LegalDoc } from '../locales/legal';

interface LegalPageProps {
  docKey: 'terms' | 'privacy' | 'refunds';
  navigate: (path: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ docKey, navigate }) => {
  const { language } = useLanguage();
  const doc: LegalDoc = legal[language][docKey];

  const siblings: { key: 'terms' | 'privacy' | 'refunds'; path: string }[] = [
    { key: 'terms', path: '/terms' },
    { key: 'privacy', path: '/privacy' },
    { key: 'refunds', path: '/refunds' },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <Seo title={`${doc.title} — Montera`} description={doc.sections[0]?.body.slice(0, 150)} />

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          {siblings.map((s) => (
            <button
              key={s.key}
              onClick={() => navigate(s.path)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                s.key === docKey
                  ? 'bg-[#E5590C] text-white shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              {legal[language][s.key].title}
            </button>
          ))}
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100 pt-2">
          {doc.title}
        </h1>
        <p className="text-xs text-stone-400">{doc.updated}</p>
      </div>

      <div className="space-y-6">
        {doc.sections.map((section, i) => (
          <div key={i} className="space-y-1.5">
            <h2 className="font-display font-bold text-base text-stone-900 dark:text-stone-100">
              {section.title}
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              {section.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
