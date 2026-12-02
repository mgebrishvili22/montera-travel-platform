import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import { Partner, PartnerType } from '../types';
import { Seo } from '../components/Seo';
import { firestoreSync } from '../services/firestoreSync';
import {
  Handshake,
  Building2,
  ShieldCheck,
  Percent,
  CheckCircle2,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Send,
  Compass,
  DollarSign,
  Users,
  Wine,
  Car,
  Home,
  UtensilsCrossed,
  Layers,
} from 'lucide-react';

interface BusinessPartnershipPageProps {
  navigate: (path: string) => void;
}

export const BusinessPartnershipPage: React.FC<BusinessPartnershipPageProps> = ({ navigate }) => {
  const { t, language } = useLanguage();
  const bp = t.businessPage;

  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form State
  const [companyName, setCompanyName] = useState('');
  const [category, setCategory] = useState<PartnerType>(PartnerType.Restaurant);
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [region, setRegion] = useState('');
  const [commissionPercent, setCommissionPercent] = useState<number>(5);
  const [pricingNote, setPricingNote] = useState('');
  const [description, setDescription] = useState('');

  // Filter category in active partners list
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  useEffect(() => {
    loadPartners();
  }, []);

  const loadPartners = async () => {
    try {
      setLoading(true);
      const data = await api.getPartners();
      setPartners(data);
    } catch (err) {
      console.error('Failed to load partners:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim()) return;

    try {
      setSubmitting(true);
      const newPartner = await api.createPartner({
        name: companyName.trim(),
        type: Number(category),
        commissionPercent: Number(commissionPercent) || 5,
      });

      // Save enhanced fields to Firestore
      const enhancedPartner: Partner = {
        ...newPartner,
        location: region.trim() || 'Georgia, Caucasus',
        phone: phone.trim(),
        email: email.trim(),
        description: description.trim() || `${pricingNote ? `Avg rate: $${pricingNote}. ` : ''}Verified local partner.`,
        verified: true,
      };

      await firestoreSync.savePartner(enhancedPartner);

      // Add to local state
      setPartners((prev) => [enhancedPartner, ...prev.filter((p) => p.id !== enhancedPartner.id)]);
      setSuccessMessage(bp.successAlert);

      // Reset form
      setCompanyName('');
      setContactPerson('');
      setPhone('');
      setEmail('');
      setRegion('');
      setDescription('');
      setPricingNote('');

      setTimeout(() => {
        setSuccessMessage(null);
      }, 7000);
    } catch (err) {
      console.error('Failed to register partner:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const getCategoryLabel = (type: PartnerType) => {
    switch (type) {
      case PartnerType.Restaurant:
        return bp.types.winery;
      case PartnerType.Transport:
        return bp.types.transport;
      case PartnerType.Accommodation:
        return bp.types.accommodation;
      case PartnerType.Cinema:
        return bp.types.dining;
      case PartnerType.Other:
      default:
        return bp.types.other;
    }
  };

  const getCategoryIcon = (type: PartnerType) => {
    switch (type) {
      case PartnerType.Restaurant:
        return <Wine className="w-4 h-4 text-stone-400" />;
      case PartnerType.Transport:
        return <Car className="w-4 h-4 text-stone-400 dark:text-stone-500" />;
      case PartnerType.Accommodation:
        return <Home className="w-4 h-4 text-stone-400" />;
      case PartnerType.Cinema:
        return <UtensilsCrossed className="w-4 h-4 text-stone-400" />;
      default:
        return <Compass className="w-4 h-4 text-stone-400" />;
    }
  };

  const filteredPartners = partners.filter((p) => {
    if (selectedFilter === 'all') return true;
    return String(p.type) === selectedFilter;
  });

  return (
    <div className="space-y-16 pb-20">
      <Seo
        title={`${bp.heroTitle} — Montera`}
        description={bp.heroSubtitle}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF5ED] to-[#FDF9F3] dark:from-[#1A1613] dark:to-[#12100E] border-b border-[#ECE1D2] dark:border-[#26211D] pt-14 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E5590C]/10 text-[#E5590C] text-xs font-semibold tracking-wide uppercase">
              <Handshake className="w-3.5 h-3.5" />
              <span>{bp.heroBadge}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold text-stone-900 dark:text-stone-100 leading-tight">
              {bp.heroTitle}
            </h1>

            <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 leading-relaxed">
              {bp.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#partner-form"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-sm font-semibold shadow-xs transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>{bp.submitProposal}</span>
              </a>

              <a
                href="#active-partners"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800/60 text-stone-800 dark:text-stone-200 text-sm font-semibold transition-colors"
              >
                <Building2 className="w-4 h-4" />
                <span>{bp.explorePartners}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100">
            {bp.whyPartnerTitle}
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            {bp.whyPartnerSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#26211D] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/60 text-[#E5590C] flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-display font-semibold text-stone-900 dark:text-stone-100 text-base">
              {bp.benefit1Title}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              {bp.benefit1Desc}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#26211D] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-display font-semibold text-stone-900 dark:text-stone-100 text-base">
              {bp.benefit2Title}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              {bp.benefit2Desc}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#26211D] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 flex items-center justify-center font-bold">
              <Percent className="w-5 h-5" />
            </div>
            <h3 className="font-display font-semibold text-stone-900 dark:text-stone-100 text-base">
              {bp.benefit3Title}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              {bp.benefit3Desc}
            </p>
          </div>
        </div>
      </section>

      {/* Application Form & Direct Connect */}
      <section id="partner-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#26211D] rounded-3xl p-6 sm:p-10 shadow-xs space-y-6">
          <div className="border-b border-[#ECE1D2] dark:border-[#26211D] pb-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5590C] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Montera Network Integration</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100">
              {bp.formTitle}
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-1">
              {bp.formSubtitle}
            </p>
          </div>

          {successMessage && (
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-sm flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">{successMessage}</p>
                <button
                  onClick={() => navigate('/guide-studio')}
                  className="mt-2 text-xs font-semibold underline text-emerald-700 dark:text-emerald-300"
                >
                  {t.sections.guideStudioTitle} →
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  {bp.companyName} *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Chateau Mukhrani Cellar / Kazbegi Alpine"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  {bp.category} *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(Number(e.target.value) as PartnerType)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                >
                  <option value={PartnerType.Restaurant}>{bp.types.winery}</option>
                  <option value={PartnerType.Transport}>{bp.types.transport}</option>
                  <option value={PartnerType.Accommodation}>{bp.types.accommodation}</option>
                  <option value={PartnerType.Cinema}>{bp.types.dining}</option>
                  <option value={PartnerType.Other}>{bp.types.other}</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  {bp.contactPerson}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Giorgi / Nino"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  {bp.phone}
                </label>
                <input
                  type="tel"
                  placeholder="+995 599 00 00 00"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  {bp.email}
                </label>
                <input
                  type="email"
                  placeholder="hello@montera.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  {bp.region}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Kazbegi, Kakheti, Svaneti"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  {bp.commission}
                </label>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={commissionPercent}
                  onChange={(e) => setCommissionPercent(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                  {bp.pricingNote}
                </label>
                <input
                  type="number"
                  placeholder="e.g. 45"
                  value={pricingNote}
                  onChange={(e) => setPricingNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 uppercase tracking-wider mb-1.5">
                {bp.description}
              </label>
              <textarea
                rows={3}
                placeholder="Detail your fleet capacity, tasting packages, or mountain lodge amenities..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] disabled:opacity-50 text-white font-bold text-sm shadow-3d-orange transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? bp.submitting : bp.submitBtn}</span>
            </button>
          </form>
        </div>
      </section>

      {/* Active Partner Directory */}
      <section id="active-partners" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100">
              {bp.activePartnersTitle}
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
              {bp.activePartnersSubtitle}
            </p>
          </div>

          {/* Segmented Filter */}
          <div className="flex flex-wrap gap-1 p-1 bg-stone-100 dark:bg-stone-900 rounded-xl">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                selectedFilter === 'all'
                  ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
              }`}
            >
              All ({partners.length})
            </button>
            <button
              onClick={() => setSelectedFilter(String(PartnerType.Restaurant))}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                selectedFilter === String(PartnerType.Restaurant)
                  ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
              }`}
            >
              {bp.types.winery}
            </button>
            <button
              onClick={() => setSelectedFilter(String(PartnerType.Transport))}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                selectedFilter === String(PartnerType.Transport)
                  ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
              }`}
            >
              {bp.types.transport}
            </button>
            <button
              onClick={() => setSelectedFilter(String(PartnerType.Accommodation))}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                selectedFilter === String(PartnerType.Accommodation)
                  ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
              }`}
            >
              {bp.types.accommodation}
            </button>
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-stone-500">{t.common.loading}</div>
        ) : filteredPartners.length === 0 ? (
          <div className="py-16 text-center text-sm text-stone-500">
            No partner businesses found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPartners.map((partner) => (
              <div
                key={partner.id}
                className="card-3d bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#26211D] rounded-3xl p-6 shadow-3d-card flex flex-col justify-between space-y-4 hover:border-stone-400 dark:hover:border-stone-700"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-stone-100 dark:bg-stone-900 text-xs font-medium text-stone-700 dark:text-stone-300">
                      {getCategoryIcon(partner.type)}
                      <span>{getCategoryLabel(partner.type)}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{bp.verifiedBadge}</span>
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-stone-900 dark:text-stone-100">
                    {partner.name}
                  </h3>

                  <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2">
                    {partner.description || 'Verified local service provider offering specialized packages for mountain expeditions.'}
                  </p>

                  <div className="pt-2 text-xs text-stone-500 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-stone-400" />
                      <span>{partner.location || 'Georgia (Kazbegi / Kakheti / Svaneti)'}</span>
                    </div>
                    {partner.phone && (
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-stone-400" />
                        <span>{partner.phone}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between text-xs">
                  <span className="font-mono text-stone-500">
                    Commission: <strong className="text-stone-800 dark:text-stone-200">{partner.commissionPercent}%</strong>
                  </span>
                  <button
                    onClick={() => navigate('/guide-studio')}
                    className="text-[#E5590C] hover:text-[#C2470A] font-semibold flex items-center gap-1"
                  >
                    <span>Bundle in Tour</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
