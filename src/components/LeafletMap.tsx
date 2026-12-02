import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { RoutePoint } from '../types';

interface LeafletMapProps {
  routePoints: RoutePoint[];
  className?: string;
}

export const LeafletMap: React.FC<LeafletMapProps> = ({ routePoints, className = '' }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (!routePoints || routePoints.length === 0) return;

    // Clean up previous map instance if any
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Sort route points by sequenceOrder
    const sorted = [...routePoints].sort((a, b) => a.sequenceOrder - b.sequenceOrder);
    const firstPoint = sorted[0];

    const map = L.map(mapContainerRef.current, {
      zoomControl: true,
      scrollWheelZoom: false,
    }).setView([firstPoint.latitude, firstPoint.longitude], 12);

    mapInstanceRef.current = map;

    // OpenTopoMap tiles per specification
    L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
      maxZoom: 16,
      attribution:
        'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)',
    }).addTo(map);

    const latLngs: L.LatLngExpression[] = sorted.map((p) => [p.latitude, p.longitude]);

    // Dashed orange polyline per specification: #E5590C, weight 4, dash 2,10, round caps
    const polyline = L.polyline(latLngs, {
      color: '#E5590C',
      weight: 4,
      dashArray: '2, 10',
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);

    // Markers: white circleMarker with orange border (radius 7, weight 3) + label tooltip
    sorted.forEach((pt, index) => {
      const marker = L.circleMarker([pt.latitude, pt.longitude], {
        radius: 7,
        fillColor: '#FFFFFF',
        fillOpacity: 1,
        color: '#E5590C',
        weight: 3,
      }).addTo(map);

      const labelText = pt.label || `Waypoint ${pt.sequenceOrder || index + 1}`;
      marker.bindTooltip(labelText, {
        permanent: true,
        direction: 'top',
        className:
          'bg-stone-900/90 text-white font-sans text-xs px-2 py-0.5 rounded shadow border border-orange-500/30',
        offset: [0, -10],
      });
    });

    // Fit bounds with padding 30
    if (latLngs.length > 1) {
      map.fitBounds(polyline.getBounds(), { padding: [30, 30] });
    } else {
      map.setView([firstPoint.latitude, firstPoint.longitude], 13);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [routePoints]);

  if (!routePoints || routePoints.length === 0) {
    return null;
  }

  return (
    <div className={`relative overflow-hidden rounded-xl border border-[#ECE1D2] dark:border-[#2E2A25] ${className}`}>
      <div ref={mapContainerRef} className="w-full h-[380px] z-0" />
      <div className="absolute bottom-2 left-2 z-10 bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm px-2.5 py-1 rounded text-[11px] font-mono text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800">
        Topographic Route · {routePoints.length} Waypoints
      </div>
    </div>
  );
};
