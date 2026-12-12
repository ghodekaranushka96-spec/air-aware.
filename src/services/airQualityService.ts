import { API_CONFIG } from '../config/api';
import {
  buildCityAirDataFromSeed,
  findNearestFallbackCity,
  findOrSynthesizeFallbackCity,
  generateDeterministicSeries,
  getAllFallbackCities,
} from '../data/fallbackCities';
import type { CityAirData, HourlyPoint, Pollutants, WeatherData } from '../types/air';
import {
  calculateUsAqiFromPollutants,
  computeBestTimeOutside,
  computeDailySummary,
  getAqiCategory,
} from '../utils/aqi';

async function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_CONFIG.requestTimeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

interface OwmPollutionItem {
  dt: number;
  components: {
    co: number;
    no2: number;
    o3: number;
    so2: number;
    pm2_5: number;
    pm10: number;
  };
}

function mapOwmComponents(c: OwmPollutionItem['components']): Pollutants {
  return {
    pm25: Math.round((c.pm2_5 ?? 0) * 10) / 10,
    pm10: Math.round((c.pm10 ?? 0) * 10) / 10,
    no2: Math.round((c.no2 ?? 0) * 10) / 10,
    so2: Math.round((c.so2 ?? 0) * 10) / 10,
    co: Math.round(c.co ?? 0),
    o3: Math.round((c.o3 ?? 0) * 10) / 10,
  };
}

async function fetchLiveByCoords(
  lat: number,
  lon: number,
  cityName?: string,
  country?: string
): Promise<CityAirData | null> {
  const apiKey = API_CONFIG.openWeatherApiKey;
  if (!apiKey) return null;

  try {
    const [pollutionRes, forecastRes, weatherRes] = await Promise.all([
      fetchWithTimeout(
        `${API_CONFIG.openWeatherBaseUrl}/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`
      ),
      fetchWithTimeout(
        `${API_CONFIG.openWeatherBaseUrl}/air_pollution/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}`
      ),
      fetchWithTimeout(
        `${API_CONFIG.openWeatherBaseUrl}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
      ),
    ]);

    if (!pollutionRes.ok || !weatherRes.ok) {
      return null;
    }

    const pollutionJson = await pollutionRes.json();
    const weatherJson = await weatherRes.json();
    const currentItem: OwmPollutionItem | undefined = pollutionJson?.list?.[0];
    if (!currentItem) return null;

    const pollutants = mapOwmComponents(currentItem.components);
    const { aqi, mainPollutant } = calculateUsAqiFromPollutants(pollutants);
    const category = getAqiCategory(aqi).key;

    const weather: WeatherData = {
      tempC: Math.round(weatherJson.main?.temp ?? 24),
      feelsLikeC: Math.round(weatherJson.main?.feels_like ?? 24),
      humidity: Math.round(weatherJson.main?.humidity ?? 55),
      windSpeedKmh: Math.round(((weatherJson.wind?.speed ?? 3) as number) * 3.6),
      windDeg: Math.round(weatherJson.wind?.deg ?? 0),
      condition: weatherJson.weather?.[0]?.description
        ? String(weatherJson.weather[0].description).replace(/\b\w/g, (ch) => ch.toUpperCase())
        : 'Clear',
    };

    let forecast72h: HourlyPoint[] = [];
    if (forecastRes.ok) {
      const forecastJson = await forecastRes.json();
      const list: OwmPollutionItem[] = forecastJson?.list ?? [];
      forecast72h = list
        .filter((_, idx) => idx % 3 === 0)
        .slice(0, 24)
        .map((item) => {
          const p = mapOwmComponents(item.components);
          const dt = new Date(item.dt * 1000);
          return {
            timestamp: item.dt * 1000,
            label: dt.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }),
            aqi: calculateUsAqiFromPollutants(p).aqi,
            pm25: p.pm25,
            pm10: p.pm10,
            o3: p.o3,
          };
        });
    }

    const fallbackSeries = generateDeterministicSeries(pollutants, Math.round((lat + lon) * 100));
    if (forecast72h.length === 0) {
      forecast72h = fallbackSeries.forecast72h;
    }

    const resolvedName = cityName || weatherJson.name || 'Local Station';
    const resolvedCountry = country || weatherJson.sys?.country || 'Global';
    const dailySummary = computeDailySummary(forecast72h.slice(0, 8), pollutants);
    const bestTimeOutside = computeBestTimeOutside(forecast72h.slice(0, 8));

    return {
      id: resolvedName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: resolvedName,
      country: resolvedCountry,
      coordinates: { lat, lon },
      aqi,
      category,
      mainPollutant,
      pollutants,
      weather,
      dailySummary,
      bestTimeOutside,
      forecast72h,
      history30d: fallbackSeries.history30d,
      updatedAt: new Date().toISOString(),
      dataSource: 'live',
    };
  } catch {
    return null;
  }
}

export async function fetchCityAirQuality(cityQuery: string): Promise<CityAirData> {
  const trimmed = cityQuery.trim();
  const apiKey = API_CONFIG.openWeatherApiKey;

  if (apiKey && trimmed) {
    try {
      const geoRes = await fetchWithTimeout(
        `${API_CONFIG.openWeatherGeoUrl}/direct?q=${encodeURIComponent(trimmed)}&limit=1&appid=${apiKey}`
      );
      if (geoRes.ok) {
        const places = await geoRes.json();
        if (Array.isArray(places) && places.length > 0) {
          const place = places[0];
          const live = await fetchLiveByCoords(place.lat, place.lon, place.name, place.country);
          if (live) return live;
        }
      }
    } catch {
      // Fall through to deterministic sample data
    }
  }

  return findOrSynthesizeFallbackCity(trimmed || 'Pune');
}

export async function fetchAirQualityByCoords(lat: number, lon: number): Promise<CityAirData> {
  const live = await fetchLiveByCoords(lat, lon);
  if (live) return live;
  return findNearestFallbackCity(lat, lon);
}

export function getPresetCities(): CityAirData[] {
  return getAllFallbackCities();
}

export { buildCityAirDataFromSeed };
