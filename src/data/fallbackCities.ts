import type {
  CityAirData,
  DailyHistoryPoint,
  HourlyPoint,
  Pollutants,
  WeatherData,
} from '../types/air';
import {
  calculateUsAqiFromPollutants,
  computeBestTimeOutside,
  computeDailySummary,
  getAqiCategory,
} from '../utils/aqi';

export interface SeedCityProfile {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
  pollutants: Pollutants;
  weather: WeatherData;
}

export const SEED_CITIES: SeedCityProfile[] = [
  {
    id: 'pune',
    name: 'Pune',
    country: 'IN',
    lat: 18.5204,
    lon: 73.8567,
    pollutants: { pm25: 28.4, pm10: 64.2, no2: 34.5, so2: 12.1, co: 620, o3: 54.0 },
    weather: { tempC: 27, feelsLikeC: 28, humidity: 54, windSpeedKmh: 12, windDeg: 285, condition: 'Partly Cloudy' },
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    country: 'IN',
    lat: 19.076,
    lon: 72.8777,
    pollutants: { pm25: 41.2, pm10: 96.8, no2: 46.0, so2: 18.5, co: 840, o3: 61.5 },
    weather: { tempC: 31, feelsLikeC: 34, humidity: 72, windSpeedKmh: 18, windDeg: 255, condition: 'Humid Breeze' },
  },
  {
    id: 'delhi',
    name: 'New Delhi',
    country: 'IN',
    lat: 28.6139,
    lon: 77.209,
    pollutants: { pm25: 138.6, pm10: 214.0, no2: 72.4, so2: 26.8, co: 1650, o3: 48.2 },
    weather: { tempC: 23, feelsLikeC: 24, humidity: 48, windSpeedKmh: 6, windDeg: 310, condition: 'Hazy' },
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    country: 'IN',
    lat: 12.9716,
    lon: 77.5946,
    pollutants: { pm25: 14.8, pm10: 38.4, no2: 24.2, so2: 8.4, co: 430, o3: 49.0 },
    weather: { tempC: 24, feelsLikeC: 24, humidity: 61, windSpeedKmh: 14, windDeg: 110, condition: 'Clear Sky' },
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    country: 'IN',
    lat: 17.385,
    lon: 78.4867,
    pollutants: { pm25: 31.5, pm10: 71.0, no2: 31.8, so2: 14.0, co: 590, o3: 58.0 },
    weather: { tempC: 29, feelsLikeC: 30, humidity: 45, windSpeedKmh: 11, windDeg: 95, condition: 'Sunny' },
  },
  {
    id: 'chennai',
    name: 'Chennai',
    country: 'IN',
    lat: 13.0827,
    lon: 80.2707,
    pollutants: { pm25: 22.1, pm10: 52.6, no2: 28.5, so2: 11.2, co: 510, o3: 52.3 },
    weather: { tempC: 32, feelsLikeC: 36, humidity: 76, windSpeedKmh: 19, windDeg: 140, condition: 'Coastal Breeze' },
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    country: 'IN',
    lat: 22.5726,
    lon: 88.3639,
    pollutants: { pm25: 68.4, pm10: 134.5, no2: 54.0, so2: 21.6, co: 1120, o3: 44.0 },
    weather: { tempC: 28, feelsLikeC: 31, humidity: 68, windSpeedKmh: 9, windDeg: 190, condition: 'Light Mist' },
  },
  {
    id: 'nagpur',
    name: 'Nagpur',
    country: 'IN',
    lat: 21.1458,
    lon: 79.0882,
    pollutants: { pm25: 36.8, pm10: 84.0, no2: 29.4, so2: 15.8, co: 640, o3: 63.0 },
    weather: { tempC: 30, feelsLikeC: 30, humidity: 38, windSpeedKmh: 10, windDeg: 45, condition: 'Clear' },
  },
  {
    id: 'london',
    name: 'London',
    country: 'GB',
    lat: 51.5072,
    lon: -0.1276,
    pollutants: { pm25: 9.2, pm10: 19.4, no2: 26.8, so2: 4.5, co: 310, o3: 46.2 },
    weather: { tempC: 11, feelsLikeC: 9, humidity: 78, windSpeedKmh: 21, windDeg: 240, condition: 'Overcast' },
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'JP',
    lat: 35.6762,
    lon: 139.6503,
    pollutants: { pm25: 10.6, pm10: 24.0, no2: 29.1, so2: 5.2, co: 340, o3: 53.0 },
    weather: { tempC: 14, feelsLikeC: 13, humidity: 52, windSpeedKmh: 15, windDeg: 35, condition: 'Crisp & Clear' },
  },
  {
    id: 'newyork',
    name: 'New York',
    country: 'US',
    lat: 40.7128,
    lon: -74.006,
    pollutants: { pm25: 11.4, pm10: 23.8, no2: 31.2, so2: 6.1, co: 360, o3: 48.0 },
    weather: { tempC: 9, feelsLikeC: 6, humidity: 58, windSpeedKmh: 17, windDeg: 290, condition: 'Mostly Clear' },
  },
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'SG',
    lat: 1.3521,
    lon: 103.8198,
    pollutants: { pm25: 13.5, pm10: 29.5, no2: 22.0, so2: 9.8, co: 390, o3: 41.0 },
    weather: { tempC: 30, feelsLikeC: 34, humidity: 81, windSpeedKmh: 13, windDeg: 165, condition: 'Tropical Clouds' },
  },
];

