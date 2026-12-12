import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { TranslationBundle } from '../i18n/translations';
import type { CityAirData } from '../types/air';
import { getAqiCategory } from '../utils/aqi';

interface CompareViewProps {
  cities: CityAirData[];
  t: TranslationBundle;
  theme: 'light' | 'dark';
}

export function CompareView({ cities, t, theme }: CompareViewProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    cities.slice(0, 3).map((c) => c.id)
  );
  const [limitNotice, setLimitNotice] = useState<string | null>(null);

  const selectedCities = cities.filter((c) => selectedIds.includes(c.id));

  const toggleCity = (id: string) => {
    setLimitNotice(null);
    if (selectedIds.includes(id)) {
      if (selectedIds.length <= 2) {
        setLimitNotice(t.compare.minWarning);
        return;
      }
      setSelectedIds((prev) => prev.filter((item) => item !== id));
    } else {
      if (selectedIds.length >= 4) {
        setLimitNotice(t.compare.maxWarning);
        return;
      }
      setSelectedIds((prev) => [...prev, id]);
    }
  };

  const chartData = selectedCities.map((c) => ({
    name: c.name,
    AQI: c.aqi,
    'PM2.5': c.pollutants.pm25,
    PM10: c.pollutants.pm10,
  }));

  const gridStroke = theme === 'dark' ? '#1F302D' : '#E2E8F0';
  const tickFill = theme === 'dark' ? '#94A3B8' : '#64748B';
  const tooltipBg = theme === 'dark' ? '#121E1C' : '#FFFFFF';
  const tooltipBorder = theme === 'dark' ? '#243835' : '#CBD5E1';

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {t.compare.title}
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          {t.compare.subtitle}
        </p>
      </header>

      {/* City Selector Grid */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F302D] dark:bg-[#121E1C]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            {t.compare.selectHint}
          </p>
          <span className="font-mono text-xs font-semibold text-teal-700 tabular-nums dark:text-teal-300">
            {selectedIds.length}/4 {t.compare.selectedCount}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {cities.map((c) => {
            const isSelected = selectedIds.includes(c.id);
            const cat = getAqiCategory(c.aqi);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => toggleCity(c.id)}
                aria-pressed={isSelected}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-teal-600 bg-teal-600 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-[#243835] dark:bg-[#0B1312] dark:text-slate-200 dark:hover:bg-[#192A27]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: isSelected ? '#ffffff' : cat.colorHex }}
                />
                <span>{c.name}</span>
                <span className="font-mono tabular-nums opacity-80">{c.aqi}</span>
              </button>
            );
          })}
        </div>

        {limitNotice && (
          <p role="status" className="mt-3 text-xs font-medium text-amber-700 dark:text-amber-300">
            {limitNotice}
          </p>
        )}
      </section>

      {/* Side-by-side Bar Chart */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F302D] dark:bg-[#121E1C]">
        <h2 className="mb-4 font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
          {t.compare.chartTitle}
        </h2>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: tickFill, fontSize: 12 }}
                tickLine={false}
                axisLine={{ stroke: gridStroke }}
              />
              <YAxis
                tick={{ fill: tickFill, fontSize: 11 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: tooltipBg,
                  borderColor: tooltipBorder,
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
              <Bar dataKey="AQI" fill="#0D9488" radius={[4, 4, 0, 0]} />
              <Bar dataKey="PM2.5" fill="#0284C7" radius={[4, 4, 0, 0]} />
              <Bar dataKey="PM10" fill="#64748B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Comparison Data Table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-[#1F302D] dark:bg-[#121E1C]">
        <div className="border-b border-slate-200 px-5 py-4 dark:border-[#1F302D]">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            {t.compare.tableTitle}
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-[#1F302D] dark:bg-[#0B1312] dark:text-slate-400">
                <th className="px-5 py-3">{t.compare.cityCol}</th>
                <th className="px-4 py-3 text-right">{t.compare.aqiCol}</th>
                <th className="px-4 py-3">{t.compare.categoryCol}</th>
                <th className="px-4 py-3">{t.compare.mainCol}</th>
                <th className="px-4 py-3 text-right">PM2.5</th>
                <th className="px-4 py-3 text-right">PM10</th>
                <th className="px-4 py-3 text-right">NO2</th>
                <th className="px-5 py-3 text-right">{t.compare.tempCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1F302D]">
              {selectedCities.map((c) => {
                const cat = getAqiCategory(c.aqi);
                return (
                  <tr
                    key={c.id}
                    className="transition-colors hover:bg-slate-50/70 dark:hover:bg-[#162623]"
                  >
                    <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-slate-100">
                      {c.name}, {c.country}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-bold text-slate-900 tabular-nums dark:text-white">
                      {c.aqi}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-semibold ${cat.textClass}`}>
                        {t.aqi.categories[cat.key].label}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold text-teal-700 dark:text-teal-300">
                      {t.pollutants.items[c.mainPollutant].name}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-slate-700 tabular-nums dark:text-slate-300">
                      {c.pollutants.pm25}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-slate-700 tabular-nums dark:text-slate-300">
                      {c.pollutants.pm10}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-slate-700 tabular-nums dark:text-slate-300">
                      {c.pollutants.no2}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-slate-700 tabular-nums dark:text-slate-300">
                      {c.weather.tempC}°C / {c.weather.humidity}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
