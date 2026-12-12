import { useState } from 'react';
import { Download, FileText } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { CityAirData } from '../types/air';
import { getAqiCategory, getHealthSeverityLevel, getWindDirectionKey } from '../utils/aqi';
import { exportCityReportPdf } from '../utils/pdfReport';
import { ChartsSection } from './ChartsSection';

interface ReportsViewProps {
  city: CityAirData;
  t: TranslationBundle;
  theme: 'light' | 'dark';
}

export function ReportsView({ city, t, theme }: ReportsViewProps) {
  const [includeForecast, setIncludeForecast] = useState(true);
  const [includeHealth, setIncludeHealth] = useState(true);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const category = getAqiCategory(city.aqi);
  const severity = getHealthSeverityLevel(category.key);
  const windDir = getWindDirectionKey(city.weather.windDeg);
  const dateStr = new Date().toLocaleDateString(undefined, { dateStyle: 'long' });

  const handleExport = () => {
    exportCityReportPdf(city, t, { includeForecast, includeHealth });
    setDownloadNotice(t.reports.downloadSuccess);
    setTimeout(() => setDownloadNotice(null), 4000);
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {t.reports.title}
          </h1>
          <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            {t.reports.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleExport}
          className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-teal-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>{t.reports.downloadPdf}</span>
        </button>
      </header>

      {downloadNotice && (
        <p role="status" className="text-sm font-medium text-teal-700 dark:text-teal-300">
          {downloadNotice}
        </p>
      )}

      {/* Export Options + Formatted Report Preview */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-[#1F302D] dark:bg-[#121E1C]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-[#1F302D]">
          <div className="flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              {t.reports.previewTitle}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-700 dark:text-slate-300">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={includeForecast}
                onChange={(e) => setIncludeForecast(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-teal-600"
              />
              <span>{t.reports.includeForecast}</span>
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={includeHealth}
                onChange={(e) => setIncludeHealth(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-teal-600"
              />
              <span>{t.reports.includeHealth}</span>
            </label>
          </div>
        </div>

        <div className="mt-6 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.reports.cityReportFor}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {city.name}, {city.country}
              </h3>
            </div>
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {t.reports.generatedOn}: {dateStr}
            </p>
          </div>

          {/* Key Summary Metrics */}
          <div className="grid grid-cols-2 gap-4 border-y border-slate-100 py-5 sm:grid-cols-4 dark:border-[#1F302D]">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.aqi.title}</p>
              <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                {city.aqi}
              </p>
              <p className={`text-xs font-semibold ${category.textClass}`}>
                {t.aqi.categories[category.key].label}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.dailyReport.average}</p>
              <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                {city.dailySummary.averageAqi}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.dailyReport.peakHour}: {city.dailySummary.peakHour}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.weather.temperature}</p>
              <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                {city.weather.tempC}°C
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.weather.humidity}: {city.weather.humidity}%
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.weather.windSpeed}</p>
              <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                {city.weather.windSpeedKmh} <span className="text-xs font-normal">km/h</span>
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.weather.windDirection}: {windDir}
              </p>
            </div>
          </div>

          {/* Pollutants Table */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {(['pm25', 'pm10', 'no2', 'so2', 'co', 'o3'] as const).map((key) => (
              <div
                key={key}
                className="rounded-lg border border-slate-200/80 bg-[#F6F9F8] px-3.5 py-3 dark:border-[#1F302D] dark:bg-[#0B1312]"
              >
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {t.pollutants.items[key].name}
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-white">
                  {city.pollutants[key]}
                </p>
                <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  {t.pollutants.unitUg}
                </p>
              </div>
            ))}
          </div>

          {includeForecast && (
            <div className="rounded-lg border border-slate-200/80 bg-[#F6F9F8] p-4 dark:border-[#1F302D] dark:bg-[#0B1312]">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.dailyReport.bestTimeTitle}
              </p>
              <p className="mt-1 font-mono text-sm font-bold text-teal-700 tabular-nums dark:text-teal-300">
                {city.bestTimeOutside.startLabel} – {city.bestTimeOutside.endLabel} ({t.dailyReport.expectedAqi}: {city.bestTimeOutside.avgAqi})
              </p>
            </div>
          )}

          {includeHealth && (
            <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              <p className="font-semibold text-slate-900 dark:text-slate-100">{t.health.title}</p>
              <p>{t.health.advice.general[severity]}</p>
              <p className="text-slate-500 dark:text-slate-400">
                {t.health.groups.respiratory}: {t.health.advice.respiratory[severity]}
              </p>
            </div>
          )}
        </div>
      </section>

      <ChartsSection city={city} t={t} theme={theme} />
    </div>
  );
}
