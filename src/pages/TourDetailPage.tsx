import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Tour, TourDeparture, TourComponent, Review, Booking } from '../types';
import {
  TOUR_TYPE_LABELS,
  DIFFICULTY_LABELS,
  COMPONENT_TYPE_LABELS,
} from '../constants';
import { LeafletMap } from '../components/LeafletMap';
import { ElevationProfile } from '../components/ElevationProfile';
import { StripeCheckout } from '../components/StripeCheckout';
import { Seo } from '../components/Seo';
import { useAuth } from '../context/AuthContext';
import {
  ChevronRight,
  Star,
  MapPin,
  Clock,
  Gauge,
  Users,
  CheckCircle2,
  Calendar,
  AlertCircle,
  PackageCheck,
  Building,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface TourDetailPageProps {
  tourId: string;
  navigate: (path: string) => void;
}

export const TourDetailPage: React.FC<TourDetailPageProps> = ({ tourId, navigate }) => {
  const { isAuthenticated, role } = useAuth();

  const [tour, setTour] = useState<Tour | null>(null);
  const [departures, setDepartures] = useState<TourDeparture[]>([]);
  const [components, setComponents] = useState<TourComponent[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Booking Flow Stage: 'select' | 'payment' | 'success'
  const [bookingStage, setBookingStage] = useState<'select' | 'payment' | 'success'>('select');
  const [selectedDepartureId, setSelectedDepartureId] = useState<string>('');
  const [participantsCount, setParticipantsCount] = useState<number>(1);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [isCreatingBooking, setIsCreatingBooking] = useState(false);

  // Current active booking being processed in Stripe
  const [currentBookingId, setCurrentBookingId] = useState<string | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  const loadTourData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [tourData, depData, compData, revData] = await Promise.all([
        api.getTourById(tourId),
        api.getDepartures(tourId),
        api.getTourComponents(tourId),
        api.getTourReviews(tourId),
      ]);

      setTour(tourData);
      setDepartures(depData);
      setComponents(compData);
      setReviews(revData);

      if (depData.length > 0) {
        setSelectedDepartureId(depData[0].id);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Experience not found or unavailable.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTourData();
  }, [tourId]);

  const selectedDeparture = departures.find((d) => d.id === selectedDepartureId);

  const handleStartBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError(null);

    if (!selectedDepartureId) {
      setBookingError('Please choose a departure date.');
      return;
    }

    if (!selectedDeparture) {
      setBookingError('Selected departure is unavailable.');
      return;
    }

    // Spot validation
    const spotsRemaining =
      selectedDeparture.spotsRemaining ??
      (selectedDeparture.maxParticipants - (selectedDeparture.bookedParticipants || 0));

    if (participantsCount > spotsRemaining) {
      setBookingError(`Only ${spotsRemaining} spots remaining on this departure.`);
      return;
    }

    // If deadline passed
    if (new Date(selectedDeparture.bookingDeadline).getTime() < Date.now()) {
      setBookingError('Booking deadline for this departure has passed.');
      return;
    }

    try {
      setIsCreatingBooking(true);
      const res = await api.createBooking({
        tourDepartureId: selectedDepartureId,
        numberOfParticipants: participantsCount,
      });

      setCurrentBookingId(res.id);
      setClientSecret(res.clientSecret);
      setBookingStage('payment');
    } catch (err: unknown) {
      setBookingError(err instanceof Error ? err.message : 'Failed to initialize booking.');
    } finally {
      setIsCreatingBooking(false);
    }
  };

  const handlePaymentSuccess = (booking: Booking) => {
    setConfirmedBooking(booking);
    setBookingStage('success');
  };

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return iso;
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="h-10 bg-stone-200 dark:bg-stone-800 rounded-xl w-1/3 mb-6 animate-pulse" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <div className="h-96 bg-stone-200 dark:bg-stone-800 rounded-2xl animate-pulse" />
          </div>
          <div className="h-80 bg-stone-200 dark:bg-stone-800 rounded-2xl animate-pulse" />
        </div>
      </div>
    );
  }

  if (error || !tour) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <AlertCircle className="w-12 h-12 text-[#C6432E] mx-auto mb-4" />
        <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100 mb-2">
          Experience Unavailable
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400 mb-6">
          {error || 'This tour is unpublished or does not exist.'}
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => loadTourData()}
            className="px-5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 text-xs font-semibold transition-colors"
          >
            Retry
          </button>
          <button
            onClick={() => navigate('/tours')}
            className="px-5 py-2.5 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs font-semibold transition-colors"
          >
            Browse All Experiences
          </button>
        </div>
      </div>
    );
  }

  const spotsLeft = selectedDeparture
    ? selectedDeparture.spotsRemaining ??
      (selectedDeparture.maxParticipants - (selectedDeparture.bookedParticipants || 0))
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <Seo
        title={`${tour.title} — ${tour.region || tour.country}`}
        description={tour.description ? tour.description.slice(0, 160) : `Book ${tour.title} in ${tour.country} on Montera.`}
        image={tour.imageUrl || undefined}
        type="product"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'TouristTrip',
          name: tour.title,
          description: tour.description,
          touristType: String(tour.type),
          offers: {
            '@type': 'Offer',
            price: tour.pricePerPerson,
            priceCurrency: 'USD',
            availability: departures.length > 0 ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
          },
          provider: {
            '@type': 'Organization',
            name: tour.operatorName || 'Montera Certified Operator',
          },
          itinerary: {
            '@type': 'ItemList',
            itemListElement: components.map((c, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: c.title,
              description: `${c.componentType} experience component`,
            })),
          },
        }}
      />
      {/* Breadcrumb per brief §8 */}
      <nav className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
        <button onClick={() => navigate('/tours')} className="hover:text-[#E5590C]">
          Experiences
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span>{tour.country}</span>
        {tour.region && (
          <>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>{tour.region}</span>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-stone-800 dark:text-stone-200 truncate max-w-xs">{tour.title}</span>
      </nav>

      {/* Hero Title & Host Section */}
      <div className="space-y-4">
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 dark:text-stone-100 tracking-tight text-balance">
          {tour.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          {/* Guide profile link per brief */}
          <button
            onClick={() => navigate(`/guides/${tour.operatorId}`)}
            className="flex items-center gap-2 group text-stone-700 dark:text-stone-300 hover:text-[#E5590C]"
          >
            <div className="w-6 h-6 rounded-full bg-stone-200 dark:bg-stone-800 text-[#E5590C] flex items-center justify-center text-xs font-bold font-mono">
              ★
            </div>
            <span className="font-semibold group-hover:underline">
              {tour.operatorName || 'Certified Mountain Guide'}
            </span>
          </button>

          <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">·</span>

          <div className="flex items-center gap-1.5 text-stone-700 dark:text-stone-300">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span className="font-mono font-semibold">{tour.averageRating || 5.0}</span>
            <span className="text-stone-500">({tour.reviewCount || 0} reviews)</span>
          </div>

          <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">·</span>

          <span className="flex items-center gap-1 text-stone-600 dark:text-stone-400">
            <MapPin className="w-4 h-4 text-[#E5590C]" />
            {tour.region ? `${tour.region}, ${tour.country}` : tour.country}
          </span>
        </div>
      </div>

      {/* Signpost Bar per brief §8: Duration, Difficulty, Price, Type */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/60 text-[#E5590C] flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-stone-400 block">Duration</span>
            <span className="font-medium text-stone-900 dark:text-stone-100 text-sm">
              {tour.durationDays} {tour.durationDays === 1 ? 'Day' : 'Days'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 flex items-center justify-center shrink-0">
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-stone-400 block">Difficulty</span>
            <span className="font-medium text-stone-900 dark:text-stone-100 text-sm">
              {DIFFICULTY_LABELS[tour.difficultyLevel]}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-[#B9791A] flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-stone-400 block">Category</span>
            <span className="font-medium text-stone-900 dark:text-stone-100 text-sm">
              {TOUR_TYPE_LABELS[tour.type]}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-stone-400 block">Group Size</span>
            <span className="font-medium text-stone-900 dark:text-stone-100 text-sm font-mono">
              Max {tour.maxParticipants} Guests
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Layout with Sticky Booking Module */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        {/* Left Column (2 Cols): Photo, Itinerary, Route Map, Components, Reviews */}
        <div className="lg:col-span-2 space-y-10">
          {/* Main Photo */}
          {tour.imageUrl && (
            <div className="rounded-2xl overflow-hidden aspect-[16/9] w-full border border-[#ECE1D2] dark:border-[#2E2A25] shadow-xs">
              <img
                src={tour.imageUrl}
                alt={tour.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          {/* Description */}
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100">
              About This Experience
            </h2>
            <div className="prose dark:prose-invert text-stone-700 dark:text-stone-300 text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {tour.description}
            </div>
          </div>

          {/* Leaflet Topographic Route Map (OpenTopoMap · Leaflet 1.9.4) */}
          {(() => {
            const effectiveRoutePoints = (tour.routePoints && tour.routePoints.length > 0)
              ? tour.routePoints
              : tour.region?.toLowerCase().includes('tbilisi')
                ? [
                    { sequenceOrder: 1, latitude: 41.6895, longitude: 44.7985, label: 'Meidan Square / Sololaki' },
                    { sequenceOrder: 2, latitude: 41.6872, longitude: 44.8035, label: 'Narikala Fortress Trail' },
                    { sequenceOrder: 3, latitude: 41.6858, longitude: 44.7928, label: 'Botanical Ridge Viewpoint' },
                    { sequenceOrder: 4, latitude: 41.6931, longitude: 44.8012, label: 'Historic Wine Vaults' },
                  ]
                : tour.region?.toLowerCase().includes('kojori')
                ? [
                    { sequenceOrder: 1, latitude: 41.6625, longitude: 44.7121, label: 'Kojori Pine Trailhead' },
                    { sequenceOrder: 2, latitude: 41.6542, longitude: 44.6983, label: 'Azeula Fortress Lookout' },
                    { sequenceOrder: 3, latitude: 41.6491, longitude: 44.6854, label: 'Nomad Forest Amphitheater' },
                  ]
                : [
                    { sequenceOrder: 1, latitude: 42.6625, longitude: 44.6202, label: 'Stepantsminda Basecamp' },
                    { sequenceOrder: 2, latitude: 42.6628, longitude: 44.6125, label: 'Gergeti Trinity Church' },
                    { sequenceOrder: 3, latitude: 42.6710, longitude: 44.5820, label: 'Sabertse Pass & Altihut (3014m)' },
                    { sequenceOrder: 4, latitude: 42.6840, longitude: 44.5510, label: 'Glacier Plateau Terminal' },
                  ];

            return (
              <div className="space-y-4">
                <div className="flex items-baseline justify-between">
                  <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100">
                    Expedition Trail Map
                  </h2>
                  <span className="text-xs font-mono text-[#E5590C] font-semibold">
                    OpenTopoMap · Leaflet 1.9.4 · {effectiveRoutePoints.length} Waypoints
                  </span>
                </div>
                <LeafletMap routePoints={effectiveRoutePoints} />
                <ElevationProfile routePoints={effectiveRoutePoints} />
              </div>
            );
          })()}

          {/* "What's Included" Experience Blocks / Components per brief §8 */}
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100">
              What's Included in This Experience
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Integrated service blocks booked with certified local partner businesses.
            </p>

            {components.length === 0 ? (
              <div className="p-5 bg-stone-50 dark:bg-stone-900/50 rounded-xl border border-stone-200 dark:border-stone-800 text-xs text-stone-500">
                All mountain guiding, basic logistics, and safety equipment are included.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {components.map((comp) => (
                  <div
                    key={comp.id}
                    className="p-4 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-xl flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 flex items-center justify-center shrink-0 mt-0.5">
                      <PackageCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] text-stone-400 block">
                        {COMPONENT_TYPE_LABELS[comp.componentType]}
                      </span>
                      <h4 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                        {comp.title}
                      </h4>
                      {comp.partnerName && (
                        <p className="text-xs text-stone-500 mt-0.5 flex items-center gap-1">
                          <Building className="w-3 h-3 text-stone-400" />
                          <span>{comp.partnerName}</span>
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Reviews Section per brief §8 */}
          <div className="space-y-6 pt-6 border-t border-[#ECE1D2] dark:border-[#26211D]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100">
                Verified Guest Reviews
              </h2>
              <div className="flex items-center gap-1.5 text-sm font-semibold">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                <span className="font-mono">{tour.averageRating || 5.0}</span>
                <span className="text-stone-400 font-normal">({reviews.length} reviews)</span>
              </div>
            </div>

            {reviews.length === 0 ? (
              <p className="text-xs text-stone-500 italic">
                No reviews submitted for this departure yet. Reviews can be posted only by travelers after operator-confirmed tour completion.
              </p>
            ) : (
              <div className="space-y-4">
                {reviews.map((rev) => (
                  <div
                    key={rev.id || Math.random()}
                    className="p-5 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-xl space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-200 flex items-center justify-center text-xs font-bold font-mono">
                          {rev.userFullName.charAt(0)}
                        </div>
                        <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                          {rev.userFullName}
                        </span>
                      </div>

                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < rev.rating
                                ? 'fill-amber-400 text-amber-500'
                                : 'text-stone-200 dark:text-stone-700'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {rev.comment && (
                      <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                        "{rev.comment}"
                      </p>
                    )}

                    {rev.createdAt && (
                      <span className="text-[11px] font-mono text-stone-400 block">
                        {formatDate(rev.createdAt)}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column (1 Col): Sticky Booking Card with 3 Stages per brief §8 */}
        <div className="lg:sticky lg:top-24 space-y-4">
          {bookingStage === 'select' && (
            <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl p-6 shadow-sm space-y-6">
              <div className="flex items-baseline justify-between pb-4 border-b border-stone-100 dark:border-stone-800">
                <div>
                  <span className="text-xs text-stone-400 block">Price per guest</span>
                  <span className="font-mono text-2xl font-bold text-stone-900 dark:text-stone-100">
                    ${tour.pricePerPerson}
                  </span>
                  <span className="text-xs text-stone-500"> {tour.currency}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-stone-400 block">Category</span>
                  <span className="text-xs font-semibold text-[#E5590C]">
                    {TOUR_TYPE_LABELS[tour.type]}
                  </span>
                </div>
              </div>

              {bookingError && (
                <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 rounded-lg text-xs text-red-700 dark:text-red-400 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{bookingError}</span>
                </div>
              )}

              <form onSubmit={handleStartBooking} className="space-y-4">
                {/* Departures dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                    Select Guaranteed Departure
                  </label>
                  {departures.length === 0 ? (
                    <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 rounded-xl text-xs text-amber-800 dark:text-amber-300">
                      No upcoming departures available for this experience right now. Check back soon.
                    </div>
                  ) : (
                    <select
                      value={selectedDepartureId}
                      onChange={(e) => setSelectedDepartureId(e.target.value)}
                      className="w-full px-3 py-2.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                    >
                      {departures.map((d) => {
                        const remaining =
                          d.spotsRemaining ?? (d.maxParticipants - (d.bookedParticipants || 0));
                        return (
                          <option key={d.id} value={d.id}>
                            {formatDate(d.departureDate)} · {remaining} spots remaining
                          </option>
                        );
                      })}
                    </select>
                  )}
                </div>

                {/* Spot remaining badge & deadline info */}
                {selectedDeparture && (
                  <div className="p-3 bg-stone-50 dark:bg-stone-900/40 rounded-xl text-xs space-y-1 font-mono">
                    <div className="flex justify-between text-stone-600 dark:text-stone-400">
                      <span>Available Capacity:</span>
                      <span className="font-semibold text-stone-900 dark:text-stone-100">
                        {spotsLeft} spots
                      </span>
                    </div>
                    <div className="flex justify-between text-stone-600 dark:text-stone-400">
                      <span>Booking Deadline:</span>
                      <span>{formatDate(selectedDeparture.bookingDeadline)}</span>
                    </div>
                  </div>
                )}

                {/* Participants Counter 1..50 */}
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                    Number of Guests (1–50)
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min={1}
                      max={Math.min(50, Math.max(1, spotsLeft))}
                      value={participantsCount}
                      onChange={(e) => setParticipantsCount(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-sm font-mono text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                    />
                    <div className="text-right shrink-0">
                      <span className="text-[11px] text-stone-400 block">Subtotal</span>
                      <span className="font-mono text-base font-bold text-[#E5590C]">
                        ${tour.pricePerPerson * participantsCount}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={departures.length === 0 || spotsLeft === 0 || isCreatingBooking}
                  className="w-full py-3 px-4 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-xs disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCreatingBooking ? (
                    'Preparing Checkout...'
                  ) : (
                    <>
                      <span>Reserve Spot</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="pt-2 border-t border-stone-100 dark:border-stone-800 flex items-center justify-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                <ShieldCheck className="w-4 h-4 text-[#17795E]" />
                <span>Held in escrow · Free cancellation before deadline</span>
              </div>
            </div>
          )}

          {/* Stage 2: Stripe Payment Form */}
          {bookingStage === 'payment' && currentBookingId && clientSecret && (
            <StripeCheckout
              bookingId={currentBookingId}
              clientSecret={clientSecret}
              totalPrice={tour.pricePerPerson * participantsCount}
              currency={tour.currency}
              onSuccess={handlePaymentSuccess}
              onCancel={() => setBookingStage('select')}
            />
          )}

          {/* Stage 3: Success Screen */}
          {bookingStage === 'success' && (
            <div className="bg-white dark:bg-[#1C1815] border border-emerald-200 dark:border-emerald-800/60 rounded-2xl p-6 text-center space-y-4 shadow-sm animate-in fade-in duration-200">
              <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-[#17795E] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-display font-bold text-xl text-stone-900 dark:text-stone-100">
                Booking Confirmed!
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Your payment of{' '}
                <strong className="font-mono text-stone-900 dark:text-stone-100">
                  ${tour.pricePerPerson * participantsCount}
                </strong>{' '}
                has been placed in platform escrow hold. Your spot is secured for{' '}
                <strong className="text-stone-900 dark:text-stone-100">
                  {selectedDeparture ? formatDate(selectedDeparture.departureDate) : ''}
                </strong>
                .
              </p>

              <div className="pt-4 flex flex-col gap-2">
                <button
                  onClick={() => navigate('/my-bookings')}
                  className="w-full py-2.5 px-4 rounded-xl bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  View My Bookings
                </button>
                <button
                  onClick={() => {
                    setBookingStage('select');
                    setConfirmedBooking(null);
                  }}
                  className="w-full py-2 px-4 rounded-xl text-xs text-stone-500 hover:text-stone-800 transition-colors"
                >
                  Book Another Departure
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
