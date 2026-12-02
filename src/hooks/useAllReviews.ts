import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Tour } from '../types';

export interface WallReview {
  id: string;
  rating: number;
  comment?: string;
  userFullName: string;
  tourTitle: string;
}

// All commented reviews across tours, top-rated first
export function useAllReviews(tours: Tour[], limit = 8): WallReview[] {
  const [reviews, setReviews] = useState<WallReview[]>([]);

  useEffect(() => {
    if (tours.length === 0) return;
    let cancelled = false;
    async function load() {
      const lists = await Promise.all(
        tours.map(async (tour): Promise<WallReview[]> => {
          try {
            const items = await api.getTourReviews(tour.id);
            return items.map((r, i) => ({
              id: r.id || `${tour.id}-rev-${i}`,
              rating: r.rating,
              comment: r.comment,
              userFullName: r.userFullName,
              tourTitle: tour.title,
            }));
          } catch {
            return [];
          }
        })
      );
      if (cancelled) return;
      setReviews(
        lists
          .flat()
          .filter((r) => r.comment && r.comment.trim().length > 0)
          .sort((a, b) => b.rating - a.rating)
          .slice(0, limit)
      );
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [tours]);

  return reviews;
}
