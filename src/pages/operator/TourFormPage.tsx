import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Tour, TourType, DifficultyLevel, RoutePoint } from '../../types';
import { LeafletMap } from '../../components/LeafletMap';
import {
  TOUR_TYPE_LABELS,
  DIFFICULTY_LABELS,
} from '../../constants';
import { Seo } from '../../components/Seo';
import {
  Plus,
  Trash2,
  MapPin,
  Save,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';

interface TourFormPageProps {
  tourId?: string; // If provided, edit mode
  navigate: (path: string) => void;
}

export const TourFormPage: React.FC<TourFormPageProps> = ({ tourId, navigate }) => {
  const isEdit = !!tourId;

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<TourType>(TourType.Hiking);
  const [country, setCountry] = useState('Georgia');
  const [region, setRegion] = useState('');
  const [difficultyLevel, setDifficultyLevel] = useState<DifficultyLevel>(DifficultyLevel.Moderate);
  const [durationDays, setDurationDays] = useState(2);
  const [pricePerPerson, setPricePerPerson] = useState(150);
  const [currency, setCurrency] = useState('USD');
  const [maxParticipants, setMaxParticipants] = useState(12);
  const [routePoints, setRoutePoints] = useState<RoutePoint[]>([
    { sequenceOrder: 1, latitude: 42.6625, longitude: 44.6202, label: 'Trailhead Base' },
    { sequenceOrder: 2, latitude: 42.671, longitude: 44.582, label: 'High Pass Camp' },
  ]);

  useEffect(() => {
    if (!isEdit || !tourId) return;

    async function loadTour() {
      try {
        setLoading(true);
        const data = await api.getTourById(tourId!);
        setTitle(data.title);
        setDescription(data.description);
        setType(data.type);
        setCountry(data.country);
        setRegion(data.region || '');
        setDifficultyLevel(data.difficultyLevel);
        setDurationDays(data.durationDays);
        setPricePerPerson(data.pricePerPerson);
        setCurrency(data.currency || 'USD');
        setMaxParticipants(data.maxParticipants);
        setRoutePoints(data.routePoints || []);
      } catch (err: unknown) {
        setErrorMessage(err instanceof Error ? err.message : 'Failed to load tour details.');
      } finally {
        setLoading(false);
      }
    }
    loadTour();
  }, [tourId, isEdit]);

  const handleAddRoutePoint = () => {
    const nextOrder = routePoints.length + 1;
    // Default near Kazbegi or previous waypoint
    const lastPoint = routePoints[routePoints.length - 1];
    const newLat = lastPoint ? Number((lastPoint.latitude + 0.01).toFixed(4)) : 42.665;
    const newLng = lastPoint ? Number((lastPoint.longitude - 0.01).toFixed(4)) : 44.615;

    setRoutePoints([
      ...routePoints,
      {
        sequenceOrder: nextOrder,
        latitude: newLat,
        longitude: newLng,
        label: `Waypoint ${nextOrder}`,
      },
    ]);
  };

  const handleRemoveRoutePoint = (index: number) => {
    const updated = routePoints
      .filter((_, i) => i !== index)
      .map((pt, i) => ({ ...pt, sequenceOrder: i + 1 }));
    setRoutePoints(updated);
  };

  const handleUpdateRoutePoint = (
    index: number,
    field: keyof RoutePoint,
    value: string | number
  ) => {
    const updated = [...routePoints];
    updated[index] = {
      ...updated[index],
      [field]: field === 'sequenceOrder' || field === 'latitude' || field === 'longitude'
        ? Number(value)
        : value,
    };
    setRoutePoints(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSaving(true);

    try {
      const payload = {
        title,
        description,
        type,
        country,
        region: region.trim() || undefined,
        difficultyLevel,
        durationDays,
        pricePerPerson,
        currency,
        maxParticipants,
        routePoints: type === TourType.Food || type === TourType.Cinema ? [] : routePoints,
      };

      if (isEdit && tourId) {
        await api.updateTour(tourId, payload);
        setSuccessMessage('Experience updated successfully.');
      } else {
        await api.createTour(payload);
        setSuccessMessage('Experience created as draft successfully.');
      }

      // Per brief §8: "success → 1.2წმ → dashboard"
      setTimeout(() => {
        navigate('/operator/dashboard');
      }, 1200);
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to save experience.');
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20">
        <div className="h-64 bg-stone-100 dark:bg-stone-800 rounded-3xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Seo
        title={isEdit ? `Edit: ${title || 'Experience'}` : 'Create New Experience — Operator Suite'}
        description="Configure route waypoints, pricing, group capacity, and activity type for your Caucasus tour."
      />
      {/* Top return bar */}
      <button
        type="button"
        onClick={() => navigate('/operator/dashboard')}
        className="inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Dashboard</span>
      </button>

      <div>
        <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-100">
          {isEdit ? 'Edit Experience' : 'Create New Experience'}
        </h1>
        <p className="text-xs text-stone-500 mt-1">
          {isEdit
            ? 'Update experience pricing, itinerary route points, and descriptions.'
            : 'New experiences are created as drafts (unpublished) until you activate them.'}
        </p>
      </div>

      {successMessage && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-center gap-3 text-xs text-emerald-800 dark:text-emerald-300">
          <CheckCircle2 className="w-5 h-5 text-[#17795E] shrink-0" />
          <span>{successMessage} Redirecting to dashboard...</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-2xl flex items-center gap-3 text-xs text-red-700 dark:text-red-400">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Details Box */}
        <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <h2 className="font-display font-semibold text-lg text-stone-900 dark:text-stone-100 pb-3 border-b border-stone-100 dark:border-stone-800">
            Overview & Specifications
          </h2>

          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
              Experience Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Svaneti High Mountain Pass & Glacier Crossing"
              className="w-full px-3 py-2.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
              Comprehensive Description
            </label>
            <textarea
              required
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detail the terrain, gear recommendations, itinerary milestones, and safety protocols..."
              className="w-full px-3 py-2.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                Category
              </label>
              <select
                value={type}
                onChange={(e) => setType(parseInt(e.target.value))}
                className="w-full px-3 py-2.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              >
                {Object.entries(TOUR_TYPE_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                Difficulty Level
              </label>
              <select
                value={difficultyLevel}
                onChange={(e) => setDifficultyLevel(parseInt(e.target.value))}
                className="w-full px-3 py-2.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              >
                {Object.entries(DIFFICULTY_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                Duration (Days)
              </label>
              <input
                type="number"
                min={1}
                max={60}
                required
                value={durationDays}
                onChange={(e) => setDurationDays(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full px-3 py-2.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm font-mono text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                Country
              </label>
              <input
                type="text"
                required
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="Georgia"
                className="w-full px-3 py-2.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                Region / District (Optional)
              </label>
              <input
                type="text"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                placeholder="e.g. Kazbegi, Stepantsminda"
                className="w-full px-3 py-2.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                Price Per Person
              </label>
              <input
                type="number"
                min={0}
                required
                value={pricePerPerson}
                onChange={(e) => setPricePerPerson(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full px-3 py-2.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm font-mono text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                Currency
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-3 py-2.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              >
                <option value="USD">USD ($)</option>
                <option value="GEL">GEL (₾)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                Max Capacity (Guests)
              </label>
              <input
                type="number"
                min={1}
                max={100}
                required
                value={maxParticipants}
                onChange={(e) => setMaxParticipants(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full px-3 py-2.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm font-mono text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              />
            </div>
          </div>
        </div>

        {/* Dynamic Route Points & Map Section (only for hiking/trekking/climbing) */}
        {type !== TourType.Food && type !== TourType.Cinema && (
          <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100 dark:border-stone-800">
              <div>
                <h2 className="font-display font-semibold text-lg text-stone-900 dark:text-stone-100">
                  Dynamic Route Points
                </h2>
                <p className="text-xs text-stone-500">
                  Define geographic coordinates for OpenTopoMap topographic trail rendering.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddRoutePoint}
                className="px-3 py-1.5 text-xs font-semibold bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 rounded-lg transition-colors flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Waypoint</span>
              </button>
            </div>

            {/* Waypoint Rows */}
            <div className="space-y-3">
              {routePoints.map((pt, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-12 gap-3 items-center p-3 bg-stone-50 dark:bg-stone-900/40 rounded-xl border border-stone-200/80 dark:border-stone-800"
                >
                  <div className="col-span-1 text-center font-mono text-xs font-bold text-[#E5590C]">
                    #{pt.sequenceOrder}
                  </div>

                  <div className="col-span-4">
                    <input
                      type="text"
                      value={pt.label || ''}
                      onChange={(e) => handleUpdateRoutePoint(idx, 'label', e.target.value)}
                      placeholder="Waypoint name / Landmark"
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-lg text-xs"
                    />
                  </div>

                  <div className="col-span-3">
                    <input
                      type="number"
                      step="0.0001"
                      value={pt.latitude}
                      onChange={(e) => handleUpdateRoutePoint(idx, 'latitude', e.target.value)}
                      placeholder="Latitude (-90..90)"
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-lg text-xs font-mono"
                    />
                  </div>

                  <div className="col-span-3">
                    <input
                      type="number"
                      step="0.0001"
                      value={pt.longitude}
                      onChange={(e) => handleUpdateRoutePoint(idx, 'longitude', e.target.value)}
                      placeholder="Longitude (-180..180)"
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-lg text-xs font-mono"
                    />
                  </div>

                  <div className="col-span-1 text-right">
                    <button
                      type="button"
                      onClick={() => handleRemoveRoutePoint(idx)}
                      className="p-1 text-stone-400 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Live Leaflet Map Preview */}
            {routePoints.length > 0 && (
              <div className="pt-2">
                <span className="text-xs font-semibold text-stone-600 dark:text-stone-400 block mb-2">
                  Live Topographic Trail Preview
                </span>
                <LeafletMap routePoints={routePoints} />
              </div>
            )}
          </div>
        )}

        {/* Submit Bar */}
        <div className="flex items-center justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => navigate('/operator/dashboard')}
            disabled={saving}
            className="px-5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 text-xs font-semibold hover:bg-stone-50 dark:hover:bg-stone-800"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs font-semibold transition-colors flex items-center gap-2 shadow-xs disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : isEdit ? 'Update Experience' : 'Save as Draft'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
