export type Language = 'en' | 'hi' | 'mr';

export type PageId = 'home' | 'compare' | 'map' | 'quiz' | 'reports' | 'tips';

export type AQICategoryKey =
  | 'good'
  | 'moderate'
  | 'sensitive'
  | 'unhealthy'
  | 'veryUnhealthy'
  | 'hazardous';

export type PollutantKey = 'pm25' | 'pm10' | 'no2' | 'so2' | 'co' | 'o3';

export type HealthGroup = 'general' | 'children' | 'elderly' | 'respiratory' | 'athletes';

export interface Pollutants {
  pm25: number; // µg/m³
  pm10: number; // µg/m³
  no2: number;  // µg/m³
  so2: number;  // µg/m³
  co: number;   // µg/m³
  o3: number;   // µg/m³
}

export interface WeatherData {
  tempC: number;
  feelsLikeC: number;
  humidity: number;     // %
  windSpeedKmh: number; // km/h
  windDeg: number;      // 0-360
  condition: string;
}

export interface HourlyPoint {
  timestamp: number;
  label: string;
  aqi: number;
  pm25: number;
  pm10: number;
  o3: number;
}

export interface DailyHistoryPoint {
  dateLabel: string;
  isoDate: string;
  avgAqi: number;
  maxAqi: number;
  minAqi: number;
  pm25: number;
}

export interface DailySummary {
  averageAqi: number;
  peakAqi: number;
  minAqi: number;
  peakHour: string;
  mainPollutant: PollutantKey;
}

export interface BestTimeWindow {
  startLabel: string;
  endLabel: string;
  avgAqi: number;
  category: AQICategoryKey;
}

export interface AQICategoryInfo {
  key: AQICategoryKey;
  min: number;
  max: number;
  colorHex: string;
  badgeBgClass: string;
  textClass: string;
  ringClass: string;
  rangeLabel: string;
}

export interface CityCoordinates {
  lat: number;
  lon: number;
}

export interface CityAirData {
  id: string;
  name: string;
  country: string;
  coordinates: CityCoordinates;
  aqi: number;
  category: AQICategoryKey;
  mainPollutant: PollutantKey;
  pollutants: Pollutants;
  weather: WeatherData;
  dailySummary: DailySummary;
  bestTimeOutside: BestTimeWindow;
  forecast72h: HourlyPoint[];
  history30d: DailyHistoryPoint[];
  updatedAt: string;
  dataSource: 'live' | 'sample';
}

export interface AlertConfig {
  enabled: boolean;
  threshold: number;
  browserNotifications: boolean;
}
