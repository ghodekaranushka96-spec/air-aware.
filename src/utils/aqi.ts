import type {
  AQICategoryInfo,
  AQICategoryKey,
  BestTimeWindow,
  DailySummary,
  HourlyPoint,
  PollutantKey,
  Pollutants,
} from '../types/air';

interface Breakpoint {
  cLow: number;
  cHigh: number;
  iLow: number;
  iHigh: number;
}

const PM25_BREAKPOINTS: Breakpoint[] = [
  { cLow: 0, cHigh: 12.0, iLow: 0, iHigh: 50 },
  { cLow: 12.1, cHigh: 35.4, iLow: 51, iHigh: 100 },
  { cLow: 35.5, cHigh: 55.4, iLow: 101, iHigh: 150 },
  { cLow: 55.5, cHigh: 150.4, iLow: 151, iHigh: 200 },
  { cLow: 150.5, cHigh: 250.4, iLow: 201, iHigh: 300 },
  { cLow: 250.5, cHigh: 500.4, iLow: 301, iHigh: 500 },
];

const PM10_BREAKPOINTS: Breakpoint[] = [
  { cLow: 0, cHigh: 54, iLow: 0, iHigh: 50 },
  { cLow: 55, cHigh: 154, iLow: 51, iHigh: 100 },
  { cLow: 155, cHigh: 254, iLow: 101, iHigh: 150 },
  { cLow: 255, cHigh: 354, iLow: 151, iHigh: 200 },
  { cLow: 355, cHigh: 424, iLow: 201, iHigh: 300 },
  { cLow: 425, cHigh: 604, iLow: 301, iHigh: 500 },
];

// O3 8-hr breakpoints approximated in µg/m³ (1 ppb ≈ 1.96 µg/m³)
const O3_BREAKPOINTS: Breakpoint[] = [
  { cLow: 0, cHigh: 106, iLow: 0, iHigh: 50 },
  { cLow: 107, cHigh: 138, iLow: 51, iHigh: 100 },
  { cLow: 139, cHigh: 167, iLow: 101, iHigh: 150 },
  { cLow: 168, cHigh: 206, iLow: 151, iHigh: 200 },
  { cLow: 207, cHigh: 392, iLow: 201, iHigh: 300 },
  { cLow: 393, cHigh: 600, iLow: 301, iHigh: 500 },
];

// NO2 1-hr breakpoints approximated in µg/m³ (1 ppb ≈ 1.88 µg/m³)
const NO2_BREAKPOINTS: Breakpoint[] = [
  { cLow: 0, cHigh: 100, iLow: 0, iHigh: 50 },
  { cLow: 101, cHigh: 188, iLow: 51, iHigh: 100 },
  { cLow: 189, cHigh: 677, iLow: 101, iHigh: 150 },
  { cLow: 678, cHigh: 1220, iLow: 151, iHigh: 200 },
  { cLow: 1221, cHigh: 2348, iLow: 201, iHigh: 300 },
  { cLow: 2349, cHigh: 3852, iLow: 301, iHigh: 500 },
];

// SO2 1-hr breakpoints approximated in µg/m³ (1 ppb ≈ 2.62 µg/m³)
const SO2_BREAKPOINTS: Breakpoint[] = [
  { cLow: 0, cHigh: 92, iLow: 0, iHigh: 50 },
  { cLow: 93, cHigh: 197, iLow: 51, iHigh: 100 },
  { cLow: 198, cHigh: 485, iLow: 101, iHigh: 150 },
  { cLow: 486, cHigh: 797, iLow: 151, iHigh: 200 },
  { cLow: 798, cHigh: 1582, iLow: 201, iHigh: 300 },
  { cLow: 1583, cHigh: 2630, iLow: 301, iHigh: 500 },
];

