import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { LeaderboardEntry } from '../types';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Seo } from '../components/Seo';
import { Award, Info, ArrowRight } from 'lucide-react';

interface LeaderboardPageProps {
  navigate: (path: string) => void;
}

export const LeaderboardPage: React.FC<LeaderboardPageProps> = ({ navigate }) => {
  const { session, isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLeaders() {
      try {
        setLoading(true);
        const data = await api.getLeaderboard();
        setLeaderboard(data);
      } catch (err) {
        console.error('Failed to load leaderboard', err);
      } finally {
        setLoading(false);
      }
    }
    loadLeaders();
  }, []);

  const userRankEntry = leaderboard.find(
    (l) => l.userId === session?.userId || l.fullName === session?.displayName
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Seo
        title={`${t.leaderboardPage.title} — Montera`}
        description={t.leaderboardPage.subtitle}
      />
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B9791A]">
          <Award className="w-4 h-4" />
          <span>{t.leaderboardPage.confirmedOnly}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100">
          {t.leaderboardPage.title}
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          {t.leaderboardPage.subtitle}
        </p>
      </div>

      {/* "YOU" / "You-not-ranked" Banner per brief §8 */}
      {isAuthenticated ? (
        userRankEntry ? (
          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 text-[#17795E] flex items-center justify-center font-bold">
                #{userRankEntry.rank}
              </div>
              <div>
                <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 block">
                  {t.leaderboardPage.youRanked} #{userRankEntry.rank}!
                </span>
                <span className="text-xs text-emerald-600 dark:text-emerald-400">
                  {userRankEntry.completedTourCount} {t.leaderboardPage.completionsVerified}
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded bg-[#17795E] text-white text-xs font-bold font-mono">
              {t.leaderboardPage.youBadge}
            </span>
          </div>
        ) : (
          <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-[#B9791A] flex items-center justify-center shrink-0">
                <Info className="w-4 h-4" />
              </div>
              <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                <strong>{t.leaderboardPage.notRankedTitle}</strong> {t.leaderboardPage.notRankedDesc}
              </p>
            </div>
            <button
              onClick={() => navigate('/tours')}
              className="text-xs font-semibold text-[#E5590C] hover:underline shrink-0 flex items-center gap-1 cursor-pointer"
            >
              <span>{t.leaderboardPage.browseToursBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )
      ) : null}

      {/* Leaderboard Table */}
      <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between bg-stone-50/50 dark:bg-stone-900/30">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
            {t.leaderboardPage.hikerCol}
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 font-mono">
            {t.leaderboardPage.completedCol}
          </span>
        </div>

        {loading ? (
          <div className="p-6 space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-10 bg-stone-100 dark:bg-stone-800 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="divide-y divide-stone-100 dark:divide-stone-800">
            {leaderboard.map((leader) => {
              const isCurrentUser =
                session?.userId === leader.userId || session?.displayName === leader.fullName;

              return (
                <div
                  key={leader.userId}
                  className={`px-6 py-4 flex items-center justify-between transition-colors ${
                    isCurrentUser
                      ? 'bg-orange-50/60 dark:bg-orange-950/20'
                      : 'hover:bg-stone-50/70 dark:hover:bg-stone-900/30'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Rank Badge */}
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${
                        leader.rank === 1
                          ? 'bg-amber-100 dark:bg-amber-950 text-[#B9791A] border border-amber-300 dark:border-amber-800'
                          : leader.rank === 2
                          ? 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
                          : leader.rank === 3
                          ? 'bg-orange-100 dark:bg-orange-950 text-[#E5590C]'
                          : 'text-stone-400 font-normal'
                      }`}
                    >
                      {leader.rank}
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                        {leader.fullName}
                      </span>
                      {isCurrentUser && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#E5590C] text-white font-mono">
                          {t.leaderboardPage.youBadge}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="font-mono text-sm font-semibold text-stone-800 dark:text-stone-200 tabular-nums">
                    {leader.completedTourCount}{' '}
                    <span className="text-xs font-normal text-stone-400">{t.common.days === 'დღე' ? 'ექსპედიცია' : 'completed'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
