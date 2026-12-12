import { FormEvent, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  BellOff,
  Compass,
  Download,
  Droplets,
  LocateFixed,
  Search,
  Sun,
  Thermometer,
  Wind,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { AlertConfig, CityAirData, HealthGroup, PollutantKey } from '../types/air';
import {
  checkAqiThresholdExceeded,
  getAqiCategory,
  getHealthSeverityLevel,
  getWindDirectionKey,
} from '../utils/aqi';
import { exportCityReportPdf } from '../utils/pdfReport';
import { AqiGauge } from './AqiGauge';
import { ChartsSection } from './ChartsSection';

interface DashboardViewProps {
  city: CityAirData;
  allCities: CityAirData[];
  isLoading: boolean;
  statusMessage: string | null;
  onSearchCity: (query: string) => void;
  onSelectPresetCity: (city: CityAirData) => void;
  onDetectLocation: () => void;
  isDetecting: boolean;
  alertConfig: AlertConfig;
  onUpdateAlertConfig: (next: Partial<AlertConfig>) => void;
  onRequestBrowserNotifications: () => void;
  browserPermission: NotificationPermission | 'unsupported';
  t: TranslationBundle;
  theme: 'light' | 'dark';
}

const POLLUTANT_ORDER: Array<{ key: PollutantKey; maxRef: number }> = [
  { key: 'pm25', maxRef: 150 },
  { key: 'pm10', maxRef: 250 },
  { key: 'no2', maxRef: 200 },
  { key: 'so2', maxRef: 150 },
  { key: 'co', maxRef: 5000 },
  { key: 'o3', maxRef: 180 },
];

const HEALTH_GROUPS: HealthGroup[] = [
  'general',
  'children',
  'elderly',
  'respiratory',
  'athletes',
];

export function DashboardView({
  city,
  allCities,
  isLoading,
  statusMessage,
  onSearchCity,
  onSelectPresetCity,
  onDetectLocation,
  isDetecting,
  alertConfig,
  onUpdateAlertConfig,
  onRequestBrowserNotifications,
  browserPermission,
  t,
  theme,
}: DashboardViewProps) {
  const [searchInput, setSearchInput] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<HealthGroup>('general');
  const [alertDismissedFor, setAlertDismissedFor] = useState<string | null>(null);
  const [pdfFeedback, setPdfFeedback] = useState<string | null>(null);

  const category = getAqiCategory(city.aqi);
  const categoryInfo = t.aqi.categories[category.key];
  const severity = getHealthSeverityLevel(category.key);
  const windDir = getWindDirectionKey(city.weather.windDeg);

  const alertKey = `${city.id}-${alertConfig.threshold}-${city.aqi}`;
  const isThresholdExceeded = checkAqiThresholdExceeded(
    city.aqi,
    alertConfig.threshold,
    alertConfig.enabled
  );
  const showBanner = isThresholdExceeded && alertDismissedFor !== alertKey;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    onSearchCity(searchInput.trim());
  };

  const handleDownloadPdf = () => {
    exportCityReportPdf(city, t, { includeForecast: true, includeHealth: true });
    setPdfFeedback(t.reports.downloadSuccess);
    setTimeout(() => setPdfFeedback(null), 4000);
  };

  const updatedTimeStr = new Date(city.updatedAt).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="space-y-8">
      {/* Search & Quick Stations Toolbar */}
      <section aria-label={t.search.button} className="space-y-3">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <div className="relative flex-1">
            <label htmlFor="city-search-input" className="sr-only">
              {t.search.placeholder}
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="city-search-input"
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={t.search.placeholder}
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-[#1F302D] dark:bg-[#121E1C] dark:text-slate-100 dark:placeholder:text-slate-500"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="submit"
              disabled={isLoading}
              className="h-11 shrink-0 whitespace-nowrap rounded-xl bg-teal-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 disabled:opacity-60 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
            >
              {t.search.button}
            </button>

            <button
              type="button"
              onClick={onDetectLocation}
              disabled={isDetecting}
              className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-teal-600 disabled:opacity-60 dark:border-[#1F302D] dark:bg-[#121E1C] dark:text-slate-200 dark:hover:bg-[#192A27]"
            >
              <LocateFixed className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <span>{isDetecting ? t.search.detecting : t.search.detectLocation}</span>
            </button>
          </div>
        </form>

        {/* Quick-select cities + source metadata */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.search.quickCities}:
            </span>
            {allCities.slice(0, 6).map((preset) => {
              const active = preset.id === city.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectPresetCity(preset)}
                  className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950'
                      : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-[#1A2B28]'
                  }`}
                >
                  {preset.name}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>{city.dataSource === 'live' ? t.search.liveLabel : t.search.sampleLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {t.aqi.updatedAt} {updatedTimeStr}
            </span>
          </div>
        </div>

        {statusMessage && (
          <p role="status" className="text-xs font-medium text-amber-700 dark:text-amber-300">
            {statusMessage}
          </p>
        )}
      </section>

      {/* Active AQI Threshold Alert Banner */}
      {showBanner && (
        <div
          role="alert"
          className="flex flex-col justify-between gap-3 rounded-xl border border-red-300 bg-red-50 px-5 py-4 text-red-900 sm:flex-row sm:items-center dark:border-red-800/80 dark:bg-red-950/40 dark:text-red-100"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-semibold">
                {t.alerts.activeWarningTitle} — {city.name} (AQI {city.aqi} &gt; {alertConfig.threshold})
              </p>
              <p className="mt-0.5 text-xs text-red-800 dark:text-red-200">
                {t.alerts.activeWarningBody}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAlertDismissedFor(alertKey)}
            className="self-start whitespace-nowrap rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-800 hover:bg-red-100 sm:self-auto dark:border-red-700 dark:bg-red-900/40 dark:text-red-100 dark:hover:bg-red-900/60"
          >
            {t.alerts.dismiss}
          </button>
        </div>
      )}

      {/* Primary Focal Anchor: Live AQI Gauge + Weather & Daily Report */}
      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Left: Live AQI Gauge + Weather Strip */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-[#1F302D] dark:bg-[#121E1C] lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>{t.aqi.title}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {city.coordinates.lat.toFixed(2)}°, {city.coordinates.lon.toFixed(2)}°
                </span>
              </div>
              <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {city.name}, {city.country}
              </h1>
            </div>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-teal-600/30 bg-teal-50 px-3.5 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100 focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-teal-500/30 dark:bg-teal-950/50 dark:text-teal-200 dark:hover:bg-teal-900/60"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.reports.downloadPdf}</span>
            </button>
          </div>

          {pdfFeedback && (
            <p role="status" className="mt-2 text-xs font-medium text-teal-700 dark:text-teal-300">
              {pdfFeedback}
            </p>
          )}

          <div className="my-6 flex flex-col items-center gap-4">
            <AqiGauge
              aqi={city.aqi}
              categoryLabel={categoryInfo.label}
              scaleLabel={t.aqi.scaleLabel}
            />
            <p className="max-w-md text-center text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {categoryInfo.summary}
            </p>
          </div>

          {/* Local Weather Strip */}
          <div className="border-t border-slate-100 pt-5 dark:border-[#1F302D]">
            <div className="mb-3 flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>{t.weather.title}</span>
              <span>{city.weather.condition}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Thermometer className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                  <span>{t.weather.temperature}</span>
                </div>
                <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {city.weather.tempC}°C
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t.weather.feelsLike} {city.weather.feelsLikeC}°C
                </p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Droplets className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                  <span>{t.weather.humidity}</span>
                </div>
                <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {city.weather.humidity}%
                </p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Wind className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                  <span>{t.weather.windSpeed}</span>
                </div>
                <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {city.weather.windSpeedKmh} <span className="text-xs font-normal">km/h</span>
                </p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Compass className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                  <span>{t.weather.windDirection}</span>
                </div>
                <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {windDir} <span className="text-xs font-normal">({city.weather.windDeg}°)</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Daily AQI Report + Best Time Outside + Threshold Alert Settings */}
        <div className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-[#1F302D] dark:bg-[#121E1C] lg:col-span-5">
          {/* Daily AQI Report */}
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              {t.dailyReport.title}
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-4 border-b border-slate-100 pb-5 dark:border-[#1F302D]">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.dailyReport.average}</p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                  {city.dailySummary.averageAqi}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.dailyReport.peakAqi}</p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                  {city.dailySummary.peakAqi}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.dailyReport.peakHour}</p>
                <p className="mt-1 font-mono text-base font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                  {city.dailySummary.peakHour}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.dailyReport.mainPollutant}</p>
                <p className="mt-1 font-mono text-base font-semibold text-teal-700 dark:text-teal-300">
                  {t.pollutants.items[city.dailySummary.mainPollutant].name}
                </p>
              </div>
            </div>
          </div>

          {/* Best Time to Go Outside */}
          <div className="border-b border-slate-100 pb-5 dark:border-[#1F302D]">
            <div className="flex items-center gap-2">
              <Sun className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.dailyReport.bestTimeTitle}
              </h3>
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.dailyReport.bestTimeWindow}
                </p>
                <p className="mt-0.5 font-mono text-lg font-bold text-teal-700 tabular-nums dark:text-teal-300">
                  {city.bestTimeOutside.startLabel} – {city.bestTimeOutside.endLabel}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.dailyReport.expectedAqi}
                </p>
                <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {city.bestTimeOutside.avgAqi}
                </p>
              </div>
            </div>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {t.dailyReport.bestTimeNote}
            </p>
          </div>

          {/* AQI Notification Threshold Control */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {alertConfig.enabled ? (
                  <Bell className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                ) : (
                  <BellOff className="h-4 w-4 text-slate-400" aria-hidden="true" />
                )}
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t.alerts.title}
                </h3>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={alertConfig.enabled}
                  onChange={(e) => onUpdateAlertConfig({ enabled: e.target.checked })}
                  className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-600"
                />
                <span>{t.alerts.enableAlerts}</span>
              </label>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <label htmlFor="aqi-threshold-input" className="text-xs text-slate-600 dark:text-slate-400">
                {t.alerts.thresholdLabel}
              </label>
              <input
                id="aqi-threshold-input"
                type="number"
                min={10}
                max={500}
                step={5}
                value={alertConfig.threshold}
                onChange={(e) => {
                  const val = Math.max(10, Math.min(500, Number(e.target.value) || 50));
                  onUpdateAlertConfig({ threshold: val });
                }}
                className="h-9 w-24 rounded-lg border border-slate-200 bg-slate-50 px-2.5 font-mono text-sm font-semibold text-slate-900 tabular-nums focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-[#243835] dark:bg-[#0B1312] dark:text-slate-100"
              />

              <button
                type="button"
                onClick={onRequestBrowserNotifications}
                className="h-9 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-[#243835] dark:bg-[#0B1312] dark:text-slate-200 dark:hover:bg-[#192A27]"
              >
                {t.alerts.browserNotifications}:{' '}
                {browserPermission === 'granted'
                  ? t.alerts.browserSupported
                  : browserPermission === 'denied'
                    ? 'Blocked'
                    : 'Enable'}
              </button>
            </div>

            {!isThresholdExceeded && alertConfig.enabled && (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {t.alerts.withinLimit}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Pollutant Breakdown (6 pollutants with educational explanations) */}
      <section aria-labelledby="pollutants-heading" className="space-y-4">
        <div>
          <h2
            id="pollutants-heading"
            className="font-display text-xl font-bold text-slate-900 dark:text-white"
          >
            {t.pollutants.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t.pollutants.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {POLLUTANT_ORDER.map(({ key, maxRef }) => {
            const val = city.pollutants[key];
            const item = t.pollutants.items[key];
            const pct = Math.min(100, Math.max(4, Math.round((val / maxRef) * 100)));
            const isMain = city.mainPollutant === key;

            return (
              <article
                key={key}
                className={`rounded-xl border bg-white p-5 transition-colors dark:bg-[#121E1C] ${
                  isMain
                    ? 'border-teal-500/70 dark:border-teal-500/60'
                    : 'border-slate-200 dark:border-[#1F302D]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.fullName}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                      {val}
                    </span>
                    <span className="ml-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {t.pollutants.unitUg}
                    </span>
                  </div>
                </div>

                {/* Concentration bar */}
                <div
                  aria-hidden="true"
                  className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#0B1312]"
                >
                  <div
                    className="h-full rounded-full bg-teal-600 dark:bg-teal-400"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Personalized Health Advice */}
      <section
        aria-labelledby="health-heading"
        className="rounded-xl border border-slate-200 bg-white p-6 dark:border-[#1F302D] dark:bg-[#121E1C]"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2
              id="health-heading"
              className="font-display text-xl font-bold text-slate-900 dark:text-white"
            >
              {t.health.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.health.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.health.title}
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-[#0B1312]"
          >
            {HEALTH_GROUPS.map((group) => {
              const active = selectedGroup === group;
              return (
                <button
                  key={group}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(group)}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-white text-teal-700 shadow-sm dark:bg-[#1B2D2A] dark:text-teal-300'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {t.health.groups[group]}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          className="mt-5 rounded-lg border border-slate-200/80 bg-[#F6F9F8] p-4 dark:border-[#1F302D] dark:bg-[#0B1312]"
        >
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{t.health.groups[selectedGroup]}</span>
            <span aria-hidden="true">·</span>
            <span className={category.textClass}>{categoryInfo.label}</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed font-medium text-slate-800 dark:text-slate-100">
            {t.health.advice[selectedGroup][severity]}
          </p>
        </div>
      </section>

      {/* Forecast (24-72h) & Historical Trend (7d/30d) Charts */}
      <ChartsSection city={city} t={t} theme={theme} />
    </div>
  );
}
