import { useState } from 'react';
import {
  Area,
  AreaChart,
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

interface ChartsSectionProps {
  city: CityAirData;
  t: TranslationBundle;
  theme: 'light' | 'dark';
}

export function ChartsSection({ city, t, theme }: ChartsSectionProps) {
  const [forecastWindow, setForecastWindow] = useState<24 | 48 | 72>(48);
  const [historyWindow, setHistoryWindow] = useState<7 | 30>(7);

  // forecast72h uses 3-hour steps (8 points = 24h, 16 = 48h, 24 = 72h)
  const forecastSlice = city.forecast72h.slice(
    0,
    forecastWindow === 24 ? 8 : forecastWindow === 48 ? 16 : 24
  );

  const historySlice = city.history30d.slice(-historyWindow);

  const gridStroke = theme === 'dark' ? '#1F302D' : '#E2E8F0';
  const tickFill = theme === 'dark' ? '#94A3B8' : '#64748B';
  const tooltipBg = theme === 'dark' ? '#121E1C' : '#FFFFFF';
  const tooltipBorder = theme === 'dark' ? '#243835' : '#CBD5E1';
  const category = getAqiCategory(city.aqi);

  return (
    <section className="grid grid-cols-1 gap-6 lg:grid-cols-2" aria-label={t.charts.forecastTitle}>
      {/* 24-72h Forecast Chart */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F302D] dark:bg-[#121E1C]">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              {t.charts.forecastTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t.charts.forecastSubtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label={t.charts.forecastTitle}
            className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-[#0B1312]"
          >
            {([
              { val: 24, label: t.charts.hours24 },
              { val: 48, label: t.charts.hours48 },
              { val: 72, label: t.charts.hours72 },
            ] as const).map((opt) => (
              <button
                key={opt.val}
                type="button"
                onClick={() => setForecastWindow(opt.val)}
                aria-pressed={forecastWindow === opt.val}
                className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  forecastWindow === opt.val
                    ? 'bg-white text-teal-700 shadow-sm dark:bg-[#1B2D2A] dark:text-teal-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastSlice} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="aqiForecastGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0D9488" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#0D9488" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fill: tickFill, fontSize: 11 }}
                tickLine={false}
                axisLine={{ stroke: gridStroke }}
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{ fill: tickFill, fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                width={42}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: tooltipBg,
                  borderColor: tooltipBorder,
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
                formatter={(value: unknown) => [String(value), t.charts.aqiLabel]}
              />
              <Area
                type="monotone"
                dataKey="aqi"
                stroke="#0D9488"
                strokeWidth={2.5}
                fill="url(#aqiForecastGrad)"
                activeDot={{ r: 5, fill: category.colorHex }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 7-day / 30-day Historical Trend Chart */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F302D] dark:bg-[#121E1C]">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              {t.charts.historyTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t.charts.historySubtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label={t.charts.historyTitle}
            className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-[#0B1312]"
          >
            {([
              { val: 7, label: t.charts.days7 },
              { val: 30, label: t.charts.days30 },
            ] as const).map((opt) => (
              <button
                key={opt.val}
                type="button"
                onClick={() => setHistoryWindow(opt.val)}
                aria-pressed={historyWindow === opt.val}
                className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  historyWindow === opt.val
                    ? 'bg-white text-teal-700 shadow-sm dark:bg-[#1B2D2A] dark:text-teal-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={historySlice} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
              <XAxis
                dataKey="dateLabel"
                tick={{ fill: tickFill, fontSize: 11 }}
                tickLine={false}
                axisLine={{ stroke: gridStroke }}
                interval={historyWindow === 30 ? 4 : 0}
              />
              <YAxis
                tick={{ fill: tickFill, fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                width={42}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: tooltipBg,
                  borderColor: tooltipBorder,
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '6px' }} />
              <Bar
                dataKey="avgAqi"
                name={t.charts.avgAqiLabel}
                fill="#0D9488"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="maxAqi"
                name={t.charts.maxAqiLabel}
                fill="#94A3B8"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
