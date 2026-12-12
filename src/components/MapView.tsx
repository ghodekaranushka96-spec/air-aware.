import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { ArrowRight, MapPin } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { CityAirData } from '../types/air';
import { AQI_CATEGORIES, getAqiCategory } from '../utils/aqi';

interface MapViewProps {
  cities: CityAirData[];
  activeCity: CityAirData;
  onSelectDashboardCity: (city: CityAirData) => void;
  t: TranslationBundle;
}

export function MapView({
  cities,
  activeCity,
  onSelectDashboardCity,
  t,
}: MapViewProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [inspectedCity, setInspectedCity] = useState<CityAirData>(activeCity);

  // Merge activeCity into station list if it's a custom searched city not in presets
  const stationList = cities.some((c) => c.id === activeCity.id)
    ? cities
    : [activeCity, ...cities];

  useEffect(() => {
    if (!mapContainerRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [activeCity.coordinates.lat, activeCity.coordinates.lon],
      zoom: 4,
      scrollWheelZoom: true,
    });
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    stationList.forEach((station) => {
      const cat = getAqiCategory(station.aqi);
      const marker = L.circleMarker([station.coordinates.lat, station.coordinates.lon], {
        radius: station.id === activeCity.id ? 13 : 10,
        color: '#ffffff',
        weight: 2,
        fillColor: cat.colorHex,
        fillOpacity: 0.9,
      }).addTo(map);

      marker.bindPopup(
        `<div style="font-family: sans-serif; min-width: 140px;">
          <strong style="font-size: 13px;">${station.name}, ${station.country}</strong><br/>
          <span style="font-size: 12px;">AQI: <strong>${station.aqi}</strong></span><br/>
          <span style="font-size: 11px;">PM2.5: ${station.pollutants.pm25} µg/m³</span>
        </div>`
      );

      marker.on('click', () => {
        setInspectedCity(station);
      });
    });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [activeCity.id, stationList.length]);

  const handleFocusStation = (station: CityAirData) => {
    setInspectedCity(station);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([station.coordinates.lat, station.coordinates.lon], 6, {
        animate: true,
      });
    }
  };

  const inspectedCat = getAqiCategory(inspectedCity.aqi);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {t.map.title}
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          {t.map.subtitle}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Interactive Leaflet Map Canvas */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-[#1F302D] dark:bg-[#121E1C] lg:col-span-8">
          <div
            ref={mapContainerRef}
            data-testid="aqi-leaflet-map"
            aria-label={t.map.title}
            className="h-[440px] w-full bg-slate-100 dark:bg-[#0B1312]"
          />

          {/* Color Scale Legend */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 px-5 py-3.5 text-xs dark:border-[#1F302D]">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {t.map.legendTitle}:
            </span>
            {AQI_CATEGORIES.map((cat) => (
              <div key={cat.key} className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: cat.colorHex }}
                />
                <span>{t.aqi.categories[cat.key].label}</span>
                <span className="font-mono text-[11px] text-slate-400">({cat.rangeLabel})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Station Inspector & Station Quick-Jump */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-[#1F302D] dark:bg-[#121E1C]">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{t.map.inspectCity}</span>
              {inspectedCity.id === activeCity.id && (
                <span className="font-semibold text-teal-700 dark:text-teal-300">
                  {t.map.activeBadge}
                </span>
              )}
            </div>

            <div className="mt-2 flex items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {inspectedCity.name}, {inspectedCity.country}
              </h2>
              <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                {inspectedCity.aqi}
              </span>
            </div>

            <p className={`mt-1 text-xs font-semibold ${inspectedCat.textClass}`}>
              {t.aqi.categories[inspectedCat.key].label}
            </p>

            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-xs dark:border-[#1F302D]">
              <div>
                <p className="text-slate-500 dark:text-slate-400">PM2.5</p>
                <p className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {inspectedCity.pollutants.pm25}
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">PM10</p>
                <p className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {inspectedCity.pollutants.pm10}
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{t.weather.temperature}</p>
                <p className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {inspectedCity.weather.tempC}°C
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectDashboardCity(inspectedCity)}
              className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-teal-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
            >
              <span>{t.map.setActiveCity}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-[#1F302D] dark:bg-[#121E1C]">
            <h3 className="mb-3 font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.map.stationListTitle}
            </h3>
            <div className="max-h-56 space-y-1 overflow-y-auto pr-1">
              {stationList.map((station) => {
                const stCat = getAqiCategory(station.aqi);
                const selected = station.id === inspectedCity.id;
                return (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => handleFocusStation(station)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                      selected
                        ? 'bg-teal-50 font-semibold text-teal-800 dark:bg-teal-950/50 dark:text-teal-200'
                        : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-[#182926]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: stCat.colorHex }} aria-hidden="true" />
                      <span>{station.name}</span>
                    </span>
                    <span className="font-mono font-semibold tabular-nums">{station.aqi}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
