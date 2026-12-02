import React, { useState, useEffect } from 'react';
import {
  Sun,
  Moon,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  Snowflake,
  CloudLightning,
  Wind,
} from 'lucide-react';

// Stepantsminda (Kazbegi) coordinates
const LAT = 42.6577;
const LON = 44.6452;

function iconFor(code: number, isDay: boolean) {
  if (code === 0) return isDay ? Sun : Moon;
  if (code <= 2) return CloudSun;
  if (code === 3) return Cloud;
  if (code === 45 || code === 48) return CloudFog;
  if (code <= 57) return CloudDrizzle;
  if (code <= 67 || (code >= 80 && code <= 82)) return CloudRain;
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return Snowflake;
  if (code >= 95) return CloudLightning;
  return Cloud;
}

export const WeatherPill: React.FC = () => {
  const [temp, setTemp] = useState<number | null>(null);
  const [code, setCode] = useState<number>(3);
  const [isDay, setIsDay] = useState<boolean>(true);
  const [wind, setWind] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,weather_code,is_day,wind_speed_10m&timezone=Asia%2FTbilisi`
        );
        if (!res.ok) return;
        const json = await res.json();
        if (cancelled || !json?.current) return;
        setTemp(Math.round(json.current.temperature_2m));
        setCode(json.current.weather_code ?? 3);
        setIsDay((json.current.is_day ?? 1) === 1);
        setWind(Math.round(json.current.wind_speed_10m));
        setReady(true);
      } catch {
        // Offline — pill stays hidden
      }
    }
    load();
    const id = setInterval(load, 10 * 60 * 1000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  if (!ready || temp === null) return null;

  const Icon = iconFor(code, isDay);

  return (
    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white text-xs font-semibold shadow-sm w-fit">
      <span className="relative flex w-2 h-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
      </span>
      <Icon className="w-3.5 h-3.5 text-amber-300" />
      <span>Stepantsminda · {temp}°C</span>
      {wind !== null && (
        <span className="flex items-center gap-1 text-white/70 font-normal">
          <Wind className="w-3 h-3" />
          {wind} km/h
        </span>
      )}
    </div>
  );
};