function seededWave(seed: number, index: number): number {
  const x = Math.sin(seed * 19.31 + index * 0.73) * 10000;
  return x - Math.floor(x);
}

function hashName(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function formatHourLabel(date: Date): string {
  return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });
}

function formatShortDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function generateDeterministicSeries(
  basePollutants: Pollutants,
  seed: number,
  nowMs: number = Date.now()
): { forecast72h: HourlyPoint[]; history30d: DailyHistoryPoint[] } {
  const { aqi: baseAqi } = calculateUsAqiFromPollutants(basePollutants);
  const forecast72h: HourlyPoint[] = [];

  for (let i = 0; i < 24; i++) {
    // 3-hour intervals across 72 hours (24 points)
    const ts = nowMs + i * 3 * 3600 * 1000;
    const dt = new Date(ts);
    const hour = dt.getHours();
    // Diurnal curve: morning rush & evening inversion slightly higher, midday/early afternoon cleaner
    const diurnalFactor =
      hour >= 7 && hour <= 10
        ? 1.14
        : hour >= 18 && hour <= 22
          ? 1.18
          : hour >= 13 && hour <= 16
            ? 0.82
            : 0.92;
    const noise = 0.88 + seededWave(seed, i) * 0.24;
    const pm25 = Math.max(3, Math.round(basePollutants.pm25 * diurnalFactor * noise * 10) / 10);
    const pm10 = Math.max(8, Math.round(basePollutants.pm10 * diurnalFactor * noise * 10) / 10);
    const o3 = Math.max(15, Math.round(basePollutants.o3 * (hour >= 12 && hour <= 16 ? 1.2 : 0.9) * noise));
    const pointAqi = calculateUsAqiFromPollutants({
      ...basePollutants,
      pm25,
      pm10,
      o3,
    }).aqi;

    forecast72h.push({
      timestamp: ts,
      label: formatHourLabel(dt),
      aqi: pointAqi,
      pm25,
      pm10,
      o3,
    });
  }

  const history30d: DailyHistoryPoint[] = [];
  for (let d = 29; d >= 0; d--) {
    const dt = new Date(nowMs - d * 24 * 3600 * 1000);
    const wave = 0.78 + seededWave(seed + 42, 30 - d) * 0.44;
    const avgAqi = Math.max(12, Math.min(460, Math.round(baseAqi * wave)));
    const spread = Math.max(8, Math.round(avgAqi * 0.18));
    history30d.push({
      dateLabel: formatShortDate(dt),
      isoDate: dt.toISOString().slice(0, 10),
      avgAqi,
      maxAqi: Math.min(500, avgAqi + spread),
      minAqi: Math.max(5, avgAqi - Math.round(spread * 0.7)),
      pm25: Math.max(4, Math.round(basePollutants.pm25 * wave * 10) / 10),
    });
  }

  return { forecast72h, history30d };
}

