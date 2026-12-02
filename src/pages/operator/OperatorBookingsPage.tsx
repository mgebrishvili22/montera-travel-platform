import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Booking, BookingStatus } from '../../types';
import { BOOKING_STATUS_LABELS } from '../../constants';
import { ConfirmModal } from '../../components/ConfirmModal';
import {
  Users,
  CheckCircle2,
  Calendar,
  DollarSign,
  AlertCircle,
  Award,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';

interface OperatorBookingsPageProps {
  navigate: (path: string) => void;
}

export const OperatorBookingsPage: React.FC<OperatorBookingsPageProps> = ({ navigate }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Completion modal state
  const [completingBooking, setCompletingBooking] = useState<Booking | null>(null);
  const [isConfirmingCompletion, setIsConfirmingCompletion] = useState(false);

  useEffect(() => {
    async function loadBookings() {
      try {
        setLoading(true);
        setError(null);
        const data = await api.getOperatorBookings();
        setBookings(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load guest bookings.');
      } finally {
        setLoading(false);
      }
    }
    loadBookings();
  }, []);

  const handleConfirmCompletion = async () => {
    if (!completingBooking) return;
    try {
      setIsConfirmingCompletion(true);
      await api.confirmBookingCompletion(completingBooking.id);
      // Mark as completed locally
      setBookings((prev) =>
        prev.map((b) => (b.id === completingBooking.id ? { ...b, isCompleted: true } : b))
      );
      setCompletingBooking(null);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Completion confirmation failed.');
    } finally {
      setIsConfirmingCompletion(false);
    }
  };

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return iso;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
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
          Guest Bookings & Roster
        </h1>
        <p className="text-xs text-stone-500 mt-1">
          Review participant manifests and confirm tour completions to release escrow payouts.
        </p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-stone-100 dark:bg-stone-800 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="p-6 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700">
          {error}
        </div>
      ) : bookings.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl p-8">
          <Users className="w-12 h-12 text-stone-300 dark:text-stone-600 mx-auto mb-3" />
          <h3 className="font-display font-semibold text-lg text-stone-800 dark:text-stone-200 mb-1">
            No Bookings Yet
          </h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            When hikers book guaranteed departures on your published experiences, they will show up here.
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50/70 dark:bg-stone-900/50 border-b border-stone-100 dark:border-stone-800 text-stone-500 text-xs uppercase tracking-wider font-semibold">
                <tr>
                  <th className="px-6 py-4">Experience</th>
                  <th className="px-6 py-4">Guest</th>
                  <th className="px-6 py-4 font-mono">Date</th>
                  <th className="px-6 py-4 font-mono">Guests</th>
                  <th className="px-6 py-4 font-mono">Total</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {bookings.map((booking) => {
                  // Confirm completion allowed only if Confirmed && !isCompleted per brief §4
                  const canConfirmCompletion =
                    booking.status === BookingStatus.Confirmed && !booking.isCompleted;

                  return (
                    <tr
                      key={booking.id}
                      className="hover:bg-stone-50/50 dark:hover:bg-stone-900/20 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <span className="font-semibold text-stone-900 dark:text-stone-100 block">
                          {booking.tourTitle}
                        </span>
                        <span className="text-[11px] font-mono text-stone-400">
                          #{booking.id}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-xs">
                        <span className="font-medium text-stone-800 dark:text-stone-200 block">
                          {booking.userFullName || 'Verified Hiker'}
                        </span>
                        {booking.userEmail && (
                          <span className="text-[11px] text-stone-400 block font-mono">
                            {booking.userEmail}
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4 font-mono text-xs text-stone-800 dark:text-stone-200 tabular-nums">
                        {formatDate(booking.departureDate)}
                      </td>

                      <td className="px-6 py-4 font-mono text-xs text-stone-800 dark:text-stone-200 tabular-nums">
                        {booking.numberOfParticipants} spots
                      </td>

                      <td className="px-6 py-4 font-mono text-xs font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                        ${booking.totalPrice} {booking.currency}
                      </td>

                      <td className="px-6 py-4">
                        {booking.isCompleted ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 dark:bg-emerald-950/60 text-[#17795E] border border-emerald-200 dark:border-emerald-800">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Completed</span>
                          </span>
                        ) : booking.status === BookingStatus.Confirmed ? (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 dark:bg-emerald-950/60 text-[#17795E] border border-emerald-200 dark:border-emerald-800">
                            Confirmed
                          </span>
                        ) : booking.status === BookingStatus.Cancelled ? (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-stone-100 dark:bg-stone-800 text-stone-500">
                            Cancelled
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 dark:bg-amber-950/60 text-amber-700">
                            Pending Payment
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4 text-right">
                        {canConfirmCompletion ? (
                          <button
                            onClick={() => setCompletingBooking(booking)}
                            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#E5590C] hover:bg-[#C2470A] text-white transition-colors flex items-center gap-1.5 ml-auto shadow-xs"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Confirm Completion</span>
                          </button>
                        ) : booking.isCompleted ? (
                          <span className="text-xs text-[#17795E] font-medium flex items-center gap-1 justify-end">
                            <Award className="w-3.5 h-3.5" />
                            <span>Payout Credited</span>
                          </span>
                        ) : (
                          <span className="text-xs text-stone-400 font-mono">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Completion Confirmation Dialog with Payout calculation note per brief §4 & §8 */}
      <ConfirmModal
        isOpen={!!completingBooking}
        title="Confirm Tour Completion"
        message={
          <div className="space-y-3">
            <p>
              Are you sure you want to mark this expedition as completed for{' '}
              <strong>{completingBooking?.userFullName || 'this guest'}</strong>?
            </p>
            {completingBooking && (
              <div className="p-3 bg-stone-50 dark:bg-stone-900/60 rounded-xl text-xs space-y-1 font-mono border border-stone-200 dark:border-stone-800">
                <div className="flex justify-between">
                  <span>Gross Escrow Amount:</span>
                  <span className="font-semibold">${completingBooking.totalPrice} USD</span>
                </div>
                <div className="flex justify-between text-stone-500 dark:text-stone-400">
                  <span>Operator Payout (95% est.):</span>
                  <span className="font-semibold">
                    ${Math.round(completingBooking.totalPrice * 0.95 * 100) / 100} USD
                  </span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Platform Fee (5% est.):</span>
                  <span>
                    ${Math.round(completingBooking.totalPrice * 0.05 * 100) / 100} USD
                  </span>
                </div>
              </div>
            )}
            <p className="text-xs text-stone-500">
              This creates formal Payout and Commission entries in your ledger and unlocks verified reviews for the guest.
            </p>
          </div>
        }
        confirmLabel={isConfirmingCompletion ? 'Processing...' : 'Confirm & Release Payout'}
        cancelLabel="Not Yet"
        onConfirm={handleConfirmCompletion}
        onCancel={() => setCompletingBooking(null)}
        isLoading={isConfirmingCompletion}
      />
    </div>
  );
};
