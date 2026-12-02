import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Tour, TourComponent, Partner, ComponentType, ComponentStatus } from '../../types';
import {
  COMPONENT_TYPE_LABELS,
  COMPONENT_STATUS_LABELS,
} from '../../constants';
import { ConfirmModal } from '../../components/ConfirmModal';
import {
  Layers,
  Plus,
  Trash2,
  ArrowLeft,
  Building,
  CheckCircle2,
  AlertCircle,
  PackageCheck,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

interface TourComponentsPageProps {
  tourId: string;
  navigate: (path: string) => void;
}

export const TourComponentsPage: React.FC<TourComponentsPageProps> = ({ tourId, navigate }) => {
  const [tour, setTour] = useState<Tour | null>(null);
  const [components, setComponents] = useState<TourComponent[]>([]);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [componentType, setComponentType] = useState<ComponentType>(ComponentType.Ticket);
  const [partnerId, setPartnerId] = useState<string>('');
  const [plannedCost, setPlannedCost] = useState<number>(100);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Deletion state
  const [deletingComponent, setDeletingComponent] = useState<TourComponent | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [tourData, comps, partnerList] = await Promise.all([
          api.getTourById(tourId),
          api.getTourComponentsOperator(tourId),
          api.getPartners(),
        ]);
        setTour(tourData);
        setComponents(comps);
        setPartners(partnerList);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load experience blocks.');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [tourId]);

  const handleCreateComponent = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!title.trim()) {
      setFormError('Title is required.');
      return;
    }

    try {
      setIsSubmitting(true);
      const newComp = await api.createTourComponent(tourId, {
        title: title.trim(),
        componentType,
        partnerId: partnerId || undefined,
        plannedCost,
      });

      setComponents((prev) => [...prev, newComp]);
      setTitle('');
      setPlannedCost(100);
      setPartnerId('');
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Failed to add experience block.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateStatus = async (comp: TourComponent, newStatus: ComponentStatus) => {
    try {
      await api.updateComponentStatus(tourId, comp.id, newStatus);
      setComponents((prev) =>
        prev.map((c) => (c.id === comp.id ? { ...c, status: newStatus } : c))
      );
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Failed to advance status.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingComponent) return;
    try {
      await api.deleteComponent(tourId, deletingComponent.id);
      setComponents((prev) => prev.filter((c) => c.id !== deletingComponent.id));
      setDeletingComponent(null);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Failed to delete block.');
    }
  };

  const totalPlannedCost = components.reduce((acc, c) => acc + (c.plannedCost || 0), 0);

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

      <div className="flex flex-col sm:flex-row items-baseline justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-100">
            Experience Blocks (Itinerary)
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Bundle restaurant meals, cinema projections, shuttle transfers, and refuge stays for{' '}
            <strong>{tour?.title || 'Tour'}</strong>.
          </p>
        </div>

        <div className="p-3 bg-stone-50 dark:bg-stone-900/60 rounded-xl border border-stone-200 dark:border-stone-800 text-xs font-mono">
          <span className="text-stone-400 block">Total Planned Cost</span>
          <span className="text-base font-bold text-stone-900 dark:text-stone-100">
            ${totalPlannedCost} USD
          </span>
        </div>
      </div>

      {/* Add Component Form */}
      <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl p-6 shadow-xs space-y-4">
        <h2 className="font-display font-semibold text-base text-stone-900 dark:text-stone-100 pb-2 border-b border-stone-100 dark:border-stone-800 flex items-center gap-2">
          <Plus className="w-4 h-4 text-[#E5590C]" />
          <span>Add Experience Block (Pre-ordered Service)</span>
        </h2>

        {formError && (
          <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-400">
            {formError}
          </div>
        )}

        <form onSubmit={handleCreateComponent} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Block Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Qvevri Wine Tasting Tasting Table"
              className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Type of Service
            </label>
            <select
              value={componentType}
              onChange={(e) => setComponentType(parseInt(e.target.value))}
              className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
            >
              {Object.entries(COMPONENT_TYPE_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Partner Business
            </label>
            <select
              value={partnerId}
              onChange={(e) => setPartnerId(e.target.value)}
              className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
            >
              <option value="">No Partner / Direct Operator</option>
              {partners.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.commissionPercent}% fee)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Planned Cost ($)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                max={100000}
                required
                value={plannedCost}
                onChange={(e) => setPlannedCost(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs font-mono text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="py-2 px-4 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs font-semibold transition-colors shrink-0 shadow-xs disabled:opacity-50"
              >
                Add Block
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Components List & Workflow per brief §4 & §8: Planned -> Ordered -> Confirmed */}
      <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between">
          <h3 className="font-display font-semibold text-base text-stone-900 dark:text-stone-100">
            Bundled Itinerary Blocks
          </h3>
          <span className="text-xs font-mono text-stone-500">
            {components.length} components
          </span>
        </div>

        {components.length === 0 ? (
          <div className="p-8 text-center text-xs text-stone-500">
            No service blocks added yet. Add tickets, meals, or shuttle transfers above.
          </div>
        ) : (
          <div className="divide-y divide-stone-100 dark:divide-stone-800">
            {components.map((comp) => (
              <div
                key={comp.id}
                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-stone-50/50 dark:hover:bg-stone-900/20 transition-colors"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 flex items-center justify-center shrink-0 mt-0.5">
                    <PackageCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-stone-400">
                        {COMPONENT_TYPE_LABELS[comp.componentType]}
                      </span>
                      <span aria-hidden="true" className="text-stone-300">·</span>
                      <span
                        className={`text-[11px] font-mono px-2 py-0.2 rounded font-semibold ${
                          comp.status === ComponentStatus.Confirmed
                            ? 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400'
                            : comp.status === ComponentStatus.Ordered
                            ? 'text-amber-700 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400'
                            : 'text-stone-600 bg-stone-100 dark:bg-stone-800 dark:text-stone-300'
                        }`}
                      >
                        {COMPONENT_STATUS_LABELS[comp.status]}
                      </span>
                    </div>

                    <h4 className="font-semibold text-sm text-stone-900 dark:text-stone-100 mt-0.5">
                      {comp.title}
                    </h4>

                    {comp.partnerName ? (
                      <p className="text-xs text-stone-500 flex items-center gap-1 mt-0.5">
                        <Building className="w-3.5 h-3.5 text-stone-400" />
                        <span>Partner: {comp.partnerName}</span>
                      </p>
                    ) : (
                      <span className="text-[11px] text-stone-400">Direct Guide Service</span>
                    )}
                  </div>
                </div>

                {/* Right: Cost & Workflow Buttons per brief §4 */}
                <div className="flex items-center gap-4 self-end sm:self-auto">
                  <span className="font-mono text-sm font-semibold text-stone-900 dark:text-stone-100">
                    ${comp.plannedCost}
                  </span>

                  <div className="flex items-center gap-1.5 bg-stone-100 dark:bg-stone-800 p-1 rounded-lg text-xs font-medium">
                    {/* Planned */}
                    <button
                      onClick={() => handleUpdateStatus(comp, ComponentStatus.Planned)}
                      className={`px-2 py-1 rounded transition-colors ${
                        comp.status === ComponentStatus.Planned
                          ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-xs font-semibold'
                          : 'text-stone-500 hover:text-stone-800'
                      }`}
                    >
                      Planned
                    </button>

                    {/* Ordered */}
                    <button
                      onClick={() => handleUpdateStatus(comp, ComponentStatus.Ordered)}
                      className={`px-2 py-1 rounded transition-colors ${
                        comp.status === ComponentStatus.Ordered
                          ? 'bg-white dark:bg-stone-900 text-amber-700 dark:text-amber-400 shadow-xs font-semibold'
                          : 'text-stone-500 hover:text-stone-800'
                      }`}
                    >
                      Ordered
                    </button>

                    {/* Confirmed */}
                    <button
                      onClick={() => handleUpdateStatus(comp, ComponentStatus.Confirmed)}
                      className={`px-2 py-1 rounded transition-colors ${
                        comp.status === ComponentStatus.Confirmed
                          ? 'bg-white dark:bg-stone-900 text-emerald-700 dark:text-emerald-400 shadow-xs font-semibold'
                          : 'text-stone-500 hover:text-stone-800'
                      }`}
                    >
                      Confirmed
                    </button>
                  </div>

                  <button
                    onClick={() => setDeletingComponent(comp)}
                    className="p-1.5 text-stone-400 hover:text-[#C6432E] transition-colors"
                    title="Remove experience block"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deletingComponent}
        title="Remove Experience Block"
        message={`Are you sure you want to remove "${deletingComponent?.title}" from this tour's itinerary?`}
        confirmLabel="Remove Block"
        cancelLabel="Cancel"
        isDestructive={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingComponent(null)}
      />
    </div>
  );
};
