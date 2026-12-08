import type {
  VaporPressureDeficitInput,
  VaporPressureDeficitResult,
} from './types';

/** Omni / Tetens saturation vapor pressure (kPa). */
export function saturationVaporPressureKPa(tempC: number): number {
  return 0.61078 * Math.exp((17.2694 * tempC) / (tempC + 237.3));
}

/**
 * Omni dew_point_from_wet_bulb (returns °C).
 * pressure argument is kPa (Omni divides by 1000 internally for its unit).
 */
export function dewPointFromWetBulb(
  tempAirC: number,
  tempWetBulbC: number,
  pressureKPa: number,
): number {
  const pressure = pressureKPa / 1000;
  const rw =
    622 /
    (1.631 * pressure * Math.exp((-17.67 * tempWetBulbC) / (tempWetBulbC + 243.5)) -
      1);
  const r = (rw - 0.40224 * (tempAirC - tempWetBulbC)) / 1000;
  const eps = 0.622;
  const e_o = 0.6113;
  const e_v = (r * pressure) / (r + eps);
  const tDewpoint =
    1 / (1 / 273.15 - 1.844e-4 * Math.log(e_v / e_o));
  return tDewpoint - 273.15;
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parseNum(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n)) throw new Error(`Invalid ${label}.`);
  return n;
}

/**
 * Omni Vapor pressure deficit (biology/vapor-pressure-deficit).
 * Air VPD from RH: VPsat(T) × (1 − RH)
 * With canopy: VPsat(T_leaf) − RH × VPsat(T_air)
 */
export function calculateVaporPressureDeficit(
  input: VaporPressureDeficitInput,
): VaporPressureDeficitResult {
  const sourceNote =
    'Omni VPD: Tetens es=0.61078·exp(17.2694·T/(T+237.3)) kPa; air VPD=es·(1−RH); leaf VPD=es_leaf−e_air.';
  const disclaimer =
    'Grow-room estimate — sensor placement and leaf temperature assumptions affect VPD.';

  if (input.knowCanopy) {
    const tAir = parseNum(input.airTempC, 'air temperature');
    const tLeaf = parseNum(input.leafTempC, 'canopy/leaf temperature');
    const rhPct = parseNum(input.relativeHumidityPercent, 'relative humidity');
    if (rhPct < 0 || rhPct > 100) {
      throw new Error('Relative humidity must be between 0 and 100%.');
    }
    const rh = rhPct / 100;
    const vpLeaf = saturationVaporPressureKPa(tLeaf);
    const vpAir = rh * saturationVaporPressureKPa(tAir);
    const vpd = vpLeaf - vpAir;
    if (!Number.isFinite(vpd)) throw new Error('Could not compute canopy VPD.');
    return {
      vpdKPa: round(vpd, 4),
      label: 'VPD (leaf/canopy)',
      interpretation: `Canopy VPD ≈ ${round(vpd, 3)} kPa.`,
      sourceNote,
      disclaimer,
    };
  }

  if (input.humidityMode === 'rh') {
    const tAir = parseNum(input.airTempC, 'air temperature');
    const rhPct = parseNum(input.relativeHumidityPercent, 'relative humidity');
    if (rhPct < 0 || rhPct > 100) {
      throw new Error('Relative humidity must be between 0 and 100%.');
    }
    const vpd = saturationVaporPressureKPa(tAir) * (1 - rhPct / 100);
    return {
      vpdKPa: round(vpd, 4),
      label: 'VPD of air',
      interpretation: `Air VPD ≈ ${round(vpd, 3)} kPa.`,
      sourceNote,
      disclaimer,
    };
  }

  if (input.humidityMode === 'dewPoint') {
    const tAir = parseNum(input.airTempC, 'air temperature');
    const dew = parseNum(input.dewPointC, 'dew point');
    const vpd =
      saturationVaporPressureKPa(tAir) - saturationVaporPressureKPa(dew);
    if (!(vpd >= 0) || !Number.isFinite(vpd)) {
      throw new Error('Dew point must be at or below air temperature.');
    }
    return {
      vpdKPa: round(vpd, 4),
      label: 'VPD of air',
      interpretation: `Air VPD ≈ ${round(vpd, 3)} kPa (from dew point).`,
      sourceNote,
      disclaimer,
    };
  }

  // wet bulb
  const tDry = parseNum(input.dryBulbC, 'dry-bulb temperature');
  const tWet = parseNum(input.wetBulbC, 'wet-bulb temperature');
  const pressure = parseNum(input.pressureKPa, 'air pressure');
  if (tWet > tDry) {
    throw new Error('Wet-bulb temperature cannot exceed dry-bulb temperature.');
  }
  const dew = dewPointFromWetBulb(tDry, tWet, pressure);
  const vpsat = saturationVaporPressureKPa(tDry);
  // Omni VPD_from_dew_point_wet_bulb uses Magnus 0.6113·exp(5423·…) in kPa then ×1000 mismatch —
  // use consistent Tetens: VPD = VPsat − es(dew)
  const vpd = vpsat - saturationVaporPressureKPa(dew);
  if (!Number.isFinite(vpd)) {
    throw new Error('Could not compute VPD from wet-bulb temperatures.');
  }
  return {
    vpdKPa: round(vpd, 4),
    label: 'VPD of air',
    interpretation: `Air VPD ≈ ${round(vpd, 3)} kPa (from wet bulb).`,
    sourceNote,
    disclaimer,
  };
}
