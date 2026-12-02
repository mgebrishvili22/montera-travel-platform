import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Tour, TourType, DifficultyLevel } from '../types';
import { getDifficultyLabel, getTourTypeLabel } from '../constants';
import { TourCard } from './TourCard';
import {
  Feather,
  Mountain,
  Flame,
  Footprints,
  Wine,
  Clapperboard,
  Shuffle,
  Calendar,
  CalendarDays,
  CalendarRange,
  ArrowLeft,
  RotateCcw,
} from 'lucide-react';

interface QuizProps {
  tours: Tour[];
  navigate: (path: string) => void;
}

type Dur = 'd1' | 'd2' | 'd3';

const optClass =
  'flex items-center gap-3 p-4 rounded-2xl border text-left transition-all cursor-pointer active:scale-[0.98] border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1815] hover:border-[#E5590C]/60 hover:shadow-xs';

export const Quiz: React.FC<QuizProps> = ({ tours, navigate }) => {
  const { t, language } = useLanguage();
  const [step, setStep] = useState(0);
  const [diff, setDiff] = useState<DifficultyLevel | null>(null);
  const [type, setType] = useState<TourType[] | null>(null);
  const [dur, setDur] = useState<Dur | null>(null);

  const match = useMemo(() => {
    if (step < 3) return { tour: null as Tour | null, relaxed: false };
    const durOk = (days: number) =>
      dur === 'd1' ? days <= 1 : dur === 'd2' ? days >= 2 && days <= 3 : days >= 4;
    const diffOk = (x: Tour) =>
      diff === null ||
      x.difficultyLevel === diff ||
      (diff === DifficultyLevel.Easy && x.difficultyLevel === DifficultyLevel.NotApplicable);
    const typeOk = (x: Tour) => type === null || type.includes(x.type);
    const byRating = (a: Tour, b: Tour) => (b.averageRating || 0) - (a.averageRating || 0);
    let list = tours
      .filter((x) => diffOk(x) && typeOk(x) && durOk(x.durationDays))
      .sort(byRating);
    let relaxed = false;
    if (list.length === 0) {
      relaxed = true;
      list = tours.filter((x) => typeOk(x) && durOk(x.durationDays)).sort(byRating);
    }
    if (list.length === 0) {
      list = [...tours].sort(byRating);
    }
    return { tour: list[0] || null, relaxed };
  }, [step, tours, diff, type, dur]);

  const restart = () => {
    setStep(0);
    setDiff(null);
    setType(null);
    setDur(null);
  };

  const questions = [t.home.quizQ1, t.home.quizQ2, t.home.quizQ3];

  return (
    <div className="bg-white dark:bg-[#1B1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl p-6 sm:p-8 shadow-xs">
      {/* Progress */}
      <div className="flex gap-1.5 mb-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i <= step ? 'bg-[#E5590C]' : 'bg-stone-200 dark:bg-stone-800'
            }`}
          />
        ))}
      </div>

      {step < 3 ? (
        <div className="space-y-5">
          <h3 className="font-display font-bold text-xl sm:text-2xl text-stone-900 dark:text-stone-100">
            {questions[step]}
          </h3>

          {step === 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { v: DifficultyLevel.Easy, Icon: Feather },
                { v: DifficultyLevel.Moderate, Icon: Mountain },
                { v: DifficultyLevel.Hard, Icon: Flame },
              ].map(({ v, Icon }, i) => (
                <button
                  key={v}
                  onClick={() => {
                    setDiff(v);
                    setStep(1);
                  }}
                  className={`${optClass} animate-enter`}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <Icon className="w-5 h-5 text-[#E5590C] shrink-0" />
                  <span className="text-sm font-semibold text-stone-800 dark:text-stone-200">
                    {getDifficultyLabel(v, language)}
                  </span>
                </button>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { v: [TourType.Hiking, TourType.Trekking] as TourType[], Icon: Footprints, label: `${getTourTypeLabel(TourType.Hiking, language)} / ${getTourTypeLabel(TourType.Trekking, language)}` },
                { v: [TourType.Food] as TourType[], Icon: Wine, label: getTourTypeLabel(TourType.Food, language) },
                { v: [TourType.Cinema] as TourType[], Icon: Clapperboard, label: getTourTypeLabel(TourType.Cinema, language) },
                { v: null as TourType[] | null, Icon: Shuffle, label: t.toursPage.allCategories },
              ].map(({ v, Icon, label }, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setType(v);
                    setStep(2);
                  }}
                  className={`${optClass} animate-enter`}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <Icon className="w-5 h-5 text-[#E5590C] shrink-0" />
                  <span className="text-sm font-semibold text-stone-800 dark:text-stone-200">
                    {label}
                  </span>
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { v: 'd1' as Dur, Icon: Calendar, label: t.home.quizDay1 },
                { v: 'd2' as Dur, Icon: CalendarDays, label: t.home.quizDay2 },
                { v: 'd3' as Dur, Icon: CalendarRange, label: t.home.quizDayLong },
              ].map(({ v, Icon, label }, i) => (
                <button
                  key={v}
                  onClick={() => {
                    setDur(v);
                    setStep(3);
                  }}
                  className={`${optClass} animate-enter`}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <Icon className="w-5 h-5 text-[#E5590C] shrink-0" />
                  <span className="text-sm font-semibold text-stone-800 dark:text-stone-200">
                    {label}
                  </span>
                </button>
              ))}
            </div>
          )}

          {step > 0 && (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.common.back}</span>
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          <p className="text-xs font-semibold text-[#E5590C]">
            {match.relaxed ? t.home.quizNoMatch : t.home.quizMatch}
          </p>
          {match.tour ? (
            <div className="max-w-sm">
              <TourCard tour={match.tour} navigate={navigate} staggerIndex={0} />
            </div>
          ) : (
            <p className="text-sm text-stone-500">{t.toursPage.noToursFound}</p>
          )}
          <button
            onClick={restart}
            className="flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-[#E5590C] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.home.quizRestart}</span>
          </button>
        </div>
      )}
    </div>
  );
};
