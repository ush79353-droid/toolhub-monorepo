import type { KayaIdentityInput, KayaIdentityResult } from './types';

/**
 * Omni Kaya identity:
 * Impact (CO₂) = population × GDP/capita × energy intensity of GDP × energy carbon footprint
 * Defaults approximate a global annual snapshot used by Omni.
 * https://www.omnicalculator.com/ecology/kaya-identity
 */

export const SOURCE_NOTE =
  'Omni Kaya identity: CO₂ = P × (GDP/P) × (E/GDP) × (CO₂/E) with Omni’s published default global factors.';

export const DISCLAIMER =
  'Accounting identity with illustrative defaults — not a forecast and not country-specific without your own factors.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parsePos(raw: string, label: string): number {
  const t = raw.trim().replace(/,/g, '');
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || !(n > 0)) {
    throw new Error(`${label} must be positive.`);
  }
  return n;
}

export function calculateKayaIdentity(
  input: KayaIdentityInput,
): KayaIdentityResult {
  const population = parsePos(input.population, 'population');
  const gdpPerCapita = parsePos(input.gdpPerCapita, 'GDP per capita');
  const energyIntensity = parsePos(
    input.energyIntensity,
    'energy intensity of GDP',
  );
  const carbonFootprint = parsePos(
    input.carbonFootprint,
    'energy carbon footprint',
  );

  const impactCo2 =
    population * gdpPerCapita * energyIntensity * carbonFootprint;

  return {
    impactCo2: round(impactCo2, 0),
    interpretation: `Kaya impact ≈ ${round(impactCo2, 0).toLocaleString()} CO₂ units (P×GDP/capita×E/GDP×CO₂/E).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
