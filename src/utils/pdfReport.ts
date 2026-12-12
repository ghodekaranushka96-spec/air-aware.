import { jsPDF } from 'jspdf';
import type { TranslationBundle } from '../i18n/translations';
import type { CityAirData } from '../types/air';
import { getAqiCategory, getHealthSeverityLevel, getWindDirectionKey } from './aqi';

export interface PdfExportOptions {
  includeForecast?: boolean;
  includeHealth?: boolean;
}

/**
 * Generates and downloads a formatted AQI environmental report PDF for the given city.
 * Note: jsPDF built-in Helvetica handles Latin/ASCII text reliably; labels are formatted cleanly
 * with standard ASCII fallback where needed so PDF glyphs never garble.
 */
export function exportCityReportPdf(
  city: CityAirData,
  t: TranslationBundle,
  options: PdfExportOptions = { includeForecast: true, includeHealth: true }
): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const cat = getAqiCategory(city.aqi);
  const severity = getHealthSeverityLevel(cat.key);
  const windDir = getWindDirectionKey(city.weather.windDeg);
  const nowStr = new Date().toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  // Header band
  doc.setFillColor(13, 148, 136); // Teal-600
  doc.rect(0, 0, 595, 86, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('AirAware Environmental Report', 40, 38);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text(`${city.name}, ${city.country}  |  Generated: ${nowStr}`, 40, 62);

  let y = 116;

  // Current AQI Summary Box
  doc.setDrawColor(210, 224, 220);
  doc.setFillColor(246, 249, 248);
  doc.roundedRect(40, y, 515, 84, 6, 6, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('Current Air Quality Summary', 56, y + 24);

  doc.setFontSize(28);
  doc.text(`${city.aqi} AQI`, 56, y + 60);

  doc.setFontSize(12);
  doc.setTextColor(51, 65, 85);
  const categoryName = cat.key === 'sensitive'
    ? 'Unhealthy for Sensitive Groups'
    : cat.key === 'veryUnhealthy'
      ? 'Very Unhealthy'
      : cat.key.charAt(0).toUpperCase() + cat.key.slice(1);
  doc.text(`Category: ${categoryName} (${cat.rangeLabel})`, 190, y + 40);
  doc.text(
    `Main Pollutant: ${city.mainPollutant.toUpperCase()}  |  Day Avg: ${city.dailySummary.averageAqi}  |  Peak: ${city.dailySummary.peakAqi} at ${city.dailySummary.peakHour}`,
    190,
    y + 62
  );

  y += 108;

  // Weather Conditions
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('Local Weather Conditions', 40, y);
  y += 18;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(51, 65, 85);
  doc.text(
    `Temperature: ${city.weather.tempC} C (Feels like ${city.weather.feelsLikeC} C)   |   Humidity: ${city.weather.humidity}%   |   Wind: ${city.weather.windSpeedKmh} km/h (${windDir})   |   Condition: ${city.weather.condition}`,
    40,
    y,
    { maxWidth: 515 }
  );

  y += 38;

  // Pollutant Breakdown Table
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('Pollutant Breakdown (ug/m3)', 40, y);
  y += 14;

  const rows: Array<[string, string, number]> = [
    ['PM2.5', 'Fine Particulate Matter (<=2.5 um)', city.pollutants.pm25],
    ['PM10', 'Coarse Particulate Matter (<=10 um)', city.pollutants.pm10],
    ['NO2', 'Nitrogen Dioxide', city.pollutants.no2],
    ['SO2', 'Sulfur Dioxide', city.pollutants.so2],
    ['CO', 'Carbon Monoxide', city.pollutants.co],
    ['O3', 'Ground-Level Ozone', city.pollutants.o3],
  ];

  doc.setFillColor(238, 244, 242);
  doc.rect(40, y, 515, 24, 'F');
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Pollutant', 52, y + 16);
  doc.text('Description', 130, y + 16);
  doc.text('Concentration', 460, y + 16);
  y += 24;

  doc.setFont('helvetica', 'normal');
  for (const [symbol, desc, val] of rows) {
    doc.setDrawColor(226, 232, 240);
    doc.line(40, y + 22, 555, y + 22);
    doc.setTextColor(15, 23, 42);
    doc.text(symbol, 52, y + 15);
    doc.setTextColor(71, 85, 105);
    doc.text(desc, 130, y + 15);
    doc.setTextColor(15, 23, 42);
    doc.text(`${val} ug/m3`, 460, y + 15);
    y += 24;
  }

  y += 24;

  // Forecast & Best Window
  if (options.includeForecast !== false) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    doc.text('Best Time Outside & 24h Outlook', 40, y);
    y += 18;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(51, 65, 85);
    doc.text(
      `Recommended 3-hour outdoor window: ${city.bestTimeOutside.startLabel} - ${city.bestTimeOutside.endLabel} (Expected Avg AQI: ${city.bestTimeOutside.avgAqi})`,
      40,
      y,
      { maxWidth: 515 }
    );
    y += 22;

    const previewPoints = city.forecast72h
      .slice(0, 8)
      .map((pt) => `${pt.label}: ${pt.aqi}`)
      .join('   |   ');
    doc.setFontSize(10);
    doc.text(`Next 24h (3h steps): ${previewPoints}`, 40, y, { maxWidth: 515 });
    y += 32;
  }

  // Health Recommendations
  if (options.includeHealth !== false) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    doc.text('Health Advice by Group', 40, y);
    y += 18;

    const groups: Array<{ label: string; advice: string }> = [
      { label: 'General Public', advice: t.health.advice.general[severity] },
      { label: 'Children', advice: t.health.advice.children[severity] },
      { label: 'Elderly', advice: t.health.advice.elderly[severity] },
      { label: 'Asthma & Heart', advice: t.health.advice.respiratory[severity] },
      { label: 'Athletes', advice: t.health.advice.athletes[severity] },
    ];

    doc.setFontSize(10);
    for (const g of groups) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(13, 148, 136);
      doc.text(`${g.label}:`, 40, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(51, 65, 85);
      // Use English fallback if current UI language uses non-Latin script that Helvetica cannot render
      const isAscii = /^[\x20-\x7E]+$/.test(g.advice);
      const textToPrint = isAscii
        ? g.advice
        : `Guidance level: ${severity.toUpperCase()}. Refer to AirAware web dashboard for localized script.`;
      const lines = doc.splitTextToSize(textToPrint, 415);
      doc.text(lines, 140, y);
      y += Math.max(18, lines.length * 14);
    }
  }

  // Footer
  doc.setDrawColor(226, 232, 240);
  doc.line(40, 792, 555, 792);
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text('Generated by AirAware — Air Quality Monitor & Forecast', 40, 810);

  const safeSlug = city.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  doc.save(`airaware-report-${safeSlug}.pdf`);
}
