import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { legal } from '../locales/legal';

interface FooterProps {
  navigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const { t, language } = useLanguage();

  return (
    <footer className="border-t border-[#ECE1D2] dark:border-[#26211D] bg-[#F9F4EB] dark:bg-[#0E0C0B] transition-colors mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="Montera logo"
                className="w-9 h-9 rounded-xl object-cover shadow-sm ring-1 ring-black/5"
              />
              <span className="font-display font-bold text-lg text-stone-900 dark:text-stone-100">
                {t.nav.brand}
              </span>
            </div>
            <p className="text-sm text-stone-600 dark:text-stone-400 max-w-sm leading-relaxed">
              {t.home.heroDesc}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
              {t.nav.touristMarket}
            </h4>
            <ul className="space-y-2 text-sm text-stone-600 dark:text-stone-300">
              <li>
                <button onClick={() => navigate('/tourist-market')} className="hover:text-[#E5590C] transition-colors">
                  {t.sections.touristMarketTitle}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/tours')} className="hover:text-[#E5590C] transition-colors">
                  {t.nav.explore}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/leaderboard')} className="hover:text-[#E5590C] transition-colors">
                  {t.nav.leaderboard}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/my-bookings')} className="hover:text-[#E5590C] transition-colors">
                  {t.nav.myBookings}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/help')} className="hover:text-[#E5590C] transition-colors">
                  {t.home.faqT}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
              {t.nav.forOperators} &amp; {t.nav.partners}
            </h4>
            <ul className="space-y-2 text-sm text-stone-600 dark:text-stone-300">
              <li>
                <button onClick={() => navigate('/business-network')} className="hover:text-[#E5590C] transition-colors font-medium">
                  {t.nav.businessConnect}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/guide-studio')} className="hover:text-[#E5590C] transition-colors font-medium">
                  {t.nav.guideStudio}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/operator/dashboard')} className="hover:text-[#E5590C] transition-colors">
                  {t.nav.operatorDashboard}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/operator/ledger')} className="hover:text-[#E5590C] transition-colors">
                  {t.nav.ledger}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-stone-200 dark:border-stone-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 dark:text-stone-400 gap-4">
          <p>&copy; {new Date().getFullYear()} Montera. {t.footer.allRightsReserved}</p>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/terms')} className="hover:text-[#E5590C] transition-colors">
              {legal[language].terms.title}
            </button>
            <button onClick={() => navigate('/privacy')} className="hover:text-[#E5590C] transition-colors">
              {legal[language].privacy.title}
            </button>
            <button onClick={() => navigate('/refunds')} className="hover:text-[#E5590C] transition-colors">
              {legal[language].refunds.title}
            </button>
          </div>
          <div className="flex items-center gap-6">
            <span>{t.footer.stripeSecured}</span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.guideVerified}</span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.escrowProtected}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