// CO 8-hr breakpoints approximated in µg/m³ (1 ppm ≈ 1145 µg/m³)
const CO_BREAKPOINTS: Breakpoint[] = [
  { cLow: 0, cHigh: 5038, iLow: 0, iHigh: 50 },
  { cLow: 5039, cHigh: 10763, iLow: 51, iHigh: 100 },
  { cLow: 10764, cHigh: 14198, iLow: 101, iHigh: 150 },
  { cLow: 14199, cHigh: 17633, iLow: 151, iHigh: 200 },
  { cLow: 17634, cHigh: 34808, iLow: 201, iHigh: 300 },
  { cLow: 34809, cHigh: 57708, iLow: 301, iHigh: 500 },
];

function computeSubIndex(concentration: number, breakpoints: Breakpoint[]): number {
  const safeValue = Math.max(0, concentration);
  for (const bp of breakpoints) {
    if (safeValue <= bp.cHigh) {
      const ratio = (safeValue - bp.cLow) / Math.max(0.0001, bp.cHigh - bp.cLow);
      return Math.round(ratio * (bp.iHigh - bp.iLow) + bp.iLow);
    }
  }
  return 500;
}

/**
 * Computes US-EPA style AQI (0-500) and identifies the dominant pollutant
 * from raw µg/m³ concentrations.
 */
export function calculateUsAqiFromPollutants(pollutants: Pollutants): {
  aqi: number;
  mainPollutant: PollutantKey;
} {
  const subIndices: Record<PollutantKey, number> = {
    pm25: computeSubIndex(Math.round(pollutants.pm25 * 10) / 10, PM25_BREAKPOINTS),
    pm10: computeSubIndex(Math.round(pollutants.pm10), PM10_BREAKPOINTS),
    o3: computeSubIndex(Math.round(pollutants.o3), O3_BREAKPOINTS),
    no2: computeSubIndex(Math.round(pollutants.no2), NO2_BREAKPOINTS),
    so2: computeSubIndex(Math.round(pollutants.so2), SO2_BREAKPOINTS),
    co: computeSubIndex(Math.round(pollutants.co), CO_BREAKPOINTS),
  };

  let maxKey: PollutantKey = 'pm25';
  let maxAqi = -1;

  (Object.keys(subIndices) as PollutantKey[]).forEach((key) => {
    if (subIndices[key] > maxAqi) {
      maxAqi = subIndices[key];
      maxKey = key;
    }
  });

  return {
    aqi: Math.min(500, Math.max(0, maxAqi)),
    mainPollutant: maxKey,
  };
}

export const AQI_CATEGORIES: AQICategoryInfo[] = [
  {
    key: 'good',
    min: 0,
    max: 50,
    colorHex: '#16A34A',
    badgeBgClass: 'bg-green-50 dark:bg-green-950/50 border-green-200 dark:border-green-800',
    textClass: 'text-green-700 dark:text-green-400',
    ringClass: 'stroke-green-600',
    rangeLabel: '0–50',
  },
  {
    key: 'moderate',
    min: 51,
    max: 100,
    colorHex: '#CA8A04',
    badgeBgClass: 'bg-yellow-50 dark:bg-yellow-950/40 border-yellow-300 dark:border-yellow-700',
    textClass: 'text-yellow-700 dark:text-yellow-300',
    ringClass: 'stroke-yellow-500',
    rangeLabel: '51–100',
  },
  {
    key: 'sensitive',
    min: 101,
    max: 150,
    colorHex: '#EA580C',
    badgeBgClass: 'bg-orange-50 dark:bg-orange-950/40 border-orange-200 dark:border-orange-800',
    textClass: 'text-orange-700 dark:text-orange-400',
    ringClass: 'stroke-orange-600',
    rangeLabel: '101–150',
  },
  {
    key: 'unhealthy',
    min: 151,
    max: 200,
    colorHex: '#DC2626',
    badgeBgClass: 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800',
    textClass: 'text-red-700 dark:text-red-400',
    ringClass: 'stroke-red-600',
    rangeLabel: '151–200',
  },
  {
    key: 'veryUnhealthy',
    min: 201,
    max: 300,
    colorHex: '#9333EA',
    badgeBgClass: 'bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800',
    textClass: 'text-purple-700 dark:text-purple-400',
    ringClass: 'stroke-purple-600',
    rangeLabel: '201–300',
  },
  {
    key: 'hazardous',
    min: 301,
    max: 500,
    colorHex: '#881337',
    badgeBgClass: 'bg-rose-100 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800',
    textClass: 'text-rose-900 dark:text-rose-300',
    ringClass: 'stroke-rose-900',
    rangeLabel: '301+',
  },
];

