import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import { Tour, Partner, TourType, DifficultyLevel } from '../types';
import { Seo } from '../components/Seo';
import { firestoreSync } from '../services/firestoreSync';
import {
  Award,
  Compass,
  Layers,
  Sparkles,
  Plus,
  Trash2,
  CheckCircle2,
  Mountain,
  MapPin,
  Calendar,
  Users,
  DollarSign,
  ArrowRight,
  ShieldCheck,
  Star,
  Clock,
  Wine,
  Car,
  Home,
  UtensilsCrossed,
  Check,
} from 'lucide-react';

interface GuideStudioPageProps {
  navigate: (path: string) => void;
}

export const GuideStudioPage: React.FC<GuideStudioPageProps> = ({ navigate }) => {
  const { t } = useLanguage();
  const gs = t.guideStudioPage;

  const [partners, setPartners] = useState<Partner[]>([]);
  const [selectedPartnerIds, setSelectedPartnerIds] = useState<string[]>([]);
  const [partnerCustomCosts, setPartnerCustomCosts] = useState<Record<string, number>>({});

  // Tour form inputs
  const [title, setTitle] = useState('');
  const [region, setRegion] = useState('Kazbegi Alpine Valley');
  const [tourType, setTourType] = useState<TourType>(TourType.Trekking);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(DifficultyLevel.Moderate);
  const [durationDays, setDurationDays] = useState<number>(3);
  const [maxParticipants, setMaxParticipants] = useState<number>(10);
  const [guideFee, setGuideFee] = useState<number>(120);
  const [description, setDescription] = useState('');
  const [departureDate, setDepartureDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().split('T')[0];
  });

  const [publishing, setPublishing] = useState(false);
  const [successTour, setSuccessTour] = useState<Tour | null>(null);

  useEffect(() => {
    loadPartners();
  }, []);

  const loadPartners = async () => {
    try {
      const data = await api.getPartners();
      setPartners(data);
      // Pre-select first 2 partners as recommendations
      if (data.length >= 2) {
        setSelectedPartnerIds([data[0].id, data[1].id]);
        setPartnerCustomCosts({
          [data[0].id]: 40,
          [data[1].id]: 65,
        });
      }
    } catch (err) {
      console.error('Failed to load partners:', err);
    }
  };

  const togglePartner = (partner: Partner) => {
    if (selectedPartnerIds.includes(partner.id)) {
      setSelectedPartnerIds((prev) => prev.filter((id) => id !== partner.id));
    } else {
      setSelectedPartnerIds((prev) => [...prev, partner.id]);
      if (!partnerCustomCosts[partner.id]) {
        setPartnerCustomCosts((prev) => ({
          ...prev,
          [partner.id]: partner.type === 2 ? 60 : partner.type === 0 ? 35 : 45,
        }));
      }
    }
  };

  const handleCostChange = (partnerId: string, val: number) => {
    setPartnerCustomCosts((prev) => ({
      ...prev,
      [partnerId]: val,
    }));
  };

  // Cost calculations
  const totalPartnerCostPerPerson = selectedPartnerIds.reduce(
    (sum, id) => sum + (partnerCustomCosts[id] || 0),
    0
  );
  const subtotalBeforeCommission = guideFee + totalPartnerCostPerPerson;
  const platformFee = Math.round(subtotalBeforeCommission * 0.05);
  const finalPricePerPerson = subtotalBeforeCommission + platformFee;

  const handlePublishTour = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      setPublishing(true);
      // 1. Create Tour
      const newTour = await api.createTour({
        title: title.trim(),
        description:
          description.trim() ||
          `Exclusive multi-component expedition curated by certified GMGA/UIAA mountain guides. Features hand-picked local partner services including transport, mountain lodge, and culinary tastings.`,
        type: Number(tourType),
        country: 'Georgia',
        region: region.trim(),
        difficultyLevel: Number(difficulty),
        durationDays: Number(durationDays),
        pricePerPerson: finalPricePerPerson,
        currency: 'USD',
        maxParticipants: Number(maxParticipants),
        routePoints: [],
        imageUrl:
          tourType === TourType.Food
            ? 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80'
            : 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
      });

      // 2. Create Departure window
      const depDateIso = new Date(departureDate).toISOString();
      const depDeadlineIso = new Date(Date.now() + 86400000 * 10).toISOString();

      const newDep = await api.createDeparture(newTour.id, {
        departureDate: depDateIso,
        minParticipants: 2,
        maxParticipants: Number(maxParticipants),
        bookingDeadline: depDeadlineIso,
      });

      // 3. Create Tour Components from selected partners
      for (const partnerId of selectedPartnerIds) {
        const partner = partners.find((p) => p.id === partnerId);
        if (partner) {
          await api.createTourComponent(newTour.id, {
            partnerId: partner.id,
            title: `${partner.name} Package`,
            componentType: partner.type === 2 ? 2 : partner.type === 0 ? 1 : 3,
            plannedCost: partnerCustomCosts[partner.id] || 35,
          });
        }
      }

      // Publish the tour
      await api.setTourPublishStatus(newTour.id, true);

      // Save enhanced record to Firestore
      await firestoreSync.saveTour({ ...newTour, isPublished: true });
      await firestoreSync.saveDeparture(newDep);

      setSuccessTour(newTour);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Failed to create tour:', err);
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="space-y-16 pb-20">
      <Seo
        title={`${gs.heroTitle} — Montera`}
        description={gs.heroSubtitle}
      />

      {/* Guide Header & Portfolio Dossier */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF5ED] to-[#FDF9F3] dark:from-[#1A1613] dark:to-[#12100E] border-b border-[#ECE1D2] dark:border-[#26211D] pt-14 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E5590C]/10 text-[#E5590C] text-xs font-semibold tracking-wide uppercase">
                <Compass className="w-3.5 h-3.5" />
                <span>{gs.heroBadge}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold text-stone-900 dark:text-stone-100 leading-tight">
                {gs.heroTitle}
              </h1>

              <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 leading-relaxed">
                {gs.heroSubtitle}
              </p>
            </div>

            {/* Quick action buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#tour-builder"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-sm font-semibold shadow-xs transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Build New Tour</span>
              </a>
              <button
                onClick={() => navigate('/tourist-market')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800/60 text-stone-800 dark:text-stone-200 text-sm font-semibold transition-colors"
              >
                <span>{t.sections.touristMarketTitle}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Guide Credentials & Badges Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#ECE1D2] dark:border-[#26211D]">
            <div className="p-4 rounded-2xl bg-white/70 dark:bg-stone-900/50 border border-[#ECE1D2] dark:border-[#26211D]">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-semibold mb-1">
                <Award className="w-4 h-4" />
                <span>Accreditation</span>
              </div>
              <p className="text-xs font-medium text-stone-700 dark:text-stone-300">
                {gs.certifications}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/70 dark:bg-stone-900/50 border border-[#ECE1D2] dark:border-[#26211D]">
              <div className="flex items-center gap-2 text-[#E5590C] text-xs font-semibold mb-1">
                <Clock className="w-4 h-4" />
                <span>Tenure</span>
              </div>
              <p className="text-xs font-medium text-stone-700 dark:text-stone-300">
                {gs.experienceYears}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/70 dark:bg-stone-900/50 border border-[#ECE1D2] dark:border-[#26211D]">
              <div className="flex items-center gap-2 text-stone-500 dark:text-stone-400 text-xs font-semibold mb-1">
                <Mountain className="w-4 h-4" />
                <span>Expeditions</span>
              </div>
              <p className="text-xs font-medium text-stone-700 dark:text-stone-300">
                {gs.completedExpeditions}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/70 dark:bg-stone-900/50 border border-[#ECE1D2] dark:border-[#26211D]">
              <div className="flex items-center gap-2 text-amber-500 text-xs font-semibold mb-1">
                <Star className="w-4 h-4 fill-amber-500" />
                <span>Reviews</span>
              </div>
              <p className="text-xs font-medium text-stone-700 dark:text-stone-300">
                {gs.hikerRating}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Banner if Tour was published */}
      {successTour && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display font-bold text-base">
                  {gs.tourPublishedSuccess}
                </h3>
                <p className="text-xs sm:text-sm text-emerald-700 dark:text-emerald-300 mt-0.5">
                  &ldquo;{successTour.title}&rdquo; is now bookable by tourists with bundled partner services for ${successTour.pricePerPerson} / person.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate(`/tours/${successTour.id}`)}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
              >
                View Live Tour Page
              </button>
              <button
                onClick={() => navigate('/tourist-market')}
                className="px-4 py-2 rounded-xl border border-emerald-700/40 text-emerald-800 dark:text-emerald-200 text-xs font-semibold hover:bg-emerald-100 dark:hover:bg-emerald-900/40"
              >
                Go to Tourist Market
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tour Builder Studio Form */}
      <section id="tour-builder" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <form onSubmit={handlePublishTour} className="space-y-10">
          <div className="border-b border-[#ECE1D2] dark:border-[#26211D] pb-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100">
              {gs.tourBuilderTitle}
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-1">
              {gs.tourBuilderSubtitle}
            </p>
          </div>

          {/* STEP 1: Tour Core Info */}
          <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#26211D] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center gap-2 text-stone-900 dark:text-stone-100 font-display font-bold text-lg">
              <span className="w-7 h-7 rounded-lg bg-[#E5590C] text-white flex items-center justify-center text-xs">1</span>
              <span>{gs.step1}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  {gs.tourTitle} *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kazbek Glacial Ascent & Mukhrani Wine Tasting Expedition"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  {gs.tourRegion}
                </label>
                <input
                  type="text"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  placeholder="e.g. Kazbegi / Svaneti / Kakheti"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  {gs.tourType}
                </label>
                <select
                  value={tourType}
                  onChange={(e) => setTourType(Number(e.target.value) as TourType)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                >
                  <option value={TourType.Trekking}>Alpine Trekking</option>
                  <option value={TourType.Hiking}>Mountain Hiking</option>
                  <option value={TourType.Climbing}>Mountaineering Ascent</option>
                  <option value={TourType.Food}>Wine & Cultural Degustation</option>
                  <option value={TourType.Camping}>Wilderness Camping</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  {gs.difficulty}
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(Number(e.target.value) as DifficultyLevel)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                >
                  <option value={DifficultyLevel.Easy}>Easy / Accessible</option>
                  <option value={DifficultyLevel.Moderate}>Moderate (Hiking)</option>
                  <option value={DifficultyLevel.Hard}>Hard (Alpine Glacier)</option>
                  <option value={DifficultyLevel.Extreme}>Extreme (Technical Ascent)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  {gs.durationDays}
                </label>
                <input
                  type="number"
                  min="1"
                  max="14"
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  {gs.maxHikers}
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={maxParticipants}
                  onChange={(e) => setMaxParticipants(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  Initial Departure Date
                </label>
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  {gs.baseGuideFee} *
                </label>
                <input
                  type="number"
                  min="20"
                  step="5"
                  value={guideFee}
                  onChange={(e) => setGuideFee(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
                <span className="text-[11px] text-stone-500 mt-1 block">
                  Your certified guide fee per guest, guaranteed upon departure completion.
                </span>
              </div>
            </div>
          </div>

          {/* STEP 2: Partner Businesses Integration */}
          <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#26211D] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-stone-900 dark:text-stone-100 font-display font-bold text-lg">
                <span className="w-7 h-7 rounded-lg bg-[#E5590C] text-white flex items-center justify-center text-xs">2</span>
                <span>{gs.step2}</span>
              </div>
              <button
                type="button"
                onClick={() => navigate('/business-network')}
                className="text-xs text-[#E5590C] hover:underline font-semibold flex items-center gap-1"
              >
                <span>Add More Partners</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
              {gs.selectPartnersHelp}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {partners.map((partner) => {
                const isSelected = selectedPartnerIds.includes(partner.id);
                const cost = partnerCustomCosts[partner.id] || 35;

                return (
                  <div
                    key={partner.id}
                    onClick={() => togglePartner(partner)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'border-[#E5590C] bg-orange-50/40 dark:bg-orange-950/20'
                        : 'border-stone-200 dark:border-stone-800 bg-stone-50/30 dark:bg-stone-900/30 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center text-xs transition-colors ${
                            isSelected
                              ? 'bg-[#E5590C] text-white'
                              : 'border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                            {partner.name}
                          </h4>
                          <span className="text-[11px] text-stone-500">
                            {partner.location || 'Caucasus'} · Commission {partner.commissionPercent}%
                          </span>
                        </div>
                      </div>
                    </div>

                    {isSelected && (
                      <div
                        className="mt-3 pt-3 border-t border-orange-200/60 dark:border-orange-900/40 flex items-center justify-between text-xs"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span className="text-stone-600 dark:text-stone-400">Cost / Person ($):</span>
                        <input
                          type="number"
                          min="5"
                          step="5"
                          value={cost}
                          onChange={(e) => handleCostChange(partner.id, Number(e.target.value))}
                          className="w-20 px-2.5 py-1 text-right font-mono font-semibold rounded-lg border border-orange-300 dark:border-orange-800 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-xs"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* STEP 3: Financial & Escrow Calculator */}
          <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#26211D] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center gap-2 text-stone-900 dark:text-stone-100 font-display font-bold text-lg">
              <span className="w-7 h-7 rounded-lg bg-[#E5590C] text-white flex items-center justify-center text-xs">3</span>
              <span>{gs.financialSummary}</span>
            </div>

            <div className="bg-stone-50 dark:bg-stone-900/60 rounded-2xl p-5 space-y-3 font-mono text-xs sm:text-sm">
              <div className="flex items-center justify-between text-stone-600 dark:text-stone-400">
                <span>{gs.guideEarnings}:</span>
                <span className="font-semibold text-stone-900 dark:text-stone-100">${guideFee}</span>
              </div>

              <div className="flex items-center justify-between text-stone-600 dark:text-stone-400">
                <span>{gs.partnerCosts} ({selectedPartnerIds.length} partners):</span>
                <span className="font-semibold text-stone-900 dark:text-stone-100">${totalPartnerCostPerPerson}</span>
              </div>

              <div className="flex items-center justify-between text-stone-600 dark:text-stone-400">
                <span>{gs.platformFee}:</span>
                <span className="font-semibold text-stone-900 dark:text-stone-100">${platformFee}</span>
              </div>

              <div className="pt-3 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between text-base font-bold text-stone-900 dark:text-stone-100">
                <span>{gs.totalGuestPrice}:</span>
                <span className="text-xl text-[#E5590C]">${finalPricePerPerson}</span>
              </div>
            </div>

            <p className="text-xs text-stone-500 dark:text-stone-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{gs.escrowNote}</span>
            </p>
          </div>

          {/* STEP 4: Publish Action */}
          <div className="flex items-center justify-end gap-4 pt-2">
            <button
              type="button"
              onClick={() => navigate('/operator/dashboard')}
              className="px-6 py-3 rounded-xl border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 text-sm font-semibold hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              {t.common.cancel}
            </button>

            <button
              type="submit"
              disabled={publishing || !title.trim()}
              className="px-8 py-3.5 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] disabled:opacity-50 text-white text-sm font-semibold shadow-xs flex items-center gap-2 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>{publishing ? gs.publishing : gs.publishTourBtn}</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};
