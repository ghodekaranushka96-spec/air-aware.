/**
 * AirAware API Configuration
 *
 * Set VITE_OPENWEATHER_API_KEY (or VITE_WAQI_API_TOKEN) in your .env file
 * to fetch live global air pollution and weather telemetry.
 * When left blank or when a request fails, AirAware automatically falls back
 * to realistic sample monitoring data.
 */
export const API_CONFIG = {
  openWeatherApiKey: import.meta.env.VITE_OPENWEATHER_API_KEY || '',
  waqiApiToken: import.meta.env.VITE_WAQI_API_TOKEN || '',
  openWeatherBaseUrl: 'https://api.openweathermap.org/data/2.5',
  openWeatherGeoUrl: 'https://api.openweathermap.org/geo/1.0',
  waqiBaseUrl: 'https://api.waqi.info',
  requestTimeoutMs: 7000,
} as const;
