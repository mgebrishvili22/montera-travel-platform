import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Tour } from '../types';

export interface MapFocus {
  lat: number;
  lng: number;
  zoom: number;
  key: number;
}

export interface RegionView {
  id: string;
  label: string;
  lat: number;
  lng: number;
  zoom: number;
}

export const REGION_VIEWS: RegionView[] = [
  { id: 'kazbegi', label: 'Kazbegi', lat: 42.6577, lng: 44.6452, zoom: 10 },
  { id: 'svaneti', label: 'Svaneti', lat: 43.02, lng: 42.85, zoom: 9 },
  { id: 'tbilisi', label: 'Tbilisi', lat: 41.7151, lng: 44.8271, zoom: 11 },
  { id: 'kojori', label: 'Kojori', lat: 41.6625, lng: 44.7121, zoom: 12 },
];

const FALLBACKS: { match: string[]; lat: number; lng: number }[] = [
  { match: ['kazbeg', 'stepantsminda', 'gergeti', 'trinity', 'mkinvartsveri'], lat: 42.6577, lng: 44.6452 },
  { match: ['svaneti', 'mestia', 'ushguli', 'shkhara', 'zhabeshi', 'adishi'], lat: 43.044, lng: 42.729 },
  { match: ['tbilisi', 'sololaki', 'meidan', 'narikala'], lat: 41.7151, lng: 44.8271 },
  { match: ['kojori', 'trialeti'], lat: 41.6625, lng: 44.7121 },
  { match: ['kakheti', 'telavi', 'sighnaghi', 'mukhrani'], lat: 41.9167, lng: 45.4731 },
  { match: ['tusheti', 'omalo'], lat: 42.35, lng: 45.6 },
];

export function tourAnchor(tour: Tour): { lat: number; lng: number } {
  if (tour.routePoints && tour.routePoints.length > 0) {
    const first = [...tour.routePoints].sort((a, b) => a.sequenceOrder - b.sequenceOrder)[0];
    return { lat: first.latitude, lng: first.longitude };
  }
  const hay = `${tour.region || ''} ${tour.title} ${tour.country}`.toLowerCase();
  for (const fb of FALLBACKS) {
    if (fb.match.some((m) => hay.includes(m))) return { lat: fb.lat, lng: fb.lng };
  }
  return { lat: 41.9, lng: 44.3 };
}

interface PeaksMapProps {
  tours: Tour[];
  selectedId: string | null;
  onSelect: (tourId: string) => void;
  focus: MapFocus | null;
}

export const PeaksMap: React.FC<PeaksMapProps> = ({ tours, selectedId, onSelect, focus }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  // Create map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, {
      zoomControl: true,
      scrollWheelZoom: false,
    }).setView([41.9, 44.3], 7);
    L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
      maxZoom: 16,
      attribution:
        'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a>',
    }).addTo(map);
    markersRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = null;
    };
  }, []);

  // Refresh markers when tours or selection change (view stays put)
  useEffect(() => {
    const map = mapRef.current;
    const layer = markersRef.current;
    if (!map || !layer) return;
    layer.clearLayers();
    tours.forEach((tour) => {
      const anchor = tourAnchor(tour);
      const selected = tour.id === selectedId;
      const marker = L.circleMarker([anchor.lat, anchor.lng], {
        radius: selected ? 11 : 7,
        fillColor: selected ? '#E5590C' : '#FFFFFF',
        fillOpacity: 1,
        color: '#E5590C',
        weight: 3,
      });
      marker.bindTooltip(tour.title, {
        direction: 'top',
        offset: [0, -10],
        className: 'bg-stone-900/90 text-white font-sans text-xs px-2 py-0.5 rounded shadow border border-orange-500/30',
      });
      marker.on('click', () => onSelectRef.current(tour.id));
      marker.addTo(layer);
    });
  }, [tours, selectedId]);

  // Fly to a region on demand
  useEffect(() => {
    if (focus && mapRef.current) {
      mapRef.current.flyTo([focus.lat, focus.lng], focus.zoom, { duration: 1.2 });
    }
  }, [focus]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#ECE1D2] dark:border-[#2E2A25]">
      <div ref={containerRef} className="w-full h-[420px] z-0" />
      <div className="absolute bottom-2 left-2 z-10 bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm px-2.5 py-1 rounded text-[11px] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800">
        Caucasus · OpenTopoMap
      </div>
    </div>
  );
};
