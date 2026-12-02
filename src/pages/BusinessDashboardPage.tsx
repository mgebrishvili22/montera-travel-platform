import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Partner, PartnerType, TourComponent } from '../types';
import { useAuth } from '../context/AuthContext';
import { ConfirmModal } from '../components/ConfirmModal';
import { Seo } from '../components/Seo';
import { PARTNER_TYPE_LABELS, COMPONENT_STATUS_LABELS } from '../constants';
import {
  Plus,
  Building2,
  Trash2,
  Edit3,
  Layers,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  X,
} from 'lucide-react';

interface BusinessDashboardPageProps {
  navigate: (path: string) => void;
}

interface BundledItem {
  tourTitle: string;
  comp: TourComponent;
}

export const BusinessDashboardPage: React.FC<BusinessDashboardPageProps> = ({ navigate }) => {
  const { session, role } = useAuth();

  const [partners, setPartners] = useState<Partner[]>([]);
  const [bundled, setBundled] = useState<BundledItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Add / edit form
  const [formName, setFormName] = useState('');
  const [formType, setFormType] = useState<PartnerType>(PartnerType.Restaurant);
  const [formCommission, setFormCommission] = useState<number>(5);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Delete modal
  const [deletingPartner, setDeletingPartner] = useState<Partner | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const [allPartners, tours] = await Promise.all([
          api.getPartners(),
          api.getPublishedTours(),
        ]);
        setPartners(allPartners);
        const compLists = await Promise.all(
          tours.map(async (tour) => {
            try {
              const comps = await api.getTourComponents(tour.id);
              return comps.map((comp) => ({ tourTitle: tour.title, comp }));
            } catch {
              return [];
            }
          })
        );
        setBundled(compLists.flat());
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load business data.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (role !== 'Business') {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <AlertCircle className="w-12 h-12 text-[#E5590C] mx-auto mb-4" />
        <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100 mb-2">
          Business Access Required
        </h2>
        <p className="text-xs text-stone-600 dark:text-stone-400 mb-6">
          Sign in with a partner business account to manage your services and track guide bundles.
        </p>
        <button
          onClick={() => navigate('/business/login')}
          className="px-5 py-2.5 rounded-xl bg-[#E5590C] text-white text-xs font-semibold"
        >
          Sign In as Business
        </button>
      </div>
    );
  }

  const myPartners = partners.filter((p) => p.operatorId === session?.userId);
  const myIds = new Set(myPartners.map((p) => p.id));
  const myBundled = bundled.filter((b) => b.comp.partnerId && myIds.has(b.comp.partnerId));

  const resetForm = () => {
    setFormName('');
    setFormType(PartnerType.Restaurant);
    setFormCommission(5);
    setEditingId(null);
    setFormError(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !session) return;
    try {
      setSaving(true);
      setFormError(null);
      if (editingId) {
        const updated = await api.updatePartner(editingId, {
          name: formName.trim(),
          type: Number(formType),
          commissionPercent: Number(formCommission) || 5,
        });
        setPartners((prev) => prev.map((p) => (p.id === editingId ? updated : p)));
      } else {
        const created = await api.createPartner({
          name: formName.trim(),
          type: Number(formType),
          commissionPercent: Number(formCommission) || 5,
          ownerId: session.userId,
        });
        setPartners((prev) => [created, ...prev]);
      }
      resetForm();
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Failed to save service.');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingPartner) return;
    try {
      setIsDeleting(true);
      setDeleteError(null);
      await api.deletePartner(deletingPartner.id);
      setPartners((prev) => prev.filter((p) => p.id !== deletingPartner.id));
      setDeletingPartner(null);
    } catch (err: unknown) {
      setDeleteError(err instanceof Error ? err.message : 'Cannot remove this service.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Seo
        title="Business Dashboard — Service Management"
        description="Partner business dashboard: manage services and track bundles booked by guides."
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#ECE1D2] dark:border-[#26211D]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-100">
              Business Dashboard
            </h1>
            <span className="px-2 py-0.5 rounded text-[11px] bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 font-semibold border border-stone-200 dark:border-stone-700">
              {session?.displayName}
            </span>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Your services, live in guide itineraries across the marketplace.
          </p>
        </div>

        <button
          onClick={() => navigate('/business-network')}
          className="px-4 py-2 rounded-xl border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 text-xs font-semibold hover:bg-stone-50 dark:hover:bg-stone-800/60 transition-colors flex items-center gap-1.5"
        >
          <span>Partner Directory</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl">
          <span className="text-xs text-stone-400 block">My Services</span>
          <span className="text-2xl font-bold text-stone-900 dark:text-stone-100 tabular-nums">
            {myPartners.length}
          </span>
        </div>
        <div className="p-4 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl">
          <span className="text-xs text-stone-400 block">Times Bundled by Guides</span>
          <span className="text-2xl font-bold text-[#17795E] tabular-nums">
            {myBundled.length}
          </span>
        </div>
        <div className="p-4 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl">
          <span className="text-xs text-stone-400 block">Network Partners</span>
          <span className="text-2xl font-bold text-stone-500 tabular-nums">
            {partners.length}
          </span>
        </div>
      </div>

      {loading ? (
        <div className="h-40 bg-stone-100 dark:bg-stone-800 rounded-2xl animate-pulse" />
      ) : error ? (
        <div className="p-6 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-2xl text-xs text-red-700">
          {error}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Services + form */}
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-stone-900 dark:text-stone-100">
              My Services
            </h2>

            <form
              onSubmit={handleSave}
              className="p-5 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                  {editingId ? 'Edit service' : 'Add a new service'}
                </span>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-stone-400 hover:text-stone-600"
                    aria-label="Cancel editing"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {formError && (
                <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-400">
                  {formError}
                </div>
              )}

              <input
                type="text"
                required
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="e.g. Château Mukhrani Cellar & Tavern"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={formType}
                  onChange={(e) => setFormType(Number(e.target.value) as PartnerType)}
                  className="px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                >
                  {Object.entries(PARTNER_TYPE_LABELS).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={formCommission}
                  onChange={(e) => setFormCommission(Number(e.target.value))}
                  title="Commission %"
                  className="px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full py-2.5 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] disabled:opacity-50 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>{saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Service'}</span>
              </button>
            </form>

            {myPartners.length === 0 ? (
              <div className="text-center py-10 bg-white dark:bg-[#1C1815] border border-dashed border-stone-300 dark:border-stone-700 rounded-2xl">
                <Building2 className="w-10 h-10 text-stone-300 dark:text-stone-600 mx-auto mb-2" />
                <p className="text-xs text-stone-500 max-w-xs mx-auto">
                  No services yet. Add your first service above to appear in guide itineraries.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {myPartners.map((partner) => (
                  <div
                    key={partner.id}
                    className="p-4 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl flex items-center justify-between gap-3"
                  >
                    <div>
                      <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                        {partner.name}
                      </h3>
                      <p className="text-xs text-stone-500 mt-0.5">
                        {PARTNER_TYPE_LABELS[partner.type]} · {partner.commissionPercent}% commission
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => {
                          setEditingId(partner.id);
                          setFormName(partner.name);
                          setFormType(partner.type);
                          setFormCommission(partner.commissionPercent);
                          setFormError(null);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800"
                        title="Edit service"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          setDeletingPartner(partner);
                          setDeleteError(null);
                        }}
                        className="p-1.5 rounded-lg text-[#C6432E] hover:bg-red-50 dark:hover:bg-red-950/40"
                        title="Delete service"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Demand */}
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-stone-900 dark:text-stone-100">
              Bundled in Guide Tours
            </h2>
            {myBundled.length === 0 ? (
              <div className="text-center py-10 bg-white dark:bg-[#1C1815] border border-dashed border-stone-300 dark:border-stone-700 rounded-2xl">
                <Layers className="w-10 h-10 text-stone-300 dark:text-stone-600 mx-auto mb-2" />
                <p className="text-xs text-stone-500 max-w-xs mx-auto">
                  No guide has bundled your services yet. Active itineraries appear here with live
                  status.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {myBundled.map(({ tourTitle, comp }) => (
                  <div
                    key={comp.id}
                    className="p-4 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-[#17795E] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100 truncate">
                        {comp.title}
                      </h3>
                      <p className="text-xs text-stone-500 truncate">{tourTitle}</p>
                      <span className="inline-block mt-1.5 px-2 py-0.5 rounded text-[11px] font-medium bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
                        {COMPONENT_STATUS_LABELS[comp.status]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={!!deletingPartner}
        title="Delete Service"
        message={
          <div className="space-y-2">
            <p>
              Delete <strong>{deletingPartner?.name}</strong> from your services?
            </p>
            {deleteError && (
              <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-400">
                {deleteError}
              </div>
            )}
            <p className="text-xs text-stone-500">
              Services bundled in active experience blocks cannot be removed.
            </p>
          </div>
        }
        confirmLabel={isDeleting ? 'Deleting...' : 'Delete Service'}
        cancelLabel="Cancel"
        isDestructive={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeletingPartner(null);
          setDeleteError(null);
        }}
        isLoading={isDeleting}
      />
    </div>
  );
};
