import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { LedgerEntry, LedgerType } from '../../types';
import { LEDGER_TYPE_LABELS } from '../../constants';
import { Seo } from '../../components/Seo';
import {
  DollarSign,
  ArrowLeft,
  ArrowUpRight,
  ArrowDownLeft,
  ShieldCheck,
  RotateCcw,
  FileSpreadsheet,
  AlertCircle,
  Clock,
} from 'lucide-react';

interface OperatorLedgerPageProps {
  navigate: (path: string) => void;
}

export const OperatorLedgerPage: React.FC<OperatorLedgerPageProps> = ({ navigate }) => {
  const [ledgerEntries, setLedgerEntries] = useState<LedgerEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadLedger() {
      try {
        setLoading(true);
        setError(null);
        const data = await api.getOperatorLedger();
        setLedgerEntries(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load ledger records.');
      } finally {
        setLoading(false);
      }
    }
    loadLedger();
  }, []);

  // Compute summary totals per brief §8
  const totals = ledgerEntries.reduce(
    (acc, item) => {
      if (item.type === LedgerType.Hold) acc.held += item.amount;
      if (item.type === LedgerType.Refund) acc.refunded += item.amount;
      if (item.type === LedgerType.Payout) acc.payout += item.amount;
      if (item.type === LedgerType.CommissionFee) acc.fees += item.amount;
      return acc;
    },
    { held: 0, refunded: 0, payout: 0, fees: 0 }
  );

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Seo
        title="Escrow Audit & Payout Ledger"
        description="Operator financial audit log tracking guest payments held in escrow, refund reversals, and operator payouts."
      />
      {/* Return button */}
      <button
        onClick={() => navigate('/operator/dashboard')}
        className="inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Dashboard</span>
      </button>

      <div>
        <div className="flex items-center gap-2">
          <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-100">
            Escrow Audit & Payout Ledger
          </h1>
          <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
            Read-Only Audit Trail
          </span>
        </div>
        <p className="text-xs text-stone-500 mt-1">
          Detailed financial audit log tracking guest payments held in escrow, refund reversals, and estimated payouts.
        </p>
      </div>

      {/* Summary Totals per brief §8: Held / Refunded / Payout / Fee */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Held */}
        <div className="p-5 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-stone-500 uppercase tracking-wider font-mono">
              Total Held (Escrow)
            </span>
            <ShieldCheck className="w-4 h-4 text-stone-400" />
          </div>
          <div className="font-mono text-2xl font-bold text-stone-900 dark:text-stone-100 tabular-nums">
            ${Math.round(totals.held * 100) / 100}
          </div>
          <span className="text-[11px] text-stone-400 mt-1 block">Active deposit reservations</span>
        </div>

        {/* Payout */}
        <div className="p-5 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-stone-500 uppercase tracking-wider font-mono">
              Operator Payout (Est.)
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#17795E]" />
          </div>
          <div className="font-mono text-2xl font-bold text-[#17795E] tabular-nums">
            ${Math.round(totals.payout * 100) / 100}
          </div>
          <span className="text-[11px] text-stone-400 mt-1 block">Released on completion</span>
        </div>

        {/* Refunded */}
        <div className="p-5 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-stone-500 uppercase tracking-wider font-mono">
              Refunds Processed
            </span>
            <RotateCcw className="w-4 h-4 text-stone-400" />
          </div>
          <div className="font-mono text-2xl font-bold text-stone-700 dark:text-stone-300 tabular-nums">
            ${Math.round(totals.refunded * 100) / 100}
          </div>
          <span className="text-[11px] text-stone-400 mt-1 block">Returned to guests</span>
        </div>

        {/* Platform Fees */}
        <div className="p-5 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-stone-500 uppercase tracking-wider font-mono">
              Platform Fees (5%)
            </span>
            <DollarSign className="w-4 h-4 text-[#B9791A]" />
          </div>
          <div className="font-mono text-2xl font-bold text-[#B9791A] tabular-nums">
            ${Math.round(totals.fees * 100) / 100}
          </div>
          <span className="text-[11px] text-stone-400 mt-1 block">Montera commission</span>
        </div>
      </div>

      {/* Ledger Table per brief §4 & §8: date/booking/type/amount/note */}
      <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between">
          <h3 className="font-display font-semibold text-base text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-stone-400" />
            <span>Audit Journal (Last 200 Entries)</span>
          </h3>
          <span className="text-xs font-mono text-stone-500">
            {ledgerEntries.length} records logged
          </span>
        </div>

        {loading ? (
          <div className="p-6 space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-12 bg-stone-100 dark:bg-stone-800 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="p-6 text-xs text-red-700 bg-red-50 dark:bg-red-950/40">
            {error}
          </div>
        ) : ledgerEntries.length === 0 ? (
          <div className="p-12 text-center text-xs text-stone-500">
            No financial events recorded in ledger yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50/70 dark:bg-stone-900/50 border-b border-stone-100 dark:border-stone-800 text-stone-500 text-xs uppercase tracking-wider font-semibold font-mono">
                <tr>
                  <th className="px-6 py-3.5">Timestamp</th>
                  <th className="px-6 py-3.5">Booking Ref</th>
                  <th className="px-6 py-3.5">Entry Type</th>
                  <th className="px-6 py-3.5">Amount</th>
                  <th className="px-6 py-3.5">Description & Escrow Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {ledgerEntries.map((entry) => {
                  const typeMeta = LEDGER_TYPE_LABELS[entry.type];

                  return (
                    <tr
                      key={entry.id}
                      className="hover:bg-stone-50/50 dark:hover:bg-stone-900/20 transition-colors"
                    >
                      <td className="px-6 py-4 font-mono text-xs text-stone-600 dark:text-stone-400 tabular-nums">
                        {formatDate(entry.createdAt)}
                      </td>

                      <td className="px-6 py-4 font-mono text-xs text-stone-800 dark:text-stone-200">
                        {entry.bookingId ? (
                          <span className="font-semibold">{entry.bookingId}</span>
                        ) : (
                          <span className="text-stone-400">—</span>
                        )}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-medium ${
                            entry.type === LedgerType.Hold
                              ? 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700'
                              : entry.type === LedgerType.Payout
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-[#17795E] border border-emerald-200 dark:border-emerald-800'
                              : entry.type === LedgerType.Refund
                              ? 'bg-red-50 dark:bg-red-950/60 text-[#C6432E] border border-red-200 dark:border-red-900'
                              : 'bg-amber-50 dark:bg-amber-950/60 text-[#B9791A] border border-amber-200 dark:border-amber-800'
                          }`}
                        >
                          {typeMeta.label}
                        </span>
                      </td>

                      <td className="px-6 py-4 font-mono text-xs font-semibold tabular-nums">
                        <span
                          className={
                            entry.type === LedgerType.Payout || entry.type === LedgerType.Hold
                              ? 'text-stone-900 dark:text-stone-100'
                              : 'text-stone-500'
                          }
                        >
                          ${entry.amount} {entry.currency}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-xs text-stone-600 dark:text-stone-300">
                        {entry.note}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
