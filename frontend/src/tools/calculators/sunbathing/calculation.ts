import {
  ALTITUDE_OPTIONS,
  ALTITUDE_RELATIVE_PER_1000_M,
  DISCLAIMER,
  MODEL_NOTE,
  PHOTOTYPE_OPTIONS,
  SPF_PRESETS,
  WEATHER_OPTIONS,
  type AltitudePreset,
  type AltitudeUnit,
  type Phototype,
  type SpfPreset,
  type SunbathingResult,
  type UvRiskCategory,
  type WeatherCondition,
} from './types';

const FT_TO_M = 0.3048;

/** E (W/m²) ≈ UVI / 40 */
export function calculateErythemalIrradiance(uvIndex: number): number {
  if (!(uvIndex >= 0) || !Number.isFinite(uvIndex)) {
    throw new Error('Invalid UV index.');
  }
  return uvIndex / 40;
}

/** D (J/m²) = E × t(s) */
export function calculateUVExposureDose(
  irradianceWm2: number,
  durationSeconds: number
): number {
  if (!(irradianceWm2 >= 0) || !(durationSeconds >= 0)) {
    throw new Error('Invalid dose inputs.');
  }
  if (!Number.isFinite(irradianceWm2 + durationSeconds)) {
    throw new Error('Non-finite dose inputs.');
  }
  return irradianceWm2 * durationSeconds;
}

/** SED = D / 100 (1 SED = 100 J/m²) */
export function calculateStandardErythemaDose(doseJm2: number): number {
  if (!(doseJm2 >= 0) || !Number.isFinite(doseJm2)) {
    throw new Error('Invalid dose.');
  }
  return doseJm2 / 100;
}

export function calculateUVIndexRisk(uvIndex: number): {
  category: UvRiskCategory;
  guidance: string;
} {
  if (!(uvIndex >= 0) || !Number.isFinite(uvIndex)) {
    throw new Error('Invalid UV index.');
  }
  if (uvIndex < 3) {
    return {
      category: 'Low',
      guidance: 'Minimal risk for most people; sunglasses if bright.',
    };
  }
  if (uvIndex < 6) {
    return {
      category: 'Moderate',
      guidance:
        'Seek shade around midday; protective clothing, hat, and broad-spectrum sunscreen advised.',
    };
  }
  if (uvIndex < 8) {
    return {
      category: 'High',
      guidance:
        'Reduce midday exposure; clothing, shade, sunglasses, and sunscreen are essential. Intentional tanning is not recommended.',
    };
  }
  if (uvIndex < 11) {
    return {
      category: 'Very high',
      guidance:
        'Minimize outdoor sun 10–16; full protection strongly recommended. Do not use UV exposure to tan.',
    };
  }
  return {
    category: 'Extreme',
    guidance:
      'Avoid unnecessary sun exposure; maximum protection. Never treat this as a window for intentional tanning.',
  };
}

/**
 * Illustrative relative UV vs sea level (~+10% / 1000 m).
 * Not applied to a measured local UV index.
 */
export function calculateAltitudeRelativeFactor(meters: number): number {
  if (!(meters >= 0) || !Number.isFinite(meters)) {
    throw new Error('Invalid altitude.');
  }
  return 1 + (meters / 1000) * ALTITUDE_RELATIVE_PER_1000_M;
}

export function altitudeToMeters(
  value: number,
  unit: AltitudeUnit
): number {
  return unit === 'm' ? value : value * FT_TO_M;
}

export function resolveAltitudeMeters(
  preset: AltitudePreset,
  customMeters: number | null
): number | null {
  const row = ALTITUDE_OPTIONS.find((o) => o.value === preset);
  if (!row) return null;
  if (row.value === 'custom') return customMeters;
  return row.approxMeters;
}

export function resolveSpf(
  preset: SpfPreset,
  customSpf: number | null
): number | null {
  const row = SPF_PRESETS.find((p) => p.value === preset);
  if (!row) return null;
  if (row.spf != null) return row.spf;
  return customSpf;
}

/** Lab-ideal UVB transmittance under standardized SPF testing ≈ 1/SPF. */
export function calculateSpfTransmittance(spf: number): number {
  if (!(spf > 0) || !Number.isFinite(spf)) {
    throw new Error('Invalid SPF.');
  }
  return 1 / spf;
}

export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return '';
  if (n === 0) return '0';
  const abs = Math.abs(n);
  if (abs >= 100) return String(Number(n.toFixed(2)));
  if (abs >= 1) return String(Number(n.toFixed(4)));
  return String(Number(n.toPrecision(5)));
}

