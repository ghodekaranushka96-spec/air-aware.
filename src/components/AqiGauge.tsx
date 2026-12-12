import { getAqiCategory } from '../utils/aqi';

interface AqiGaugeProps {
  aqi: number;
  categoryLabel: string;
  scaleLabel: string;
}

/**
 * Semicircular SVG AQI Gauge calibrated from 0 to 500 across the 6 color bands.
 */
export function AqiGauge({ aqi, categoryLabel, scaleLabel }: AqiGaugeProps) {
  const category = getAqiCategory(aqi);
  const clamped = Math.max(0, Math.min(500, aqi));
  // Map 0..500 onto 180deg arc
  const ratio = clamped / 500;
  const radius = 92;
  const cx = 120;
  const cy = 112;
  const circumference = Math.PI * radius;
  const dashOffset = circumference * (1 - ratio);

  // Needle position along top semicircle (PI down to 0)
  const angleRad = Math.PI * (1 - ratio);
  const nx = cx + radius * Math.cos(angleRad);
  const ny = cy - radius * Math.sin(angleRad);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-[260px]">
        <svg
          viewBox="0 0 240 132"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label={`AQI ${aqi}, ${categoryLabel}`}
        >
          {/* Background track */}
          <path
            d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="16"
            strokeLinecap="round"
            className="text-slate-200 dark:text-[#1F302D]"
          />

          {/* Active AQI arc */}
          <path
            d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
            fill="none"
            stroke={category.colorHex}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-dashoffset 450ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          />

          {/* Indicator marker dot on arc */}
          <circle
            cx={nx}
            cy={ny}
            r="6"
            fill="#ffffff"
            stroke={category.colorHex}
            strokeWidth="3"
          />

          {/* Scale endpoints */}
          <text
            x={cx - radius}
            y={cy + 20}
            textAnchor="middle"
            className="fill-slate-400 font-mono text-[10px] dark:fill-slate-500"
          >
            0
          </text>
          <text
            x={cx + radius}
            y={cy + 20}
            textAnchor="middle"
            className="fill-slate-400 font-mono text-[10px] dark:fill-slate-500"
          >
            500
          </text>
        </svg>

        {/* Centered numeric readout */}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 flex flex-col items-center">
          <span className="font-mono text-5xl font-bold tracking-tight text-slate-900 tabular-nums dark:text-white">
            {aqi}
          </span>
          <span className="mt-1 text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
            AQI
          </span>
        </div>
      </div>

      {/* Explicit non-hue-only category badge */}
      <div
        className={`mt-2 inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold ${category.badgeBgClass} ${category.textClass}`}
      >
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: category.colorHex }}
        />
        <span>{categoryLabel}</span>
      </div>
      <span className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
        {scaleLabel}
      </span>
    </div>
  );
}
