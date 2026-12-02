import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Tour, TourDeparture, DepartureStatus } from '../../types';
import { DEPARTURE_STATUS_LABELS } from '../../constants';
import { ConfirmModal } from '../../components/ConfirmModal';
import {
  Calendar,
  Plus,
  Trash2,
  ArrowLeft,
  Users,
  AlertCircle,
  CheckCircle2,
  Clock,
} from 'lucide-react';

interface TourDeparturesPageProps {
  tourId: string;
  navigate: (path: string) => void;
}

export const TourDeparturesPage: React.FC<TourDeparturesPageProps> = ({ tourId, navigate }) => {
  const [tour, setTour] = useState<Tour | null>(null);
  const [departures, setDepartures] = useState<TourDeparture[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form State: defaults per brief §8: date default +1 month, min default 1, deadline default -2 days
  const defaultFutureDate = () => {
    const d = new Date();
    d.setMonth(d.getMonth() + 1);
    return d.toISOString().split('T')[0];
  };

  const [departureDate, setDepartureDate] = useState(defaultFutureDate());
  const [minParticipants, setMinParticipants] = useState<number>(1);
  const [maxParticipants, setMaxParticipants] = useState<number>(12);
  const [bookingDeadlineNumberDays, setBookingDeadlineNumberDays] = useState<number>(2);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Delete departure
  const [deletingDeparture, setDeletingDeparture] = useState<TourDeparture | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [tourData, deps] = await Promise.all([
          api.getTourById(tourId),
          api.getDepartures(tourId),
        ]);
        setTour(tourData);
        setMaxParticipants(tourData.maxParticipants || 12);
        setDepartures(deps);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load departures.');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [tourId]);

  const handleCreateDeparture = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const depDateObj = new Date(departureDate + 'T08:00:00Z');
    if (depDateObj.getTime() <= Date.now()) {
      setFormError('Departure date must be in the future.');
      return;
    }

    if (minParticipants < 1 || minParticipants > maxParticipants) {
      setFormError('Ensure 1 ≤ min participants ≤ max participants.');
      return;
    }

    // Default deadline = departure - bookingDeadlineNumberDays
    const deadlineObj = new Date(
      depDateObj.getTime() - bookingDeadlineNumberDays * 86400000
    );

    if (deadlineObj.getTime() >= depDateObj.getTime()) {
      setFormError('Booking deadline must occur before the departure date.');
      return;
    }

    try {
      setIsSubmitting(true);
      const newDep = await api.createDeparture(tourId, {
        departureDate: depDateObj.toISOString(),
        minParticipants,
        maxParticipants,
        bookingDeadline: deadlineObj.toISOString(),
      });

      setDepartures((prev) => [...prev, newDep]);
      // Reset date to next month
      setDepartureDate(defaultFutureDate());
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Failed to create departure.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingDeparture) return;
    try {
      setIsDeleting(true);
      await api.deleteDeparture(tourId, deletingDeparture.id);
      setDepartures((prev) => prev.filter((d) => d.id !== deletingDeparture.id));
      setDeletingDeparture(null);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Cannot remove departure with active bookings.');
    } finally {
      setIsDeleting(false);
    }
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

      <div>
        <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-100">
          Departures for {tour?.title || 'Tour'}
        </h1>
        <p className="text-xs text-stone-500 mt-1">
          Guaranteed departure schedules. Initial status is Forming, shifting to Confirmed when min spots are reached.
        </p>
      </div>

      {/* Add Departure Box */}
      <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl p-6 shadow-xs space-y-4">
        <h2 className="font-display font-semibold text-base text-stone-900 dark:text-stone-100 pb-2 border-b border-stone-100 dark:border-stone-800 flex items-center gap-2">
          <Plus className="w-4 h-4 text-[#E5590C]" />
          <span>Add New Group Departure</span>
        </h2>

        {formError && (
          <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-400">
            {formError}
          </div>
        )}

        <form onSubmit={handleCreateDeparture} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Departure Date
            </label>
            <input
              type="date"
              required
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
              className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs font-mono text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Min Participants (Group)
            </label>
            <input
              type="number"
              min={1}
              required
              value={minParticipants}
              onChange={(e) => setMinParticipants(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs font-mono text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Max Spots Override
            </label>
            <input
              type="number"
              min={1}
              required
              value={maxParticipants}
              onChange={(e) => setMaxParticipants(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs font-mono text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2 px-4 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-xs disabled:opacity-50"
            >
              <Plus className="w-4 h-4" />
              <span>{isSubmitting ? 'Creating...' : 'Schedule Departure'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Departures Table per brief §8 */}
      <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between">
          <h3 className="font-display font-semibold text-base text-stone-900 dark:text-stone-100">
            Active Departure Dates
          </h3>
          <span className="text-xs font-mono text-stone-500">
            {departures.length} scheduled
          </span>
        </div>

        {departures.length === 0 ? (
          <div className="p-8 text-center text-xs text-stone-500">
            No departures scheduled for this experience yet. Use the form above to add a future date.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50/70 dark:bg-stone-900/50 border-b border-stone-100 dark:border-stone-800 text-stone-500 text-xs uppercase tracking-wider font-semibold font-mono">
                <tr>
                  <th className="px-6 py-3.5">Departure Date</th>
                  <th className="px-6 py-3.5">Min / Max</th>
                  <th className="px-6 py-3.5">Booked</th>
                  <th className="px-6 py-3.5">Spots Left</th>
                  <th className="px-6 py-3.5">Deadline</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {departures.map((dep) => {
                  const booked = dep.bookedParticipants || 0;
                  const remaining = dep.spotsRemaining ?? (dep.maxParticipants - booked);
                  // Brief §4 & §8: Remove only if booked == 0
                  const canRemove = booked === 0;

                  return (
                    <tr
                      key={dep.id}
                      className="hover:bg-stone-50/50 dark:hover:bg-stone-900/30 transition-colors"
                    >
                      <td className="px-6 py-4 font-mono text-xs font-semibold text-stone-900 dark:text-stone-100">
                        {formatDate(dep.departureDate)}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-stone-600 dark:text-stone-400">
                        {dep.minParticipants} / {dep.maxParticipants}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-stone-800 dark:text-stone-200">
                        {booked}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs font-semibold text-[#E5590C]">
                        {remaining}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-stone-500">
                        {formatDate(dep.bookingDeadline)}
                      </td>
                      <td className="px-6 py-4">
                        {dep.status === DepartureStatus.Confirmed ? (
                          <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-50 dark:bg-emerald-950/60 text-[#17795E] border border-emerald-200 dark:border-emerald-800">
                            Confirmed
                          </span>
                        ) : dep.status === DepartureStatus.Cancelled ? (
                          <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-stone-100 dark:bg-stone-800 text-stone-500">
                            Cancelled
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-amber-50 dark:bg-amber-950/60 text-amber-700 border border-amber-200 dark:border-amber-800">
                            Forming Group
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        {canRemove ? (
                          <button
                            onClick={() => setDeletingDeparture(dep)}
                            className="p-1.5 text-stone-400 hover:text-[#C6432E] transition-colors"
                            title="Remove empty departure"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        ) : (
                          <span className="text-[11px] font-mono text-stone-400" title="Has active bookings">
                            Active
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Departure Confirm Modal */}
      <ConfirmModal
        isOpen={!!deletingDeparture}
        title="Remove Departure"
        message={`Are you sure you want to remove the departure on ${
          deletingDeparture ? formatDate(deletingDeparture.departureDate) : ''
        }?`}
        confirmLabel="Remove Departure"
        cancelLabel="Cancel"
        isDestructive={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingDeparture(null)}
        isLoading={isDeleting}
      />
    </div>
  );
};