export function getAqiCategory(aqi: number): AQICategoryInfo {
  const clamped = Math.max(0, Math.round(aqi));
  for (const cat of AQI_CATEGORIES) {
    if (clamped <= cat.max) {
      return cat;
    }
  }
  return AQI_CATEGORIES[AQI_CATEGORIES.length - 1];
}

export function getWindDirectionKey(deg: number): 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW' {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'] as const;
  const normalized = ((deg % 360) + 360) % 360;
  const index = Math.round(normalized / 45) % 8;
  return dirs[index];
}

export function computeDailySummary(
  hourlyPoints: HourlyPoint[],
  currentPollutants: Pollutants
): DailySummary {
  const { mainPollutant, aqi: currentAqi } = calculateUsAqiFromPollutants(currentPollutants);
  if (hourlyPoints.length === 0) {
    return {
      averageAqi: currentAqi,
      peakAqi: currentAqi,
      minAqi: currentAqi,
      peakHour: '12:00',
      mainPollutant,
    };
  }

  const slice = hourlyPoints.slice(0, 24);
  let sum = 0;
  let peak = slice[0];
  let minAqi = slice[0].aqi;

  for (const pt of slice) {
    sum += pt.aqi;
    if (pt.aqi > peak.aqi) {
      peak = pt;
    }
    if (pt.aqi < minAqi) {
      minAqi = pt.aqi;
    }
  }

  return {
    averageAqi: Math.round(sum / slice.length),
    peakAqi: peak.aqi,
    minAqi,
    peakHour: peak.label,
    mainPollutant,
  };
}

/**
 * Evaluates a 24-hour forecast slice to recommend the lowest-pollution
 * consecutive 3-hour window for outdoor activity.
 */
export function computeBestTimeOutside(hourlyForecast: HourlyPoint[]): BestTimeWindow {
  const next24 = hourlyForecast.slice(0, 24);
  if (next24.length < 3) {
    const fallbackAqi = next24[0]?.aqi ?? 50;
    return {
      startLabel: next24[0]?.label ?? '06:00',
      endLabel: next24[next24.length - 1]?.label ?? '09:00',
      avgAqi: fallbackAqi,
      category: getAqiCategory(fallbackAqi).key,
    };
  }

  let bestStartIdx = 0;
  let bestAvg = Infinity;

  for (let i = 0; i <= next24.length - 3; i++) {
    const avg = (next24[i].aqi + next24[i + 1].aqi + next24[i + 2].aqi) / 3;
    if (avg < bestAvg) {
      bestAvg = avg;
      bestStartIdx = i;
    }
  }

  const roundedAvg = Math.round(bestAvg);
  return {
    startLabel: next24[bestStartIdx].label,
    endLabel: next24[bestStartIdx + 2].label,
    avgAqi: roundedAvg,
    category: getAqiCategory(roundedAvg).key,
  };
}

export function checkAqiThresholdExceeded(
  aqi: number,
  threshold: number,
  enabled: boolean
): boolean {
  if (!enabled) return false;
  return aqi > threshold;
}

export function getHealthSeverityLevel(category: AQICategoryKey): 'low' | 'elevated' | 'high' {
  if (category === 'good') return 'low';
  if (category === 'moderate' || category === 'sensitive') return 'elevated';
  return 'high';
}

export function calculateQuizScore(
  answers: Array<number | null>,
  correctIndices: number[]
): { correct: number; total: number; percentage: number } {
  const total = correctIndices.length;
  if (total === 0) return { correct: 0, total: 0, percentage: 0 };
  let correct = 0;
  for (let i = 0; i < total; i++) {
    if (answers[i] === correctIndices[i]) {
      correct++;
    }
  }
  return {
    correct,
    total,
    percentage: Math.round((correct / total) * 100),
  };
}