export function buildCityAirDataFromSeed(
  profile: SeedCityProfile,
  dataSource: 'live' | 'sample' = 'sample'
): CityAirData {
  const { aqi, mainPollutant } = calculateUsAqiFromPollutants(profile.pollutants);
  const category = getAqiCategory(aqi).key;
  const seed = hashName(profile.id + profile.name);
  const { forecast72h, history30d } = generateDeterministicSeries(profile.pollutants, seed);
  const dailySummary = computeDailySummary(forecast72h.slice(0, 8), profile.pollutants);
  const bestTimeOutside = computeBestTimeOutside(forecast72h.slice(0, 8));

  return {
    id: profile.id,
    name: profile.name,
    country: profile.country,
    coordinates: { lat: profile.lat, lon: profile.lon },
    aqi,
    category,
    mainPollutant,
    pollutants: profile.pollutants,
    weather: profile.weather,
    dailySummary,
    bestTimeOutside,
    forecast72h,
    history30d,
    updatedAt: new Date().toISOString(),
    dataSource,
  };
}

export function findOrSynthesizeFallbackCity(query: string): CityAirData {
  const normalized = query.trim().toLowerCase();
  const matched = SEED_CITIES.find(
    (c) =>
      c.name.toLowerCase() === normalized ||
      c.id.toLowerCase() === normalized ||
      c.name.toLowerCase().includes(normalized)
  );
  if (matched) {
    return buildCityAirDataFromSeed(matched, 'sample');
  }

  // Deterministic realistic synthesis for any arbitrary city name searched offline
  const seed = hashName(normalized || 'default');
  const pm25 = Math.round((8 + (seed % 75)) * 10) / 10;
  const pm10 = Math.round(pm25 * 2.1 * 10) / 10;
  const no2 = Math.round((15 + (seed % 45)) * 10) / 10;
  const so2 = Math.round((5 + (seed % 20)) * 10) / 10;
  const co = 320 + (seed % 700);
  const o3 = 38 + (seed % 42);

  const cleanName = query
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');

  return buildCityAirDataFromSeed(
    {
      id: normalized.replace(/[^a-z0-9]+/g, '-') || 'custom-city',
      name: cleanName || 'Pune',
      country: 'Global',
      lat: 15 + ((seed % 35) - 10),
      lon: 65 + ((seed % 60) - 20),
      pollutants: { pm25, pm10, no2, so2, co, o3 },
      weather: {
        tempC: 16 + (seed % 18),
        feelsLikeC: 17 + (seed % 18),
        humidity: 40 + (seed % 42),
        windSpeedKmh: 6 + (seed % 18),
        windDeg: seed % 360,
        condition: seed % 2 === 0 ? 'Partly Cloudy' : 'Clear Sky',
      },
    },
    'sample'
  );
}

export function getAllFallbackCities(): CityAirData[] {
  return SEED_CITIES.map((city) => buildCityAirDataFromSeed(city, 'sample'));
}

export function findNearestFallbackCity(lat: number, lon: number): CityAirData {
  let closest = SEED_CITIES[0];
  let bestDist = Infinity;

  for (const city of SEED_CITIES) {
    const dLat = city.lat - lat;
    const dLon = city.lon - lon;
    const dist = dLat * dLat + dLon * dLon;
    if (dist < bestDist) {
      bestDist = dist;
      closest = city;
    }
  }

  return buildCityAirDataFromSeed(closest, 'sample');
}
