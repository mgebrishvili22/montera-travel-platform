import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Tour } from '../types';

export interface DepartureStat {
  left: number;
  total: number;
  date: string;
}

// Soonest open departure per tour (spots + date), shared by cards & countdowns
export function useDepartureStats(tours: Tour[]): Record<string, DepartureStat> {
  const [stats, setStats] = useState<Record<string, DepartureStat>>({});

  useEffect(() => {
    if (tours.length === 0) return;
    let cancelled = false;
    async function load() {
      const entries = await Promise.all(
        tours.map(async (tour): Promise<[string, DepartureStat | null]> => {
          try {
            const deps = await api.getDepartures(tour.id);
            const upcoming = deps
              .filter((d) => new Date(d.departureDate).getTime() > Date.now() - 86400000)
              .sort(
                (a, b) =>
                  new Date(a.departureDate).getTime() - new Date(b.departureDate).getTime()
              );
            const open = upcoming.find(
              (d) => (d.spotsRemaining ?? d.maxParticipants - (d.bookedParticipants || 0)) > 0
            );
            if (!open) return [tour.id, null];
            const left =
              open.spotsRemaining ?? open.maxParticipants - (open.bookedParticipants || 0);
            return [tour.id, { left, total: open.maxParticipants, date: open.departureDate }];
          } catch {
            return [tour.id, null];
          }
        })
      );
      if (cancelled) return;
      const next: Record<string, DepartureStat> = {};
      entries.forEach(([id, stat]) => {
        if (stat) next[id] = stat;
      });
      setStats(next);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [tours]);

  return stats;
}
