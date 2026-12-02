import React, { useState, useEffect, useMemo } from 'react';
import { api } from '../services/api';
import { Tour, TourType, DifficultyLevel } from '../types';
import {
  TOUR_TYPE_LABELS,
  DIFFICULTY_LABELS,
  getTourTypeLabel,
  getDifficultyLabel,
} from '../constants';
import { Seo } from '../components/Seo';
import { TourCard } from '../components/TourCard';
import { useDepartureStats } from '../hooks/useDepartureStats';
import { useLanguage } from '../context/LanguageContext';
import {
  Search,
  SlidersHorizontal,
  X,
  Compass,
  RotateCcw,
} from 'lucide-react';

interface ToursPageProps {
  initialSearch?: string;
  navigate: (path: string) => void;
}

export const ToursPage: React.FC<ToursPageProps> = ({ initialSearch = '', navigate }) => {
  const { t, language } = useLanguage();
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters state
  const [query, setQuery] = useState(initialSearch);
  const [selectedCountry, setSelectedCountry] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'priceAsc' | 'priceDesc' | 'durationAsc'>('priceAsc');
  const departureStats = useDepartureStats(tours);

  useEffect(() => {
    async function fetchTours() {
      try {
        setLoading(true);
        setError(null);
        const data = await api.getPublishedTours();
        setTours(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load tours.');
      } finally {
        setLoading(false);
      }
    }
    fetchTours();
  }, []);

  // Countries list for filter
  const countries = useMemo(() => {
    const set = new Set<string>();
    tours.forEach((t) => {
      if (t.country) set.add(t.country);
    });
    return Array.from(set);
  }, [tours]);

  // Filter & sort logic
  const filteredTours = useMemo(() => {
    return tours
      .filter((tour) => {
        // Search in title, country, region, description
        if (query.trim()) {
          const q = query.toLowerCase();
          const matchTitle = tour.title.toLowerCase().includes(q);
          const matchCountry = tour.country.toLowerCase().includes(q);
          const matchRegion = tour.region?.toLowerCase().includes(q) || false;
          const matchDesc = tour.description.toLowerCase().includes(q);
          if (!matchTitle && !matchCountry && !matchRegion && !matchDesc) {
            return false;
          }
        }

        // Country filter
        if (selectedCountry !== 'all' && tour.country !== selectedCountry) {
          return false;
        }

        // Difficulty filter
        if (selectedDifficulty !== 'all' && tour.difficultyLevel.toString() !== selectedDifficulty) {
          return false;
        }

        // Type filter
        if (selectedType !== 'all' && tour.type.toString() !== selectedType) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'priceAsc') return a.pricePerPerson - b.pricePerPerson;
        if (sortBy === 'priceDesc') return b.pricePerPerson - a.pricePerPerson;
        if (sortBy === 'durationAsc') return a.durationDays - b.durationDays;
        return 0;
      });
  }, [tours, query, selectedCountry, selectedDifficulty, selectedType, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setSelectedCountry('all');
    setSelectedDifficulty('all');
    setSelectedType('all');
    setSortBy('priceAsc');
  };

  const hasActiveFilters =
    query.trim() !== '' ||
    selectedCountry !== 'all' ||
    selectedDifficulty !== 'all' ||
    selectedType !== 'all';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Seo
        title={query ? `${query} — ${t.toursPage.title}` : `${t.toursPage.title} — Montera`}
        description={t.toursPage.subtitle}
      />
      {/* Header */}
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100 mb-2">
          {t.toursPage.title}
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          {t.toursPage.subtitle}
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
        {/* Search input */}
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.toursPage.searchPlaceholder}
            className="w-full pl-10 pr-10 py-2.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-[#E5590C]"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3.5 top-3.5 text-stone-400 hover:text-stone-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter controls row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100 dark:border-stone-800">
          <div className="flex flex-wrap items-center gap-3">
            {/* Country */}
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="px-3 py-1.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-lg text-xs font-medium text-stone-700 dark:text-stone-300 focus:outline-none focus:border-[#E5590C]"
            >
              <option value="all">{t.toursPage.allCountries}</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* Category / Type */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-1.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-lg text-xs font-medium text-stone-700 dark:text-stone-300 focus:outline-none focus:border-[#E5590C]"
            >
              <option value="all">{t.toursPage.allCategories}</option>
              {Object.keys(TOUR_TYPE_LABELS).map((k) => {
                const numericType = Number(k) as TourType;
                return (
                  <option key={k} value={k}>
                    {getTourTypeLabel(numericType, language)}
                  </option>
                );
              })}
            </select>

            {/* Difficulty */}
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="px-3 py-1.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-lg text-xs font-medium text-stone-700 dark:text-stone-300 focus:outline-none focus:border-[#E5590C]"
            >
              <option value="all">{t.toursPage.allDifficulties}</option>
              {Object.keys(DIFFICULTY_LABELS).map((k) => {
                const numericDiff = Number(k) as DifficultyLevel;
                return (
                  <option key={k} value={k}>
                    {getDifficultyLabel(numericDiff, language)}
                  </option>
                );
              })}
            </select>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-[#E5590C] hover:underline font-medium cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.toursPage.reset}</span>
              </button>
            )}
          </div>

          {/* Sort & Count */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-stone-500 font-mono tabular-nums">
              {filteredTours.length} {t.toursPage.experiencesCount}
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-1.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-lg text-xs font-medium text-stone-700 dark:text-stone-300 focus:outline-none focus:border-[#E5590C]"
            >
              <option value="priceAsc">{t.toursPage.sortPriceAsc}</option>
              <option value="priceDesc">{t.toursPage.sortPriceDesc}</option>
              <option value="durationAsc">{t.toursPage.sortDurationAsc}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid or Empty state */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-80 rounded-2xl bg-stone-200 dark:bg-stone-800 animate-pulse" />
          ))}
        </div>
      ) : filteredTours.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl">
          <Compass className="w-12 h-12 text-stone-300 dark:text-stone-700 mx-auto mb-3" />
          <h3 className="font-display font-semibold text-lg text-stone-800 dark:text-stone-200 mb-1">
            {t.toursPage.noToursFound}
          </h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto mb-4">
            {t.common.searchPlaceholder}
          </p>
          <button
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            {t.toursPage.clearFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTours.map((tour, i) => (
            <TourCard
              key={tour.id}
              tour={tour}
              navigate={navigate}
              departure={departureStats[tour.id] || null}
              staggerIndex={i}
            />
          ))}
        </div>
      )}
    </div>
  );
};