export function generateSunbathingResult(params: {
  uvIndex: number;
  weather: WeatherCondition;
  altitudePreset: AltitudePreset;
  altitudeMeters: number | null;
  phototype: Phototype;
  useSunscreen: boolean;
  spf: number | null;
  spfPreset: SpfPreset;
  durationMinutes: number | null;
}): SunbathingResult {
  const weather = WEATHER_OPTIONS.find((w) => w.value === params.weather)!;
  const altitudeRow = ALTITUDE_OPTIONS.find(
    (a) => a.value === params.altitudePreset
  )!;
  const photo = PHOTOTYPE_OPTIONS.find((p) => p.value === params.phototype)!;
  const risk = calculateUVIndexRisk(params.uvIndex);
  const E = calculateErythemalIrradiance(params.uvIndex);

  let doseJm2: number | null = null;
  let sed: number | null = null;
  if (params.durationMinutes != null) {
    const seconds = params.durationMinutes * 60;
    doseJm2 = calculateUVExposureDose(E, seconds);
    sed = calculateStandardErythemaDose(doseJm2);
  }

  let altitudeRelativeFactor: number | null = null;
  if (params.altitudeMeters != null) {
    altitudeRelativeFactor = calculateAltitudeRelativeFactor(
      params.altitudeMeters
    );
  }

  let spfTransmittance: number | null = null;
  let spfBlockedFraction: number | null = null;
  let spfLabel = 'None';
  if (params.useSunscreen && params.spf != null) {
    spfTransmittance = calculateSpfTransmittance(params.spf);
    spfBlockedFraction = 1 - spfTransmittance;
    spfLabel =
      params.spfPreset === '50plus'
        ? `SPF 50+ (modeled as ≥${params.spf})`
        : `SPF ${params.spf}`;
  }

  const safetyNotes: string[] = [
    'Entered UV index is treated as measured locally—weather/altitude are not re-applied.',
    weather.note,
  ];
  if (params.altitudeMeters != null && params.altitudeMeters > 0) {
    safetyNotes.push(
      `Illustrative altitude factor vs sea level ≈ ×${formatNumber(altitudeRelativeFactor ?? 1)} (~10% per 1000 m)—not multiplied into your local UVI.`
    );
  }
  if (risk.category === 'Moderate' || risk.category === 'High') {
    safetyNotes.push(
      'Use shade, clothing, sunglasses, and broad-spectrum sunscreen; do not extend intentional exposure.'
    );
  }
  if (
    risk.category === 'Very high' ||
    risk.category === 'Extreme'
  ) {
    safetyNotes.push(
      'Protective guidance is especially important—avoid deliberate UV tanning.'
    );
  }
  if (params.useSunscreen && params.spf != null) {
    safetyNotes.push(
      'SPF is a lab UVB erythema ratio—not a real-world time multiplier. Apply generously and reapply as directed.'
    );
  }
  safetyNotes.push(
    `${photo.label}: ${photo.characteristics} Phototype does not guarantee safe exposure.`
  );

  return {
    uvIndex: params.uvIndex,
    weatherLabel: weather.label,
    weatherNote: weather.note,
    altitudeLabel:
      params.altitudePreset === 'custom' && params.altitudeMeters != null
        ? `Custom (~${formatNumber(params.altitudeMeters)} m)`
        : altitudeRow.label,
    altitudeMeters: params.altitudeMeters,
    altitudeRelativeFactor,
    altitudeAppliedToUvi: false,
    phototype: params.phototype,
    phototypeLabel: photo.label,
    phototypeNote: photo.characteristics,
    useSunscreen: params.useSunscreen,
    spf: params.useSunscreen ? params.spf : null,
    spfLabel,
    spfTransmittance,
    spfBlockedFraction,
    riskCategory: risk.category,
    riskGuidance: risk.guidance,
    erythemalIrradianceWm2: E,
    durationMinutes: params.durationMinutes,
    doseJm2,
    sed,
    safetyNotes: safetyNotes.slice(0, 6),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: SunbathingResult,
  pageUrl: string
): string {
  const lines = [
    'Sunbathing Calculator — Omega Calculators',
    `UV index: ${formatNumber(result.uvIndex)} (${result.riskCategory})`,
    `Weather: ${result.weatherLabel}`,
    `Altitude: ${result.altitudeLabel}`,
    `Phototype: ${result.phototypeLabel}`,
    `Sunscreen: ${result.useSunscreen ? result.spfLabel : 'No'}`,
    `Erythemal irradiance ≈ ${formatNumber(result.erythemalIrradianceWm2)} W/m²`,
  ];
  if (result.doseJm2 != null && result.sed != null) {
    lines.push(
      `Dose (~${formatNumber(result.durationMinutes ?? 0)} min): ${formatNumber(result.doseJm2)} J/m² ≈ ${formatNumber(result.sed)} SED`
    );
  }
  lines.push(result.riskGuidance, MODEL_NOTE, DISCLAIMER, pageUrl);
  return lines.join('\n');
}
