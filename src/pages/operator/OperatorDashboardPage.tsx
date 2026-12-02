import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Tour, Booking } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { ConfirmModal } from '../../components/ConfirmModal';
import { Seo } from '../../components/Seo';
import {
  TOUR_TYPE_LABELS,
  DIFFICULTY_LABELS,
} from '../../constants';
import {
  Plus,
  Compass,
  Calendar,
  Layers,
  Edit3,
  Trash2,
  Globe,
  EyeOff,
  Eye,
  AlertCircle,
  Users,
  CheckCircle2,
  DollarSign,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';

interface OperatorDashboardPageProps {
  navigate: (path: string) => void;
}

export const OperatorDashboardPage: React.FC<OperatorDashboardPageProps> = ({ navigate }) => {
  const { role, session } = useAuth();

  const [tours, setTours] = useState<Tour[]>([]);
  const [operatorBookings, setOperatorBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Deletion modal state
  const [deletingTour, setDeletingTour] = useState<Tour | null>(null);
  const [deleteErrorMessage, setDeleteErrorMessage] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    async function loadOperatorData() {
      try {
        setLoading(true);
        setError(null);
        const [myTours, bookings] = await Promise.all([
          api.getMyTours(),
          api.getOperatorBookings(),
        ]);
        setTours(myTours);
        setOperatorBookings(bookings);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load operator tours.');
      } finally {
        setLoading(false);
      }
    }
    loadOperatorData();
  }, []);

  const handleTogglePublish = async (tour: Tour) => {
    try {
      const nextStatus = !tour.isPublished;
      await api.setTourPublishStatus(tour.id, nextStatus);
      setTours((prev) =>
        prev.map((t) => (t.id === tour.id ? { ...t, isPublished: nextStatus } : t))
      );
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Failed to update publish status.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingTour) return;
    try {
      setIsDeleting(true);
      setDeleteErrorMessage(null);
      await api.deleteTour(deletingTour.id);
      setTours((prev) => prev.filter((t) => t.id !== deletingTour.id));
      setDeletingTour(null);
    } catch (err: unknown) {
      // Show exact API error message per brief §8
      setDeleteErrorMessage(
        err instanceof Error ? err.message : 'Cannot delete tour with active departures/bookings.'
      );
    } finally {
      setIsDeleting(false);
    }
  };

  if (role !== 'Operator') {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <AlertCircle className="w-12 h-12 text-[#E5590C] mx-auto mb-4" />
        <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100 mb-2">
          Operator Access Required
        </h2>
        <p className="text-xs text-stone-600 dark:text-stone-400 mb-6">
          You must be signed in as a certified guide operator to access the operational console.
        </p>
        <button
          onClick={() => navigate('/operator/login')}
          className="px-5 py-2.5 rounded-xl bg-[#E5590C] text-white text-xs font-semibold"
        >
          Sign In as Operator
        </button>
      </div>
    );
  }

  const publishedCount = tours.filter((t) => t.isPublished).length;
  const draftCount = tours.length - publishedCount;
  const pendingCompletions = operatorBookings.filter((b) => !b.isCompleted && b.status === 1).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Seo
        title="Operator Console — Experience Management"
        description="Operator dashboard to create tours, manage departure windows, bundles, bookings, and ledger."
      />
      {/* Header and Quick Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#ECE1D2] dark:border-[#26211D]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-100">
              Operator Console
            </h1>
            <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 font-semibold border border-stone-200 dark:border-stone-700">
              {session?.displayName}
            </span>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Manage your experiences, guaranteed group departures, and bundled partner components.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/operator/bookings')}
            className="px-4 py-2 rounded-xl border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 text-xs font-semibold hover:bg-stone-50 dark:hover:bg-stone-800/60 transition-colors"
          >
            Guest Bookings ({pendingCompletions})
          </button>
          <button
            onClick={() => navigate('/operator/tours/new')}
            className="px-4 py-2 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Create Experience</span>
          </button>
        </div>
      </div>

      {/* Metric Counters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl">
          <span className="text-xs text-stone-400 block">Total Experiences</span>
          <span className="font-mono text-2xl font-bold text-stone-900 dark:text-stone-100">
            {tours.length}
          </span>
        </div>
        <div className="p-4 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl">
          <span className="text-xs text-stone-400 block">Live on Marketplace</span>
          <span className="font-mono text-2xl font-bold text-[#17795E]">
            {publishedCount}
          </span>
        </div>
        <div className="p-4 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl">
          <span className="text-xs text-stone-400 block">Draft Experiences</span>
          <span className="font-mono text-2xl font-bold text-stone-500">
            {draftCount}
          </span>
        </div>
        <div className="p-4 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl">
          <span className="text-xs text-stone-400 block">Awaiting Completion</span>
          <span className="font-mono text-2xl font-bold text-[#E5590C]">
            {pendingCompletions}
          </span>
        </div>
      </div>

      {/* Tours List */}
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-stone-900 dark:text-stone-100">
          Your Created Experiences
        </h2>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-28 bg-stone-100 dark:bg-stone-800 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="p-6 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-2xl text-xs text-red-700">
            {error}
          </div>
        ) : tours.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl p-8">
            <Compass className="w-12 h-12 text-stone-300 dark:text-stone-600 mx-auto mb-3" />
            <h3 className="font-display font-semibold text-lg text-stone-800 dark:text-stone-200 mb-1">
              No Experiences Created Yet
            </h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto mb-5">
              Create your first guided mountain trek, food tasting, or open-air cinema experience.
            </p>
            <button
              onClick={() => navigate('/operator/tours/new')}
              className="px-4 py-2 rounded-xl bg-[#E5590C] text-white text-xs font-semibold"
            >
              + Create Experience
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {tours.map((tour) => (
              <div
                key={tour.id}
                className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-5 hover:border-stone-400 dark:hover:border-stone-700 transition-colors"
              >
                <div className="flex items-start gap-4">
                  {tour.imageUrl ? (
                    <img
                      src={tour.imageUrl}
                      alt={tour.title}
                      className="w-20 h-20 rounded-xl object-cover shrink-0 border border-stone-200 dark:border-stone-800"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-xl bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-400 shrink-0">
                      <Compass className="w-8 h-8" />
                    </div>
                  )}

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      {/* PUBLISHED / DRAFT status badge per brief §8 */}
                      {tour.isPublished ? (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/60 text-[#17795E] border border-emerald-200 dark:border-emerald-800 font-mono">
                          PUBLISHED
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-stone-100 dark:bg-stone-800 text-stone-500 font-mono">
                          DRAFT
                        </span>
                      )}

                      <span className="text-xs text-stone-400 font-mono">
                        {TOUR_TYPE_LABELS[tour.type]}
                      </span>
                    </div>

                    <h3 className="font-display font-semibold text-base text-stone-900 dark:text-stone-100">
                      {tour.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 font-mono">
                      <span>{tour.country}</span>
                      <span aria-hidden="true">·</span>
                      <span>{tour.durationDays} {tour.durationDays === 1 ? 'day' : 'days'}</span>
                      <span aria-hidden="true">·</span>
                      <span>${tour.pricePerPerson} / guest</span>
                      <span aria-hidden="true">·</span>
                      <span>Max {tour.maxParticipants} hikers</span>
                    </div>
                  </div>
                </div>

                {/* Operator Actions per brief §8 */}
                <div className="flex flex-wrap items-center gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-stone-100 dark:border-stone-800">
                  {/* Departures link */}
                  <button
                    onClick={() => navigate(`/operator/tours/${tour.id}/departures`)}
                    className="px-3 py-1.5 rounded-lg border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 text-xs font-medium flex items-center gap-1.5"
                    title="Manage Departures"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#E5590C]" />
                    <span>Departures</span>
                  </button>

                  {/* Components / Itinerary link */}
                  <button
                    onClick={() => navigate(`/operator/tours/${tour.id}/components`)}
                    className="px-3 py-1.5 rounded-lg border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 text-xs font-medium flex items-center gap-1.5"
                    title="Manage Experience Blocks"
                  >
                    <Layers className="w-3.5 h-3.5 text-stone-500" />
                    <span>Blocks</span>
                  </button>

                  {/* Edit */}
                  <button
                    onClick={() => navigate(`/operator/tours/${tour.id}/edit`)}
                    className="p-1.5 rounded-lg text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800"
                    title="Edit Tour"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>

                  {/* Publish / Unpublish Toggle */}
                  <button
                    onClick={() => handleTogglePublish(tour)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 ${
                      tour.isPublished
                        ? 'text-stone-600 hover:bg-stone-100 dark:hover:bg-stone-800'
                        : 'bg-[#E5590C] hover:bg-[#C2470A] text-white shadow-xs'
                    }`}
                    title={tour.isPublished ? 'Unpublish from store' : 'Publish to marketplace'}
                  >
                    {tour.isPublished ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Unpublish</span>
                      </>
                    ) : (
                      <>
                        <Globe className="w-3.5 h-3.5" />
                        <span>Publish</span>
                      </>
                    )}
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => {
                      setDeletingTour(tour);
                      setDeleteErrorMessage(null);
                    }}
                    className="p-1.5 rounded-lg text-[#C6432E] hover:bg-red-50 dark:hover:bg-red-950/40"
                    title="Delete Experience"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal per brief §4 & §8 */}
      <ConfirmModal
        isOpen={!!deletingTour}
        title="Delete Experience"
        message={
          <div className="space-y-2">
            <p>
              Are you sure you want to permanently delete{' '}
              <strong>{deletingTour?.title}</strong>?
            </p>
            {deleteErrorMessage && (
              <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-400">
                {deleteErrorMessage}
              </div>
            )}
            <p className="text-xs text-stone-500">
              Note: Experiences with active guest bookings cannot be deleted per platform rules.
            </p>
          </div>
        }
        confirmLabel={isDeleting ? 'Deleting...' : 'Delete Experience'}
        cancelLabel="Cancel"
        isDestructive={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeletingTour(null);
          setDeleteErrorMessage(null);
        }}
        isLoading={isDeleting}
      />
    </div>
  );
};
