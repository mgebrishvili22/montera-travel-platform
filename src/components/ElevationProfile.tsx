import React, { useState, useEffect, useMemo } from 'react';
import { Mountain, Route as RouteIcon, TrendingUp } from 'lucide-react';
import { RoutePoint } from '../types';

interface ElevationProfileProps {
  routePoints: RoutePoint[];
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return 2 * R * Math.asin(Math.sqrt(a));
}

// Smooth SVG path through points (midpoint quadratic technique)
function smoothPath(pts: { x: number; y: number }[]): string {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const midX = (p0.x + p1.x) / 2;
    const midY = (p0.y + p1.y) / 2;
    d += ` Q ${p0.x},${p0.y} ${midX},${midY}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x},${last.y}`;
  return d;
}

const W = 600;
const H = 230;
const PAD = { l: 10, r: 10, t: 24, b: 30 };

export const ElevationProfile: React.FC<ElevationProfileProps> = ({ routePoints }) => {
  const [elevations, setElevations] = useState<number[] | null>(null);

  const sorted = useMemo(
    () => [...(routePoints || [])].sort((a, b) => a.sequenceOrder - b.sequenceOrder),
    [routePoints]
  );

  useEffect(() => {
    if (sorted.length < 2) return;
    let cancelled = false;
    async function load() {
      try {
        const lats = sorted.map((p) => p.latitude.toFixed(4)).join(',');
        const lons = sorted.map((p) => p.longitude.toFixed(4)).join(',');
        const res = await fetch(
          `https://api.open-meteo.com/v1/elevation?latitude=${lats}&longitude=${lons}`
        );
        if (!res.ok) return;
        const json = await res.json();
        if (cancelled || !Array.isArray(json?.elevation)) return;
        setElevations(json.elevation as number[]);
      } catch {
        // Offline — block stays hidden, no fake data
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [sorted]);

  const model = useMemo(() => {
    if (!elevations || elevations.length !== sorted.length) return null;
    const dists: number[] = [0];
    for (let i = 1; i < sorted.length; i++) {
      dists.push(
        dists[i - 1] +
          haversineKm(
            sorted[i - 1].latitude,
            sorted[i - 1].longitude,
            sorted[i].latitude,
            sorted[i].longitude
          )
      );
    }
    const totalKm = dists[dists.length - 1];
    const min = Math.min(...elevations);
    const max = Math.max(...elevations);
    const span = Math.max(1, max - min);
    let gain = 0;
    for (let i = 1; i < elevations.length; i++) {
      gain += Math.max(0, elevations[i] - elevations[i - 1]);
    }
    const x = (i: number) =>
      PAD.l + (totalKm === 0 ? 0 : (dists[i] / totalKm) * (W - PAD.l - PAD.r));
    const y = (e: number) => PAD.t + (1 - (e - min) / span) * (H - PAD.t - PAD.b);
    const pts = sorted.map((_, i) => ({ x: x(i), y: y(elevations[i]) }));
    const line = smoothPath(pts);
    const area = `${line} L ${pts[pts.length - 1].x},${H - PAD.b} L ${pts[0].x},${H - PAD.b} Z`;
    const maxIdx = elevations.indexOf(max);
    return { pts, line, area, totalKm, min, max, gain, maxIdx };
  }, [elevations, sorted]);

  if (!model) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100">
          Elevation Profile
        </h2>
        <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
          Real terrain data · Open-Meteo
        </span>
      </div>

      <div className="p-5 bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-2xl space-y-4">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Elevation profile">
          <defs>
            <linearGradient id="elevFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E5590C" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#E5590C" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Gridlines */}
          {[0.25, 0.5, 0.75].map((f) => (
            <line
              key={f}
              x1={PAD.l}
              x2={W - PAD.r}
              y1={PAD.t + f * (H - PAD.t - PAD.b)}
              y2={PAD.t + f * (H - PAD.t - PAD.b)}
              stroke="currentColor"
              className="text-stone-200 dark:text-stone-800"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
          ))}

          <path d={model.area} fill="url(#elevFill)" />
          <path
            d={model.line}
            fill="none"
            stroke="#E5590C"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Waypoint dots */}
          {model.pts.map((pt, i) => (
            <g key={i}>
              <circle cx={pt.x} cy={pt.y} r="5" fill="#fff" stroke="#E5590C" strokeWidth="2.5" />
              {sorted[i].label && (
                <text
                  x={pt.x}
                  y={H - 10}
                  textAnchor="middle"
                  className="fill-stone-400 dark:fill-stone-500"
                  fontSize="10"
                >
                  {sorted[i].label.length > 18 ? sorted[i].label.slice(0, 18) + '…' : sorted[i].label}
                </text>
              )}
            </g>
          ))}

          {/* Highest point label */}
          <text
            x={model.pts[model.maxIdx].x}
            y={model.pts[model.maxIdx].y - 10}
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="#E5590C"
          >
            {Math.round(model.max).toLocaleString()}m
          </text>
        </svg>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-stone-100 dark:border-stone-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-orange-50 dark:bg-orange-950/60 text-[#E5590C] flex items-center justify-center shrink-0">
              <RouteIcon className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] text-stone-400 block">Trail distance</span>
              <span className="font-bold text-sm text-stone-900 dark:text-stone-100 tabular-nums">
                {model.totalKm.toFixed(1)} km
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 flex items-center justify-center shrink-0">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] text-stone-400 block">Elev. gain</span>
              <span className="font-bold text-sm text-stone-900 dark:text-stone-100 tabular-nums">
                +{Math.round(model.gain).toLocaleString()}m
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-[#B9791A] flex items-center justify-center shrink-0">
              <Mountain className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] text-stone-400 block">Highest point</span>
              <span className="font-bold text-sm text-stone-900 dark:text-stone-100 tabular-nums">
                {Math.round(model.max).toLocaleString()}m
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
