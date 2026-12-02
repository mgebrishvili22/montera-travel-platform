import React, { useState, useEffect, useMemo } from 'react';
import { api } from '../services/api';
import { Tour, LeaderboardEntry } from '../types';
import { Seo } from '../components/Seo';
import { TourCard } from '../components/TourCard';
import { WeatherPill } from '../components/WeatherPill';
import { CountUp } from '../components/CountUp';
import { Quiz } from '../components/Quiz';
import { Marquee } from '../components/Marquee';
import { useDepartureStats } from '../hooks/useDepartureStats';
import { useAllReviews } from '../hooks/useAllReviews';
import { PeaksMap, REGION_VIEWS, tourAnchor, MapFocus, RegionView } from '../components/PeaksMap';
import { useLanguage } from '../context/LanguageContext';
import {
  HERO_IMAGE,
  FOOD_IMAGE,
  getTourTypeLabel,
} from '../constants';
import {
  Search,
  ArrowRight,
  Star,
  MapPin,
  Compass,
  ShieldCheck,
  CreditCard,
  Flag,
  BadgeCheck,
  Undo2,
  Flame,
  Layers,
} from 'lucide-react';

interface HomePageProps {
  navigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredTours, setFeaturedTours] = useState<Tour[]>([]);
  const [allTours, setAllTours] = useState<Tour[]>([]);
  const [selectedMapTourId, setSelectedMapTourId] = useState<string | null>(null);
  const [mapFocus, setMapFocus] = useState<MapFocus | null>(null);
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const tours = await api.getPublishedTours();
        setFeaturedTours(tours.slice(0, 3));
        setAllTours(tours);
        setSelectedMapTourId((prev) => prev || (tours.length > 0 ? tours[0].id : null));
      } catch (err) {
        console.error('Failed to load home data', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    const onScroll = () => setParallax(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/tours?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/tours');
    }
  };

  const selectedMapTour = allTours.find((tour) => tour.id === selectedMapTourId) || null;

  const nearestTour = (lat: number, lng: number): Tour | null => {
    let best: Tour | null = null;
    let bestDist = Infinity;
    allTours.forEach((tour) => {
      const anchor = tourAnchor(tour);
      const dist = Math.abs(anchor.lat - lat) + Math.abs(anchor.lng - lng);
      if (dist < bestDist) {
        bestDist = dist;
        best = tour;
      }
    });
    return bestDist < 1.5 ? best : null;
  };

  const flyToRegion = (region: RegionView) => {
    setActiveRegion(region.id);
    setMapFocus({ lat: region.lat, lng: region.lng, zoom: region.zoom, key: Date.now() });
    const tour = nearestTour(region.lat, region.lng);
    if (tour) setSelectedMapTourId(tour.id);
  };

  const visibleRegions = REGION_VIEWS.filter((region) => nearestTour(region.lat, region.lng) !== null);

  const departureStats = useDepartureStats(allTours);
  const wallReviews = useAllReviews(allTours);
  const wallAverage =
    wallReviews.length > 0
      ? (wallReviews.reduce((sum, r) => sum + r.rating, 0) / wallReviews.length).toFixed(1)
      : null;

  const nearestDeparture = useMemo<{ id: string; region: string; days: number } | null>(() => {
    let best: { id: string; region: string; days: number } | null = null;
    Object.entries(departureStats).forEach(([id, stat]) => {
      const days = Math.ceil((new Date(stat.date).getTime() - Date.now()) / 86400000);
      if (days < 0) return;
      if (!best || days < best.days) {
        const tour = allTours.find((x) => x.id === id);
        best = { id, region: tour?.region || tour?.country || '', days };
      }
    });
    return best;
  }, [departureStats, allTours]);

  return (
    <div className="space-y-14 pb-24 floating-mesh-bg">
      <Seo
        title={`${t.home.heroTitle} ${t.home.heroHighlight}`}
        description={t.home.heroDesc}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'Montera',
          applicationCategory: 'TravelApplication',
          operatingSystem: 'All',
          description: t.home.heroDesc,
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'USD',
            lowPrice: '35',
            highPrice: '1200',
          },
        }}
      />

      {/* Cinematic Hero — full-bleed mountain backdrop with parallax + live weather */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="w-full h-[115%] will-change-transform"
            style={{ transform: `translate3d(0, ${-parallax * 0.25}px, 0)` }}
          >
            <img
              src={HERO_IMAGE}
              alt="Caucasus mountain ridge at sunrise"
              className="w-full h-full object-cover ken-burns"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-28 sm:pb-24">
          <div className="max-w-2xl space-y-6 text-left" data-reveal>
            <div className="flex flex-wrap items-center gap-2">
              <WeatherPill />
              {nearestDeparture && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5590C]/90 backdrop-blur-md border border-orange-400/40 text-white text-xs font-semibold shadow-sm w-fit">
                  <Flame className="w-3.5 h-3.5" />
                  <span>
                    {t.home.nextDeparture} · {nearestDeparture.region}
                  </span>
                  <span className="text-white/80 font-normal">
                    {nearestDeparture.days <= 0
                      ? t.home.dayToday
                      : `${nearestDeparture.days} ${t.common.days}`}
                  </span>
                </div>
              )}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] drop-shadow-lg">
              {t.home.heroTitle}{' '}
              <span className="text-orange-400">
                {t.home.heroHighlight}
              </span>
            </h1>

            <p className="font-sans text-base sm:text-lg text-white/80 max-w-xl leading-relaxed">
              {t.home.heroDesc}
            </p>

            {/* 3D Floating Search Box with Crisp White Card */}
            <div className="pt-2">
              <form
                onSubmit={handleSearchSubmit}
                className="bg-white dark:bg-[#1E1B18] p-2 rounded-2xl shadow-3d-card flex items-center gap-2 border border-[#ECE1D2] dark:border-[#2E2822] max-w-xl"
              >
                <div className="pl-3 text-stone-400">
                  <Search className="w-5 h-5 text-[#E5590C]" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.common.searchPlaceholder}
                  className="font-sans flex-1 bg-transparent px-2 py-2 text-[#1C160F] dark:text-stone-100 text-sm placeholder:text-stone-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-sm font-bold shadow-3d-orange transition-all flex items-center gap-2 shrink-0 cursor-pointer active:scale-95"
                >
                  <span className="font-sans">{t.common.search}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Minimalist Luxury CTAs & Direct Alpine Filters */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => navigate('/tours')}
                className="px-6 py-3 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs sm:text-sm font-bold shadow-md shadow-orange-500/20 transition-all flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <Compass className="w-4 h-4" />
                <span className="font-sans">{t.home.viewAllTours}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              
              <button
                onClick={() => navigate('/leaderboard')}
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs sm:text-sm font-bold border border-white/25 transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
              >
                <Star className="w-4 h-4 text-amber-300" />
                <span className="font-sans">{t.nav.leaderboard}</span>
              </button>

              <div className="flex items-center gap-1.5 text-xs text-white/70 font-medium pl-1">
                <span>{t.home.popular}</span>
                {['Kazbegi', 'Svaneti', 'Tusheti'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      setSearchQuery(tag);
                      navigate(`/tours?q=${encodeURIComponent(tag)}`);
                    }}
                    className="px-2 py-0.5 rounded-md bg-white/15 text-white hover:bg-white/25 transition-colors text-[11px] backdrop-blur-sm"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3 pt-4 border-t border-white/20">
              <div className="flex -space-x-2">
                {['NK', 'AT', 'SL'].map((initials) => (
                  <div
                    key={initials}
                    className="w-8 h-8 rounded-full bg-white/15 border-2 border-black/30 backdrop-blur-sm flex items-center justify-center text-[10px] font-bold text-white"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1.5 text-sm text-white/70">
                <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
                <span className="font-bold text-white">4.9</span>
                <span>· 2,400+ {t.home.hikesCount}</span>
              </div>
            </div>
          </div>

          {/* Photo caption */}
          <div className="mt-10 flex items-center gap-2 text-white/70 text-xs">
            <MapPin className="w-3.5 h-3.5 text-orange-400" />
            <span>
              {t.home.locationTag} · {t.home.altihutTag} · 3,014m
            </span>
          </div>
        </div>
      </section>

      <Marquee navigate={navigate} />

      {/* Featured Experiences Grid — Curated Caucasus Departures */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 pb-4 border-b border-[#ECE1D2] dark:border-[#26211D]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#E5590C]" />
              <span className="text-xs font-semibold text-[#E5590C]">
                {t.home.guaranteedDepartures}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C160F] dark:text-[#EFEAE2]">
              {t.home.popularToursTitle}
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-1 max-w-xl">
              {t.home.popularToursDesc}
            </p>
          </div>
          <button
            onClick={() => navigate('/tours')}
            className="mt-3 sm:mt-0 text-sm font-bold text-[#E5590C] hover:text-[#C2470A] flex items-center gap-1.5 transition-colors cursor-pointer group"
          >
            <span>{t.home.viewAllTours}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-80 rounded-2xl bg-stone-200/60 dark:bg-stone-800 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTours.map((tour, i) => (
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
      </section>

      {/* Explore by Map — clickable Caucasus peaks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#E5590C]" />
            <span className="text-xs font-semibold text-[#E5590C]">
              {t.home.mapEyebrow}
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C160F] dark:text-[#EFEAE2]">
            {t.home.mapTitle}
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1 max-w-xl">
            {t.home.mapDesc}
          </p>
        </div>

        {visibleRegions.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {visibleRegions.map((region) => (
              <button
                key={region.id}
                onClick={() => flyToRegion(region)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeRegion === region.id
                    ? 'bg-[#E5590C] text-white shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                {region.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <div className="lg:col-span-2">
            <PeaksMap
              tours={allTours}
              selectedId={selectedMapTourId}
              onSelect={setSelectedMapTourId}
              focus={mapFocus}
            />
          </div>

          <div className="bg-white dark:bg-[#1B1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl overflow-hidden flex flex-col">
            {selectedMapTour ? (
              <>
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-100 dark:bg-stone-800 shrink-0">
                  <img
                    src={selectedMapTour.imageUrl || HERO_IMAGE}
                    alt={selectedMapTour.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md bg-white/90 dark:bg-stone-900/90 text-stone-800 dark:text-stone-200 border border-white/40 dark:border-white/10 shadow-sm">
                    {getTourTypeLabel(selectedMapTour.type, language)}
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-[#E5590C]" />
                    <span>{selectedMapTour.region || selectedMapTour.country}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedMapTour.durationDays} {t.common.days}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-stone-900 dark:text-stone-100 line-clamp-2">
                    {selectedMapTour.title}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed mt-1.5">
                    {selectedMapTour.description}
                  </p>
                  {(() => {
                    const stat = departureStats[selectedMapTour.id];
                    if (!stat || stat.left <= 0) return null;
                    const pct = Math.min(
                      100,
                      Math.round(((stat.total - stat.left) / Math.max(1, stat.total)) * 100)
                    );
                    return (
                      <div className="mt-3 mb-4">
                        <div className="h-1 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
                          <div className="h-full rounded-full bg-[#E5590C]" style={{ width: `${pct}%` }} />
                        </div>
                        <p
                          className={`text-[11px] font-semibold mt-1.5 ${
                            stat.left <= 5 ? 'text-[#E5590C]' : 'text-stone-500 dark:text-stone-400'
                          }`}
                        >
                          {stat.left <= 5
                            ? t.home.spotsLeft.replace('{n}', String(stat.left))
                            : t.home.spotsOpen.replace('{n}', String(stat.left))}
                        </p>
                      </div>
                    );
                  })()}
                  <div className="pt-4 mt-auto border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                    <span className="text-lg font-bold text-stone-900 dark:text-stone-100 tabular-nums">
                      ${selectedMapTour.pricePerPerson}
                      <span className="text-xs font-normal text-stone-500"> {t.home.perPerson}</span>
                    </span>
                    <button
                      onClick={() => navigate(`/tours/${selectedMapTour.id}`)}
                      className="px-5 py-2.5 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer active:scale-95"
                    >
                      <span>{t.home.viewTour}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8 gap-3">
                <MapPin className="w-8 h-8 text-stone-300 dark:text-stone-600" />
                <p className="text-sm text-stone-500 dark:text-stone-400">
                  {t.home.mapHint}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quiz — find your expedition */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#E5590C]" />
            <span className="text-xs font-semibold text-[#E5590C]">
              {t.home.quizEyebrow}
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C160F] dark:text-[#EFEAE2]">
            {t.home.quizTitle}
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1 max-w-xl">
            {t.home.quizDesc}
          </p>
        </div>
        <Quiz tours={allTours} navigate={navigate} />
      </section>

      {/* Travelers wall — verified reviews */}
      {wallReviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#E5590C]" />
                <span className="text-xs font-semibold text-[#E5590C]">
                  {t.home.wallEyebrow}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C160F] dark:text-[#EFEAE2]">
                {t.home.wallTitle}
              </h2>
              <p className="text-sm text-stone-600 dark:text-stone-400 mt-1 max-w-xl">
                {t.home.wallDesc}
              </p>
            </div>
            {wallAverage && (
              <div className="hidden sm:flex items-center gap-1.5 text-sm font-semibold shrink-0 pb-1">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                <span className="tabular-nums">{wallAverage}</span>
                <span className="text-stone-400 font-normal tabular-nums">({wallReviews.length})</span>
              </div>
            )}
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2 snap-x">
            {wallReviews.map((review) => (
              <div
                key={review.id}
                className="min-w-[280px] sm:min-w-[320px] max-w-[320px] snap-start bg-white dark:bg-[#1B1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl p-5 flex flex-col gap-3"
              >
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < review.rating
                          ? 'fill-amber-400 text-amber-500'
                          : 'text-stone-200 dark:text-stone-700'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed line-clamp-4 flex-1">
                  &ldquo;{review.comment}&rdquo;
                </p>
                <div className="pt-3 border-t border-stone-100 dark:border-stone-800/80 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-950/60 text-[#E5590C] flex items-center justify-center text-xs font-bold shrink-0">
                    {review.userFullName.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-stone-900 dark:text-stone-100 truncate">
                      {review.userFullName}
                    </p>
                    <p className="text-[11px] text-stone-500 truncate">{review.tourTitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Impact numbers — animated count-up */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: 2400, suffix: '+', label: t.home.hikesCount },
            { value: 54, suffix: '', label: t.home.statsSuccess },
            { value: 12, suffix: '', label: t.home.statsOperators },
            { value: 15, suffix: '', label: t.home.statsTrails },
          ].map((stat) => (
            <div key={stat.label} className="text-center space-y-1">
              <p className="font-display font-bold text-3xl sm:text-4xl text-[#1C160F] dark:text-[#EFEAE2]">
                <CountUp to={stat.value} />
                {stat.suffix && <span className="text-[#E5590C]">{stat.suffix}</span>}
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works + guarantees */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#E5590C]" />
            <span className="text-xs font-semibold text-[#E5590C]">
              {t.home.howEyebrow}
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C160F] dark:text-[#EFEAE2]">
            {t.home.howTitle}
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
            {t.home.howDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {[
            { n: '1', Icon: Search, title: t.home.howS1T, desc: t.home.howS1D },
            { n: '2', Icon: CreditCard, title: t.home.howS2T, desc: t.home.howS2D },
            { n: '3', Icon: Flag, title: t.home.howS3T, desc: t.home.howS3D },
          ].map(({ n, Icon, title, desc }) => (
            <div
              key={n}
              className="p-6 rounded-2xl bg-white dark:bg-[#1B1815] border border-[#ECE1D2] dark:border-[#2E2A25] space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/60 text-[#E5590C] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-display font-bold text-2xl text-stone-200 dark:text-stone-700">
                  {n}
                </span>
              </div>
              <h3 className="font-display font-bold text-base text-stone-900 dark:text-stone-100">
                {title}
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { Icon: ShieldCheck, label: t.footer.escrowProtected },
            { Icon: CreditCard, label: t.footer.stripeSecured },
            { Icon: BadgeCheck, label: t.footer.guideVerified },
            { Icon: Undo2, label: t.home.cancelFree },
          ].map(({ Icon, label }, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 p-4 rounded-2xl bg-white dark:bg-[#1B1815] border border-[#ECE1D2] dark:border-[#2E2A25]"
            >
              <Icon className="w-4 h-4 text-[#17795E] shrink-0" />
              <span className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* About — brand story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-white dark:bg-[#1B1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl overflow-hidden">
          <div className="relative h-64 lg:h-auto lg:min-h-[320px]">
            <img
              src={FOOD_IMAGE}
              alt={t.home.aboutTitle}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent lg:bg-gradient-to-r" />
          </div>
          <div className="p-8 sm:p-10 space-y-4 flex flex-col justify-center">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E5590C]" />
              <span className="text-xs font-semibold text-[#E5590C]">
                {t.home.aboutEyebrow}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C160F] dark:text-[#EFEAE2] leading-tight">
              {t.home.aboutTitle}
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              {t.home.aboutDesc}
            </p>
            <div className="pt-2">
              <button
                onClick={() => navigate('/business-network')}
                className="px-6 py-3 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer active:scale-95"
              >
                {t.home.aboutCta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Minimalist Pro Portals Strip (Clean, Uncluttered, Accessible) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12" data-reveal>
        <div className="bg-white/80 dark:bg-[#1A1613]/80 border border-[#ECE1D2] dark:border-[#2C2723] rounded-3xl p-6 sm:p-8 backdrop-blur-sm shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-stone-100 dark:border-stone-800">
            <div>
              <span className="text-[11px] font-bold text-[#E5590C] flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                <span>{t.home.specializedPortals}</span>
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1C160F] dark:text-[#EFEAE2] mt-1">
                {t.home.ecosystemPortalsTitle}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-stone-500 max-w-md">
              {t.home.ecosystemSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Tourist Market */}
            <div
              onClick={() => navigate('/tourist-market')}
              className="p-5 rounded-2xl bg-[#FDF9F3] dark:bg-[#201C18] border border-[#ECE1D2] dark:border-[#2E2822] hover:border-[#E5590C] transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400">
                    Market
                  </span>
                </div>
                <h4 className="font-display font-bold text-base text-stone-900 dark:text-stone-100 group-hover:text-[#E5590C] transition-colors">
                  {t.sections.touristMarketTitle}
                </h4>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 line-clamp-2">
                  {t.sections.touristMarketDesc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-stone-200/60 dark:border-stone-800 flex items-center justify-between text-xs font-bold text-[#E5590C]">
                <span>{t.home.openMarket}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Business Connect */}
            <div
              onClick={() => navigate('/business-network')}
              className="p-5 rounded-2xl bg-[#FDF9F3] dark:bg-[#201C18] border border-[#ECE1D2] dark:border-[#2E2822] hover:border-[#E5590C]/50 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400">
                    B2B Connect
                  </span>
                </div>
                <h4 className="font-display font-bold text-base text-stone-900 dark:text-stone-100 group-hover:text-[#E5590C] transition-colors">
                  {t.sections.businessHubTitle}
                </h4>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 line-clamp-2">
                  {t.sections.businessHubDesc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-stone-200/60 dark:border-stone-800 flex items-center justify-between text-xs font-bold text-[#E5590C]">
                <span>{t.home.partnerPortal}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Guide Studio */}
            <div
              onClick={() => navigate('/guide-studio')}
              className="p-5 rounded-2xl bg-[#FDF9F3] dark:bg-[#201C18] border border-[#ECE1D2] dark:border-[#2E2822] hover:border-[#E5590C]/50 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400">
                    Pro Studio
                  </span>
                </div>
                <h4 className="font-display font-bold text-base text-stone-900 dark:text-stone-100 group-hover:text-[#E5590C] transition-colors">
                  {t.sections.guideStudioTitle}
                </h4>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 line-clamp-2">
                  {t.sections.guideStudioDesc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-stone-200/60 dark:border-stone-800 flex items-center justify-between text-xs font-bold text-[#E5590C]">
                <span>{t.home.guideStudioBtn}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
