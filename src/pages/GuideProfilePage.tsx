import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { OperatorProfile, Tour } from '../types';
import {
  TOUR_TYPE_LABELS,
  DIFFICULTY_LABELS,
} from '../constants';
import { Seo } from '../components/Seo';
import {
  Star,
  Award,
  CheckCircle2,
  Compass,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  ChevronLeft,
} from 'lucide-react';

interface GuideProfilePageProps {
  operatorId: string;
  navigate: (path: string) => void;
}

export const GuideProfilePage: React.FC<GuideProfilePageProps> = ({ operatorId, navigate }) => {
  const [profile, setProfile] = useState<OperatorProfile | null>(null);
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadGuide() {
      try {
        setLoading(true);
        const [profileData, allTours] = await Promise.all([
          api.getOperatorProfile(operatorId),
          api.getPublishedTours(),
        ]);
        setProfile(profileData);
        // Filter this operator's tours per brief §8
        setTours(allTours.filter((t) => t.operatorId === operatorId));
      } catch (err) {
        console.error('Failed to load guide profile', err);
      } finally {
        setLoading(false);
      }
    }
    loadGuide();
  }, [operatorId]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 space-y-6">
        <div className="h-40 bg-stone-200 dark:bg-stone-800 rounded-2xl animate-pulse" />
        <div className="h-60 bg-stone-200 dark:bg-stone-800 rounded-2xl animate-pulse" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <p className="text-sm text-stone-500 mb-4">Guide profile could not be found.</p>
        <button
          onClick={() => navigate('/tours')}
          className="px-4 py-2 bg-[#E5590C] text-white rounded-xl text-xs font-semibold"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <Seo
        title={`${profile.companyName} — Certified Tour Guide & Operator`}
        description={`Explore verified Caucasus tours and outdoor experiences led by ${profile.companyName}. Rated ${profile.averageRating}/5 across ${profile.reviewCount} reviews.`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: profile.companyName,
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: profile.averageRating,
            reviewCount: profile.reviewCount,
            bestRating: '5',
            worstRating: '1',
          },
        }}
      />
      <button
        onClick={() => navigate(-1 as any)}
        className="inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      {/* Guide Header Banner */}
      <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl p-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-orange-100 dark:bg-orange-950/80 text-[#E5590C] flex items-center justify-center font-display text-2xl sm:text-3xl font-bold shadow-xs">
            {profile.companyName.charAt(0)}
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100">
                {profile.companyName}
              </h1>
              <span title="Verified Operator">
                <ShieldCheck className="w-5 h-5 text-[#17795E]" />
              </span>
            </div>

            {/* Trust system line: ★ avg · N reviews · M completed per brief §8 */}
            <div className="flex items-center gap-3 text-xs sm:text-sm text-stone-600 dark:text-stone-400 font-mono">
              <span className="flex items-center gap-1 font-semibold text-stone-900 dark:text-stone-100">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                {profile.averageRating}
              </span>
              <span aria-hidden="true">·</span>
              <span>{profile.reviewCount} reviews</span>
              <span aria-hidden="true">·</span>
              <span className="text-stone-900 dark:text-stone-100 font-semibold">
                {profile.completedToursCount} completed tours
              </span>
            </div>

            {profile.bio && (
              <p className="text-xs text-stone-500 dark:text-stone-400 max-w-xl pt-1">
                {profile.bio}
              </p>
            )}
          </div>
        </div>

        <div className="px-4 py-3 bg-stone-50 dark:bg-stone-900/60 rounded-2xl border border-stone-200 dark:border-stone-800 text-xs space-y-1">
          <span className="text-stone-400 block font-mono">Operator ID</span>
          <span className="font-mono text-stone-700 dark:text-stone-300 font-medium">
            {profile.operatorId}
          </span>
        </div>
      </div>

      {/* Guide's Experiences Catalog */}
      <div className="space-y-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100">
            Experiences by {profile.companyName}
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            All active departures guaranteed and managed directly by this operator.
          </p>
        </div>

        {tours.length === 0 ? (
          <div className="p-8 text-center bg-white dark:bg-[#1C1815] border border-stone-200 dark:border-stone-800 rounded-2xl text-xs text-stone-500">
            No published departures currently active for this operator.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map((tour) => (
              <div
                key={tour.id}
                onClick={() => navigate(`/tours/${tour.id}`)}
                className="group cursor-pointer bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100 dark:bg-stone-900">
                  {tour.imageUrl ? (
                    <img
                      src={tour.imageUrl}
                      alt={tour.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-stone-400">
                      <Compass className="w-10 h-10" />
                    </div>
                  )}

                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded text-[11px] font-semibold tracking-wide border backdrop-blur-md bg-white/90 dark:bg-stone-900/90 text-stone-800 dark:text-stone-200 border-stone-200 dark:border-stone-700">
                    {TOUR_TYPE_LABELS[tour.type]}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-stone-500 mb-2">
                      <span>{tour.durationDays} {tour.durationDays === 1 ? 'day' : 'days'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{DIFFICULTY_LABELS[tour.difficultyLevel]}</span>
                    </div>

                    <h3 className="font-display font-semibold text-base text-stone-900 dark:text-stone-100 line-clamp-2 group-hover:text-[#E5590C] transition-colors mb-2">
                      {tour.title}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                    <span className="font-mono text-base font-bold text-stone-900 dark:text-stone-100">
                      ${tour.pricePerPerson}
                    </span>
                    <span className="text-xs text-[#E5590C] font-semibold flex items-center gap-1">
                      <span>Book departure</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
