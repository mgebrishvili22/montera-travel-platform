import React from 'react';
import { Compass, MapPin, Clock, Star } from 'lucide-react';
import { Tour } from '../types';
import { HERO_IMAGE, getTourTypeLabel, getDifficultyLabel } from '../constants';
import { useLanguage } from '../context/LanguageContext';

interface TourCardProps {
  tour: Tour;
  navigate: (path: string) => void;
  departure?: { left: number; total: number } | null;
  staggerIndex?: number;
}

export const TourCard: React.FC<TourCardProps> = ({ tour, navigate, departure = null, staggerIndex }) => {
  const { t, language } = useLanguage();
  const showUrgency = departure !== null && departure.left > 0;
  const takenPct = showUrgency
    ? Math.min(100, Math.round(((departure.total - departure.left) / Math.max(1, departure.total)) * 100))
    : 0;

  return (
    <div
      onClick={() => navigate(`/tours/${tour.id}`)}
      className="group cursor-pointer bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl overflow-hidden hover:border-[#E5590C]/50 hover:shadow-md transition-all flex flex-col animate-enter"
      style={staggerIndex !== undefined ? { animationDelay: `${Math.min(staggerIndex, 8) * 70}ms` } : undefined}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100 dark:bg-stone-900">
        {tour.imageUrl ? (
          <img
            src={tour.imageUrl}
            alt={tour.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-stone-400">
            <Compass className="w-10 h-10" />
          </div>
        )}
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md bg-white/90 dark:bg-stone-900/90 text-stone-800 dark:text-stone-200 border border-white/40 dark:border-white/10 shadow-sm">
          {getTourTypeLabel(tour.type, language)}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-2">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#E5590C]" />
            {tour.region || tour.country}
          </span>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {tour.durationDays} {t.common.days}
          </span>
          <span aria-hidden="true">·</span>
          <span>{getDifficultyLabel(tour.difficultyLevel, language)}</span>
        </div>

        <h3 className="font-display font-bold text-lg text-stone-900 dark:text-stone-100 line-clamp-2 group-hover:text-[#E5590C] transition-colors">
          {tour.title}
        </h3>

        <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed mt-1.5">
          {tour.description}
        </p>

        {showUrgency && (
          <div className="mt-3 mb-4">
            <div className="h-1 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#E5590C]"
                style={{ width: `${takenPct}%` }}
              />
            </div>
            <p
              className={`text-[11px] font-semibold mt-1.5 ${
                departure.left <= 5 ? 'text-[#E5590C]' : 'text-stone-500 dark:text-stone-400'
              }`}
            >
              {departure.left <= 5
                ? t.home.spotsLeft.replace('{n}', String(departure.left))
                : t.home.spotsOpen.replace('{n}', String(departure.left))}
            </p>
          </div>
        )}

        <div className="pt-4 mt-auto border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-stone-700 dark:text-stone-300">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span className="font-semibold">{tour.averageRating?.toFixed(1) || '5.0'}</span>
            <span className="text-stone-400">({tour.reviewCount || 0})</span>
          </div>
          <div className="text-right">
            <span className="text-[11px] text-stone-400 block">{t.home.startingFrom}</span>
            <span className="text-lg font-bold text-stone-900 dark:text-stone-100 tabular-nums">
              ${tour.pricePerPerson}
              <span className="text-xs font-normal text-stone-500"> {t.home.perPerson}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
