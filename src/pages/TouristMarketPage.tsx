import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import { Tour, TourDeparture, Booking, TourType } from '../types';
import { Seo } from '../components/Seo';
import { useAuth } from '../context/AuthContext';
import { firestoreSync } from '../services/firestoreSync';
import {
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Users,
  CreditCard,
  Wine,
  Car,
  Home,
  Mountain,
  Compass,
  QrCode,
  ArrowRight,
  X,
  Lock,
  Download,
} from 'lucide-react';

interface TouristMarketPageProps {
  navigate: (path: string) => void;
}

export const TouristMarketPage: React.FC<TouristMarketPageProps> = ({ navigate }) => {
  const { t } = useLanguage();
  const tm = t.touristMarketPage;
  const { session, isAuthenticated } = useAuth();

  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Checkout Modal State
  const [activeTour, setActiveTour] = useState<Tour | null>(null);
  const [departures, setDepartures] = useState<TourDeparture[]>([]);
  const [selectedDepartureId, setSelectedDepartureId] = useState<string>('');
  const [participantCount, setParticipantCount] = useState<number>(2);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  // Card inputs simulation
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExp, setCardExp] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');

  useEffect(() => {
    loadTours();
  }, []);

  const loadTours = async () => {
    try {
      setLoading(true);
      const data = await api.getPublishedTours();
      setTours(data);
    } catch (err) {
      console.error('Failed to load tours:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCheckout = async (tour: Tour) => {
    setActiveTour(tour);
    setConfirmedBooking(null);
    try {
      const deps = await api.getDepartures(tour.id);
      setDepartures(deps);
      if (deps.length > 0) {
        setSelectedDepartureId(deps[0].id);
      }
    } catch (err) {
      console.error('Failed to load departures for checkout:', err);
    }
  };

  const handleConfirmPurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTour) return;

    try {
      setProcessingPayment(true);
      let depId = selectedDepartureId;
      if (!depId && departures.length > 0) {
        depId = departures[0].id;
      }

      // If no departure exists, create a quick one for next week
      if (!depId) {
        const nextWeek = new Date(Date.now() + 86400000 * 7).toISOString();
        const dep = await api.createDeparture(activeTour.id, {
          departureDate: nextWeek,
          minParticipants: 1,
          maxParticipants: activeTour.maxParticipants || 10,
          bookingDeadline: new Date(Date.now() + 86400000 * 5).toISOString(),
        });
        depId = dep.id;
      }

      // Create Booking
      const bookingResp = await api.createBooking({
        tourDepartureId: depId,
        numberOfParticipants: participantCount,
      });

      // Verify payment with card
      const finalized = await api.syncPayment(bookingResp.id);

      setConfirmedBooking(finalized);
      void firestoreSync.saveBooking(finalized);
    } catch (err) {
      console.error('Payment error:', err);
    } finally {
      setProcessingPayment(false);
    }
  };

  const filteredTours = tours.filter((tour) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'wine') return tour.type === TourType.Food;
    if (selectedCategory === 'hiking') return tour.type === TourType.Hiking || tour.type === TourType.Trekking;
    if (selectedCategory === 'climb') return tour.type === TourType.Climbing;
    return true;
  });

  const subtotal = activeTour ? activeTour.pricePerPerson * participantCount : 0;
  const escrowProtection = 15;
  const grandTotal = subtotal + escrowProtection;

  return (
    <div className="space-y-16 pb-24">
      <Seo
        title={`${tm.heroTitle} — Montera`}
        description={tm.heroSubtitle}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF5ED] to-[#FDF9F3] dark:from-[#1A1613] dark:to-[#12100E] border-b border-[#ECE1D2] dark:border-[#26211D] pt-14 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E5590C]/10 text-[#E5590C] text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{tm.heroBadge}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold text-stone-900 dark:text-stone-100 leading-tight">
              {tm.heroTitle}
            </h1>

            <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 leading-relaxed">
              {tm.heroSubtitle}
            </p>
          </div>

          {/* Value Badges */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>{tm.escrowBadge}</span>
            </div>

            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/40 text-[#E5590C] border border-orange-200 dark:border-orange-800 text-xs font-medium">
              <Compass className="w-4 h-4" />
              <span>{tm.certifiedGuideBadge}</span>
            </div>

            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700 text-xs font-medium">
              <Sparkles className="w-4 h-4 text-stone-400" />
              <span>{tm.allInclusiveBadge}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs & Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center gap-2 border-b border-[#ECE1D2] dark:border-[#26211D] pb-4">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#E5590C] text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            {tm.filterAll}
          </button>
          <button
            onClick={() => setSelectedCategory('hiking')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              selectedCategory === 'hiking'
                ? 'bg-[#E5590C] text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            {tm.filterHiking}
          </button>
          <button
            onClick={() => setSelectedCategory('wine')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              selectedCategory === 'wine'
                ? 'bg-[#E5590C] text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            {tm.filterWine}
          </button>
          <button
            onClick={() => setSelectedCategory('climb')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              selectedCategory === 'climb'
                ? 'bg-[#E5590C] text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            {tm.filter4x4}
          </button>
        </div>

        {loading ? (
          <div className="py-20 text-center text-sm text-stone-500">{t.common.loading}</div>
        ) : filteredTours.length === 0 ? (
          <div className="py-20 text-center text-sm text-stone-500">{tm.noToursFound}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour) => (
              <div
                key={tour.id}
                className="card-3d bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#26211D] rounded-3xl overflow-hidden shadow-3d-card flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 dark:bg-stone-800">
                    <img
                      src={tour.imageUrl || 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'}
                      alt={tour.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full bg-[#E5590C] text-[11px] font-bold text-white shadow-sm">
                        {tm.allInclusiveBadge}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                      <span>{tour.region || tour.country}</span>
                      <span aria-hidden="true">·</span>
                      <span>{tour.durationDays} {t.common.days}</span>
                      <span aria-hidden="true">·</span>
                      <span>★ {tour.averageRating ? tour.averageRating.toFixed(1) : '5.0'}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-stone-900 dark:text-stone-100 line-clamp-2">
                      {tour.title}
                    </h3>

                    <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed">
                      {tour.description}
                    </p>

                    {/* What's included checkmarks */}
                    <div className="pt-2 border-t border-stone-100 dark:border-stone-800/80 space-y-2">
                      <h4 className="text-[11px] font-semibold text-stone-500 dark:text-stone-400">
                        {tm.whatsIncludedTitle}
                      </h4>
                      <ul className="text-xs text-stone-700 dark:text-stone-300 space-y-1.5">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>GMGA / UIAA Certified Lead Guide</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Off-Road Transport & Pick-up</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Wine Cellar Tasting or Alpine Meals</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Bank-Grade Escrow Guarantee</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Footer price & actions */}
                <div className="p-6 pt-0">
                  <div className="pt-4 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-stone-500 block">{tm.subtotal}</span>
                      <div className="flex items-baseline gap-1">
                        <span className="font-mono font-bold text-2xl text-stone-900 dark:text-stone-100 tabular-nums">
                          ${tour.pricePerPerson}
                        </span>
                        <span className="text-xs text-stone-500">{tm.perPerson}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleOpenCheckout(tour)}
                      className="px-5 py-2.5 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs font-bold shadow-3d-orange transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer"
                    >
                      <span>{tm.bookInstantPass}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Interactive Checkout Drawer / Modal */}
      {activeTour && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#26211D] rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative space-y-6">
            <button
              onClick={() => setActiveTour(null)}
              className="absolute top-5 right-5 p-2 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              <X className="w-5 h-5" />
            </button>

            {confirmedBooking ? (
              /* Success Boarding Pass View */
              <div className="text-center space-y-6 py-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-1">
                  <h3 className="font-display font-bold text-2xl text-stone-900 dark:text-stone-100">
                    Booking Confirmed!
                  </h3>
                  <p className="text-xs text-stone-500">
                    {tm.instantPassNotice}
                  </p>
                </div>

                {/* Digital Boarding Pass */}
                <div className="p-6 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-left space-y-4">
                  <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-3">
                    <span className="font-display font-bold text-sm text-[#E5590C]">
                      Montera Departure Pass
                    </span>
                    <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      PAID & ESCROW VERIFIED
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-bold text-base text-stone-900 dark:text-stone-100">
                      {activeTour.title}
                    </h4>
                    <p className="text-xs text-stone-500">
                      Pass ID: <span className="font-mono font-semibold">{confirmedBooking.id}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs pt-2">
                    <div>
                      <span className="text-stone-500 block">Participants:</span>
                      <strong className="text-stone-800 dark:text-stone-200">{participantCount} Hikers</strong>
                    </div>
                    <div>
                      <span className="text-stone-500 block">Total Amount:</span>
                      <strong className="text-stone-800 dark:text-stone-200">${grandTotal} USD</strong>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-dashed border-stone-300 dark:border-stone-700 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <QrCode className="w-10 h-10 text-stone-700 dark:text-stone-300" />
                      <span className="text-[10px] text-stone-500 leading-tight">
                        Present to lead guide<br />at Kazbegi trailhead
                      </span>
                    </div>
                    <button
                      onClick={() => navigate('/my-bookings')}
                      className="px-4 py-2 rounded-xl bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-xs font-semibold"
                    >
                      {t.nav.myBookings} →
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Checkout Form */
              <form onSubmit={handleConfirmPurchase} className="space-y-5">
                <div>
                  <span className="text-xs font-semibold text-[#E5590C] block mb-1">
                    {tm.checkoutTitle}
                  </span>
                  <h3 className="font-display font-bold text-xl text-stone-900 dark:text-stone-100">
                    {activeTour.title}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                      {tm.departureDate}
                    </label>
                    <select
                      value={selectedDepartureId}
                      onChange={(e) => setSelectedDepartureId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                    >
                      {departures.length > 0 ? (
                        departures.map((d) => (
                          <option key={d.id} value={d.id}>
                            {new Date(d.departureDate).toLocaleDateString()}
                          </option>
                        ))
                      ) : (
                        <option value="">Guaranteed Weekend Departure</option>
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                      {tm.hikersCount}
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setParticipantCount((prev) => Math.max(1, prev - 1))}
                        className="w-10 h-10 rounded-xl border border-stone-200 dark:border-stone-800 flex items-center justify-center font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
                      >
                        -
                      </button>
                      <span className="font-mono font-bold text-base w-8 text-center text-stone-900 dark:text-stone-100">
                        {participantCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setParticipantCount((prev) => Math.min(activeTour.maxParticipants || 10, prev + 1))}
                        className="w-10 h-10 rounded-xl border border-stone-200 dark:border-stone-800 flex items-center justify-center font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Card input simulation */}
                <div className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-stone-700 dark:text-stone-300">
                    <span className="flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4 text-[#E5590C]" />
                      <span>Credit or Debit Card</span>
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-emerald-600 font-mono">
                      <Lock className="w-3 h-3" />
                      <span>Stripe 256-bit Encrypted</span>
                    </span>
                  </div>

                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="Card Number"
                    className="w-full px-3.5 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs font-mono text-stone-900 dark:text-stone-100 focus:outline-none"
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={cardExp}
                      onChange={(e) => setCardExp(e.target.value)}
                      placeholder="MM/YY"
                      className="px-3.5 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs font-mono text-stone-900 dark:text-stone-100 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      placeholder="CVC"
                      className="px-3.5 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs font-mono text-stone-900 dark:text-stone-100 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Price summary */}
                <div className="space-y-2 text-xs font-mono pt-2">
                  <div className="flex items-center justify-between text-stone-600 dark:text-stone-400">
                    <span>${activeTour.pricePerPerson} × {participantCount} Hikers:</span>
                    <span>${subtotal} USD</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-600 dark:text-stone-400">
                    <span>{tm.taxesEscrow}:</span>
                    <span>${escrowProtection} USD</span>
                  </div>
                  <div className="pt-2 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between text-base font-bold text-stone-900 dark:text-stone-100">
                    <span>{tm.totalToPay}:</span>
                    <span className="text-xl text-[#E5590C]">${grandTotal} USD</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={processingPayment}
                  className="w-full py-3.5 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] disabled:opacity-50 text-white font-semibold text-sm shadow-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>{processingPayment ? 'Processing Escrow Deposit...' : `${tm.payWithCard} ($${grandTotal})`}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
