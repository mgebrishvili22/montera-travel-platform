import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Partner, PartnerType } from '../../types';
import { PARTNER_TYPE_LABELS } from '../../constants';
import { ConfirmModal } from '../../components/ConfirmModal';
import {
  Building2,
  Plus,
  Trash2,
  Edit2,
  ArrowLeft,
  Percent,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  Utensils,
  Film,
  Bus,
  Home,
  X,
} from 'lucide-react';

interface OperatorPartnersPageProps {
  navigate: (path: string) => void;
}

export const OperatorPartnersPage: React.FC<OperatorPartnersPageProps> = ({ navigate }) => {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form Modal (for Add or Edit)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);
  const [name, setName] = useState('');
  const [type, setType] = useState<PartnerType>(PartnerType.Restaurant);
  const [commissionPercent, setCommissionPercent] = useState<number>(5);
  const [modalError, setModalError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Delete modal
  const [deletingPartner, setDeletingPartner] = useState<Partner | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    async function loadPartners() {
      try {
        setLoading(true);
        setError(null);
        const data = await api.getPartners();
        setPartners(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load partners.');
      } finally {
        setLoading(false);
      }
    }
    loadPartners();
  }, []);

  const openCreateModal = () => {
    setEditingPartner(null);
    setName('');
    setType(PartnerType.Restaurant);
    setCommissionPercent(5);
    setModalError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (p: Partner) => {
    setEditingPartner(p);
    setName(p.name);
    setType(p.type);
    setCommissionPercent(p.commissionPercent);
    setModalError(null);
    setIsModalOpen(true);
  };

  const handleSavePartner = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError(null);

    if (!name.trim()) {
      setModalError('Business name is required.');
      return;
    }

    try {
      setIsSaving(true);
      if (editingPartner) {
        const updated = await api.updatePartner(editingPartner.id, {
          name: name.trim(),
          type,
          commissionPercent,
        });
        setPartners((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      } else {
        const created = await api.createPartner({
          name: name.trim(),
          type,
          commissionPercent,
        });
        setPartners((prev) => [...prev, created]);
      }
      setIsModalOpen(false);
    } catch (err: unknown) {
      setModalError(err instanceof Error ? err.message : 'Failed to save partner business.');
    } finally {
      setIsSaving(false);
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
      setDeleteError(
        err instanceof Error
          ? err.message
          : 'Cannot remove partner currently attached to active tour components.'
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const getPartnerIcon = (pType: PartnerType) => {
    switch (pType) {
      case PartnerType.Restaurant:
        return <Utensils className="w-5 h-5 text-amber-600" />;
      case PartnerType.Cinema:
        return <Film className="w-5 h-5 text-rose-600" />;
      case PartnerType.Transport:
        return <Bus className="w-5 h-5 text-teal-600" />;
      case PartnerType.Accommodation:
        return <Home className="w-5 h-5 text-indigo-600" />;
      default:
        return <Building2 className="w-5 h-5 text-stone-600" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Return button */}
      <button
        onClick={() => navigate('/operator/dashboard')}
        className="inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Dashboard</span>
      </button>

      <div className="flex flex-col sm:flex-row items-baseline justify-between gap-4 pb-6 border-b border-[#ECE1D2] dark:border-[#26211D]">
        <div>
          <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-100">
            Partner Businesses Network
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Local restaurants, cinema projectionists, 4WD shuttles, and alpine refuges bundled into your experiences.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="px-4 py-2 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Add Local Partner</span>
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-40 bg-stone-100 dark:bg-stone-800 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="p-6 bg-red-50 dark:bg-red-950/40 text-xs text-red-700 rounded-2xl border border-red-200">
          {error}
        </div>
      ) : partners.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl p-8">
          <Building2 className="w-12 h-12 text-stone-300 dark:text-stone-600 mx-auto mb-3" />
          <h3 className="font-display font-semibold text-lg text-stone-800 dark:text-stone-200 mb-1">
            No Partners Registered Yet
          </h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto mb-5">
            Partner with authentic local suppliers, family taverns, and mountain huts to enrich your tours.
          </p>
          <button
            onClick={openCreateModal}
            className="px-4 py-2 rounded-xl bg-[#E5590C] text-white text-xs font-semibold"
          >
            + Add First Partner
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl p-6 shadow-xs flex flex-col justify-between hover:border-stone-400 dark:hover:border-stone-700 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 rounded-xl bg-stone-100 dark:bg-stone-800/80 flex items-center justify-center">
                    {getPartnerIcon(partner.type)}
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
                    {PARTNER_TYPE_LABELS[partner.type]}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-semibold text-base text-stone-900 dark:text-stone-100">
                    {partner.name}
                  </h3>
                  <span className="text-[11px] font-mono text-stone-400 block mt-0.5">
                    ID: {partner.id}
                  </span>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-stone-600 dark:text-stone-400 font-mono">
                  <Percent className="w-3.5 h-3.5 text-stone-400" />
                  <span>{partner.commissionPercent}% platform commission</span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEditModal(partner)}
                    className="p-1.5 text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 transition-colors"
                    title="Edit Partner"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setDeletingPartner(partner);
                      setDeleteError(null);
                    }}
                    className="p-1.5 text-stone-400 hover:text-[#C6432E] transition-colors"
                    title="Delete Partner"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Partner Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/50 backdrop-blur-xs">
          <div className="bg-white dark:bg-[#1E1A17] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl max-w-md w-full p-6 shadow-xl relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-600"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-display font-semibold text-lg text-stone-900 dark:text-stone-100 mb-1">
              {editingPartner ? 'Edit Partner Business' : 'Add Local Partner Business'}
            </h3>
            <p className="text-xs text-stone-500 mb-4">
              Registered partners can be linked as suppliers in experience itinerary blocks.
            </p>

            {modalError && (
              <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-400 rounded-lg">
                {modalError}
              </div>
            )}

            <form onSubmit={handleSavePartner} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Business Name (max 150 chars)
                </label>
                <input
                  type="text"
                  required
                  maxLength={150}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Château Mukhrani Cellars"
                  className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Partner Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(parseInt(e.target.value))}
                  className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                >
                  {Object.entries(PARTNER_TYPE_LABELS).map(([k, label]) => (
                    <option key={k} value={k}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Commission Percentage (0–100%, default 5%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={commissionPercent}
                  onChange={(e) => setCommissionPercent(Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)))}
                  className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs font-mono text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-stone-100 dark:border-stone-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#E5590C] hover:bg-[#C2470A] text-white transition-colors disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : editingPartner ? 'Save Changes' : 'Create Partner'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Partner Modal with 400 error message display per brief §4 */}
      <ConfirmModal
        isOpen={!!deletingPartner}
        title="Delete Partner Business"
        message={
          <div className="space-y-2">
            <p>
              Are you sure you want to delete <strong>{deletingPartner?.name}</strong>?
            </p>
            {deleteError && (
              <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-400">
                {deleteError}
              </div>
            )}
            <p className="text-xs text-stone-500">
              Note: Partners linked to active experience components cannot be deleted.
            </p>
          </div>
        }
        confirmLabel={isDeleting ? 'Deleting...' : 'Delete Partner'}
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
