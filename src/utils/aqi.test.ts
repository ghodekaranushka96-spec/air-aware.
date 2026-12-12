import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateQuizScore,
  calculateUsAqiFromPollutants,
  checkAqiThresholdExceeded,
  computeBestTimeOutside,
  computeDailySummary,
  getAqiCategory,
  getWindDirectionKey,
} from './aqi';
import type { HourlyPoint, Pollutants } from '../types/air';

test('getAqiCategory maps all six AQI brackets accurately', () => {
  assert.equal(getAqiCategory(0).key, 'good');
  assert.equal(getAqiCategory(50).key, 'good');
  assert.equal(getAqiCategory(51).key, 'moderate');
  assert.equal(getAqiCategory(100).key, 'moderate');
  assert.equal(getAqiCategory(101).key, 'sensitive');
  assert.equal(getAqiCategory(150).key, 'sensitive');
  assert.equal(getAqiCategory(151).key, 'unhealthy');
  assert.equal(getAqiCategory(200).key, 'unhealthy');
  assert.equal(getAqiCategory(201).key, 'veryUnhealthy');
  assert.equal(getAqiCategory(300).key, 'veryUnhealthy');
  assert.equal(getAqiCategory(301).key, 'hazardous');
  assert.equal(getAqiCategory(480).key, 'hazardous');
});

test('calculateUsAqiFromPollutants computes accurate AQI and dominant pollutant', () => {
  const clean: Pollutants = { pm25: 8, pm10: 20, no2: 18, so2: 5, co: 300, o3: 40 };
  const cleanResult = calculateUsAqiFromPollutants(clean);
  assert.equal(cleanResult.aqi <= 50, true);
  assert.equal(cleanResult.mainPollutant, 'pm25');

  const dusty: Pollutants = { pm25: 25, pm10: 260, no2: 30, so2: 10, co: 500, o3: 55 };
  const dustyResult = calculateUsAqiFromPollutants(dusty);
  assert.equal(dustyResult.mainPollutant, 'pm10');
  assert.equal(dustyResult.aqi >= 151, true);
});

test('computeDailySummary computes average, peak hour, min, and main pollutant', () => {
  const hourly: HourlyPoint[] = [
    { timestamp: 1, label: '06:00', aqi: 42, pm25: 10, pm10: 20, o3: 35 },
    { timestamp: 2, label: '09:00', aqi: 88, pm25: 30, pm10: 55, o3: 50 },
    { timestamp: 3, label: '12:00', aqi: 120, pm25: 43, pm10: 75, o3: 65 },
    { timestamp: 4, label: '15:00', aqi: 70, pm25: 21, pm10: 45, o3: 48 },
  ];
  const pollutants: Pollutants = { pm25: 43, pm10: 75, no2: 32, so2: 12, co: 450, o3: 65 };
  const summary = computeDailySummary(hourly, pollutants);

  assert.equal(summary.averageAqi, 80);
  assert.equal(summary.peakAqi, 120);
  assert.equal(summary.minAqi, 42);
  assert.equal(summary.peakHour, '12:00');
  assert.equal(summary.mainPollutant, 'pm25');
});

test('computeBestTimeOutside finds lowest 3-hour window', () => {
  const forecast: HourlyPoint[] = [
    { timestamp: 1, label: '09:00', aqi: 130, pm25: 48, pm10: 80, o3: 60 },
    { timestamp: 2, label: '12:00', aqi: 115, pm25: 41, pm10: 70, o3: 55 },
    { timestamp: 3, label: '15:00', aqi: 95, pm25: 33, pm10: 60, o3: 45 },
    { timestamp: 4, label: '18:00', aqi: 45, pm25: 11, pm10: 24, o3: 32 },
    { timestamp: 5, label: '21:00', aqi: 40, pm25: 9, pm10: 20, o3: 28 },
    { timestamp: 6, label: '00:00', aqi: 50, pm25: 12, pm10: 25, o3: 30 },
  ];
  const window = computeBestTimeOutside(forecast);
  assert.equal(window.startLabel, '18:00');
  assert.equal(window.endLabel, '00:00');
  assert.equal(window.avgAqi, 45);
  assert.equal(window.category, 'good');
});

test('getWindDirectionKey converts degrees to 8 cardinal directions', () => {
  assert.equal(getWindDirectionKey(0), 'N');
  assert.equal(getWindDirectionKey(90), 'E');
  assert.equal(getWindDirectionKey(180), 'S');
  assert.equal(getWindDirectionKey(270), 'W');
  assert.equal(getWindDirectionKey(315), 'NW');
  assert.equal(getWindDirectionKey(405), 'NE');
});

test('checkAqiThresholdExceeded respects enabled toggle and strict greater-than threshold', () => {
  assert.equal(checkAqiThresholdExceeded(110, 100, true), true);
  assert.equal(checkAqiThresholdExceeded(100, 100, true), false);
  assert.equal(checkAqiThresholdExceeded(150, 100, false), false);
});

test('calculateQuizScore tallies answers accurately', () => {
  const result = calculateQuizScore([0, 2, 1, null, 3], [0, 1, 1, 2, 3]);
  assert.equal(result.correct, 3);
  assert.equal(result.total, 5);
  assert.equal(result.percentage, 60);
});
