import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Booking, BookingStatus } from '../types';
import { BOOKING_STATUS_LABELS } from '../constants';
import { useAuth } from '../context/AuthContext';
import { ConfirmModal } from '../components/ConfirmModal';
import { StripeCheckout } from '../components/StripeCheckout';
import { Seo } from '../components/Seo';
import {
  Calendar,
  Clock,
  Star,
  X,
  AlertCircle,
  CheckCircle2,
  MapPin,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';

interface UserBookingsPageProps {
  navigate: (path: string) => void;
}

export const UserBookingsPage: React.FC<UserBookingsPageProps> = ({ navigate }) => {
  const { isAuthenticated, role } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Cancellation modal
  const [cancellingBooking, setCancellingBooking] = useState<Booking | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);

  // Payment modal for pending bookings
  const [payingBooking, setPayingBooking] = useState<Booking | null>(null);

  // Review modal
  const [reviewingBooking, setReviewingBooking] = useState<Booking | null>(null);
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);

  useEffect(() => {
    async function loadBookings() {
      try {
        setLoading(true);
        setError(null);
        const data = await api.getMyBookings();
        setBookings(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load bookings.');
      } finally {
        setLoading(false);
      }
    }
    loadBookings();
  }, []);

  const handleConfirmCancel = async () => {
    if (!cancellingBooking) return;
    try {
      setIsCancelling(true);
      await api.cancelBooking(cancellingBooking.id);
      // Update local state
      setBookings((prev) =>
        prev.map((b) => (b.id === cancellingBooking.id ? { ...b, status: BookingStatus.Cancelled } : b))
      );
      setCancellingBooking(null);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Cancellation failed.');
    } finally {
      setIsCancelling(false);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewingBooking) return;
    try {
      setIsSubmittingReview(true);
      setReviewError(null);
      await api.createReview(reviewingBooking.id, {
        rating: reviewRating,
        comment: reviewComment.trim() || undefined,
      });

      setBookings((prev) =>
        prev.map((b) => (b.id === reviewingBooking.id ? { ...b, reviewed: true } : b))
      );
      setReviewingBooking(null);
    } catch (err: unknown) {
      setReviewError(err instanceof Error ? err.message : 'Review submission failed.');
    } finally {
      setIsSubmittingReview(false);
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

  if (!isAuthenticated || role === 'Operator') {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <AlertCircle className="w-12 h-12 text-[#E5590C] mx-auto mb-4" />
        <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100 mb-2">
          Guest Sign In Required
        </h2>
        <p className="text-xs text-stone-600 dark:text-stone-400 mb-6">
          Sign in to your hiker account to view your confirmed departure passes and escrow receipts.
        </p>
        <button
          onClick={() => navigate('/login')}
          className="px-5 py-2.5 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs font-semibold"
        >
          Sign In as Hiker
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Seo
        title="My Bookings & Departure Passes"
        description="View your reserved experience departures, download passes, and track payment receipts."
      />
      <div>
        <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-100 mb-1">
          My Bookings & Expeditions
        </h1>
        <p className="text-xs text-stone-500">
          Track guaranteed departure dates, check refund statuses, and review completed experiences.
        </p>
      </div>

      {loading ? (
        <div className="bg-white dark:bg-[#1C1815] border border-stone-200 dark:border-stone-800 rounded-2xl p-6 space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-stone-100 dark:bg-stone-800 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="p-6 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-400">
          {error}
        </div>
      ) : bookings.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl p-8">
          <Calendar className="w-12 h-12 text-stone-300 dark:text-stone-600 mx-auto mb-3" />
          <h3 className="font-display font-semibold text-lg text-stone-800 dark:text-stone-200 mb-1">
            No Bookings Yet
          </h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto mb-5">
            You don't have any departure passes reserved. Explore curated Caucasus trails and culinary tours.
          </p>
          <button
            onClick={() => navigate('/tours')}
            className="px-4 py-2 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs font-semibold"
          >
            Explore Experiences
          </button>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50/70 dark:bg-stone-900/50 border-b border-stone-100 dark:border-stone-800 text-stone-500 text-xs uppercase tracking-wider font-semibold">
                <tr>
                  <th className="px-6 py-4">Experience</th>
                  <th className="px-6 py-4">Country</th>
                  <th className="px-6 py-4 font-mono">Departure</th>
                  <th className="px-6 py-4 font-mono">Guests</th>
                  <th className="px-6 py-4 font-mono">Total</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {bookings.map((booking) => {
                  const isPast = new Date(booking.departureDate).getTime() < Date.now();
                  const canCancel =
                    booking.status !== BookingStatus.Cancelled &&
                    !booking.isCompleted &&
                    !isPast;

                  return (
                    <tr
                      key={booking.id}
                      className="hover:bg-stone-50/50 dark:hover:bg-stone-900/20 transition-colors"
                    >
                      {/* Tour link */}
                      <td className="px-6 py-4">
                        <button
                          onClick={() => navigate(`/tours/${booking.tourId}`)}
                          className="font-semibold text-stone-900 dark:text-stone-100 hover:text-[#E5590C] text-left line-clamp-1"
                        >
                          {booking.tourTitle}
                        </button>
                        <span className="text-[11px] font-mono text-stone-400 block mt-0.5">
                          #{booking.id}
                        </span>
                      </td>

                      {/* Country */}
                      <td className="px-6 py-4 text-xs text-stone-600 dark:text-stone-400">
                        {booking.country}
                      </td>

                      {/* Date in mono font per brief §8 */}
                      <td className="px-6 py-4 font-mono text-xs text-stone-800 dark:text-stone-200 tabular-nums">
                        {formatDate(booking.departureDate)}
                      </td>

                      {/* Guests */}
                      <td className="px-6 py-4 font-mono text-xs text-stone-800 dark:text-stone-200 tabular-nums">
                        {booking.numberOfParticipants}
                      </td>

                      {/* Total */}
                      <td className="px-6 py-4 font-mono text-xs font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                        ${booking.totalPrice}{' '}
                        <span className="text-[10px] text-stone-400">{booking.currency}</span>
                      </td>

                      {/* Status Chip */}
                      <td className="px-6 py-4">
                        {booking.isCompleted ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 dark:bg-emerald-950/60 text-[#17795E] border border-emerald-200 dark:border-emerald-800">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Completed</span>
                          </span>
                        ) : booking.status === BookingStatus.Confirmed ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 dark:bg-emerald-950/60 text-[#17795E] border border-emerald-200 dark:border-emerald-800">
                            <span>Confirmed</span>
                          </span>
                        ) : booking.status === BookingStatus.Cancelled ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-stone-100 dark:bg-stone-800 text-stone-500">
                            <span>Cancelled</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 dark:bg-amber-950/60 text-amber-700">
                            <span>Pending Payment</span>
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {booking.status === BookingStatus.PendingPayment && (
                            <button
                              onClick={() => setPayingBooking(booking)}
                              className="px-2.5 py-1 text-xs font-semibold rounded-lg text-white bg-[#E5590C] hover:bg-[#C2470A] shadow-xs transition-colors"
                            >
                              Pay with Stripe
                            </button>
                          )}

                          {canCancel && (
                            <button
                              onClick={() => setCancellingBooking(booking)}
                              className="px-2.5 py-1 text-xs font-medium rounded-lg text-[#C6432E] hover:bg-red-50 dark:hover:bg-red-950/40 border border-red-200 dark:border-red-900/50 transition-colors"
                            >
                              Cancel
                            </button>
                          )}

                          {booking.isCompleted && !booking.reviewed && (
                            <button
                              onClick={() => {
                                setReviewingBooking(booking);
                                setReviewRating(5);
                                setReviewComment('');
                              }}
                              className="px-2.5 py-1 text-xs font-medium rounded-lg text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 transition-colors flex items-center gap-1"
                            >
                              <Star className="w-3 h-3 fill-amber-400" />
                              <span>Review Guide</span>
                            </button>
                          )}

                          {booking.reviewed && (
                            <span className="text-xs text-stone-400 italic font-mono">
                              Reviewed ★
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal with Refund explanation per brief §8 */}
      <ConfirmModal
        isOpen={!!cancellingBooking}
        title="Cancel Guaranteed Departure"
        message={
          cancellingBooking?.status === BookingStatus.Confirmed ? (
            <div className="space-y-2">
              <p>
                Are you sure you want to cancel your reservation for{' '}
                <strong>{cancellingBooking.tourTitle}</strong>?
              </p>
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-800 dark:text-emerald-300">
                <strong>Refund Policy:</strong> Because this booking was paid and verified, an automatic
                Stripe refund of <strong>${cancellingBooking.totalPrice} {cancellingBooking.currency}</strong> will be initiated back to your original payment card.
              </div>
            </div>
          ) : (
            <p>
              Are you sure you want to cancel pending booking #{cancellingBooking?.id}?
            </p>
          )
        }
        confirmLabel={isCancelling ? 'Processing...' : 'Confirm Cancellation'}
        cancelLabel="Keep Reservation"
        isDestructive={true}
        onConfirm={handleConfirmCancel}
        onCancel={() => setCancellingBooking(null)}
        isLoading={isCancelling}
      />

      {/* Review Modal per brief §8: 1-5 rating + comment max 1000 */}
      {reviewingBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/50 backdrop-blur-xs">
          <div className="bg-white dark:bg-[#1E1A17] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl max-w-lg w-full p-6 shadow-xl relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setReviewingBooking(null)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-600"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-display font-semibold text-lg text-stone-900 dark:text-stone-100 mb-1">
              Rate Your Completed Experience
            </h3>
            <p className="text-xs text-stone-500 mb-4">
              {reviewingBooking.tourTitle}
            </p>

            {reviewError && (
              <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-400 rounded-lg">
                {reviewError}
              </div>
            )}

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-2">
                  Rating (1 to 5 Stars)
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="p-1 hover:scale-110 transition-transform focus:outline-none"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          star <= reviewRating
                            ? 'fill-amber-400 text-amber-500'
                            : 'text-stone-200 dark:text-stone-700'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="font-mono text-sm font-bold text-stone-800 dark:text-stone-200 ml-2">
                    {reviewRating} of 5
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                  Your Feedback (max 1000 characters)
                </label>
                <textarea
                  rows={4}
                  maxLength={1000}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share details about the mountain trail, safety, food tastings, or your guide's expertise..."
                  className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
                <span className="text-[11px] font-mono text-stone-400 block text-right mt-1">
                  {reviewComment.length} / 1000
                </span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-stone-100 dark:border-stone-800">
                <button
                  type="button"
                  onClick={() => setReviewingBooking(null)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingReview}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#E5590C] hover:bg-[#C2470A] text-white transition-colors disabled:opacity-50"
                >
                  {isSubmittingReview ? 'Submitting...' : 'Post Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Stripe Payment Modal for Pending Booking */}
      {payingBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#26211D] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setPayingBooking(null)}
              className="absolute top-5 right-5 p-2 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="mb-4">
              <span className="text-xs font-semibold text-[#E5590C] block mb-1">
                Stripe Escrow Checkout
              </span>
              <h3 className="font-display font-bold text-xl text-stone-900 dark:text-stone-100">
                {payingBooking.tourTitle}
              </h3>
            </div>
            <StripeCheckout
              bookingId={payingBooking.id}
              clientSecret={payingBooking.clientSecret || `pi_mock_${payingBooking.id}`}
              totalPrice={payingBooking.totalPrice}
              currency={payingBooking.currency}
              onSuccess={(updated) => {
                setBookings((prev) =>
                  prev.map((b) => (b.id === updated.id ? updated : b))
                );
                setPayingBooking(null);
              }}
              onCancel={() => setPayingBooking(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
