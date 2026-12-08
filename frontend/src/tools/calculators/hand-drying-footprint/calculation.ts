import {
  G_CO2_PER_TREE,
  SYSTEMS,
  TOWELS_PER_TREE,
  type HandDryingFootprintInput,
  type HandDryingFootprintResult,
} from './types';

/**
 * Omni Hand dryers vs paper towels / Hand drying footprint.
 * Paper: towels/day = staff×staff_times×towels + customers×customer_times×towels
 * yearly towels = workdays × towels/day
 * carbon_g = factor × yearly_towels
 * trees_cut = yearly_towels / 25000
 * trees_absorb = carbon_g / 21772.43
 * Dryers: carbon_g = factor × workdays × Σ(people×times×(seconds/ref_seconds))
 * https://www.omnicalculator.com/ecology/hand-dryers-vs-paper-towels
 */

export const SOURCE_NOTE =
  'Omni hand-drying LCA factors (g CO₂e), 25,000 towels/tree, and 21,772.43 g CO₂e/tree absorption.';

export const DISCLAIMER =
  'Educational LCA-style comparison only — not a site energy audit or forestry inventory.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parseNonNeg(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`${label} must be zero or greater.`);
  }
  return n;
}

function parsePos(raw: string, label: string): number {
  const n = parseNonNeg(raw, label);
  if (!(n > 0)) throw new Error(`${label} must be positive.`);
  return n;
}

export function calculateHandDryingFootprint(
  input: HandDryingFootprintInput,
): HandDryingFootprintResult {
  const system = SYSTEMS.find((s) => s.id === input.systemId);
  if (!system) throw new Error('Select a hand drying system.');

  let towelsPerDay: number | null = null;
  let towelsPerYear: number | null = null;
  let carbonG: number;
  let treesCutPerYear: number | null = null;

  if (input.needMode === 'office') {
    const staff = parseNonNeg(input.officeStaff, 'number of staff');
    const staffTimes = parsePos(input.staffTimes, 'staff drying frequency');
    const customers = parseNonNeg(input.customers, 'customers');
    const customerTimes = parsePos(
      input.customerTimes,
      'customer drying frequency',
    );
    const workdays = parsePos(input.workdays, 'workdays per year');
    const towelsPerDry = parsePos(input.towelsPerDry, 'towels per dry');

    const driesPerDay = staff * staffTimes + customers * customerTimes;

    if (system.kind === 'paper' || system.kind === 'cotton') {
      const perDry = system.kind === 'cotton' ? 1 : towelsPerDry;
      towelsPerDay = driesPerDay * perDry;
      towelsPerYear = workdays * towelsPerDay;
      carbonG = system.factor * towelsPerYear;
      treesCutPerYear = towelsPerYear / TOWELS_PER_TREE;
    } else if (system.kind === 'dryer') {
      // Omni: factor × workdays × Σ(people×times×(seconds/ref)); defaults seconds=ref → 1.
      carbonG = system.factor * workdays * driesPerDay;
    } else {
      carbonG = 0;
    }
  } else {
    const washes = parsePos(input.individualWashes, 'hand washes per year');
    const towelsPerDry = parsePos(input.towelsPerDry, 'towels per dry');
    if (system.kind === 'paper' || system.kind === 'cotton') {
      const perDry = system.kind === 'cotton' ? 1 : towelsPerDry;
      towelsPerYear = washes * perDry;
      towelsPerDay = null;
      carbonG = system.factor * towelsPerYear;
      treesCutPerYear = towelsPerYear / TOWELS_PER_TREE;
    } else if (system.kind === 'dryer') {
      carbonG = system.factor * washes;
    } else {
      carbonG = 0;
    }
  }

  const carbonKgPerYear = carbonG / 1000;
  const treesToAbsorb = carbonG / G_CO2_PER_TREE;

  return {
    systemName: system.name,
    towelsPerDay: towelsPerDay == null ? null : round(towelsPerDay, 0),
    towelsPerYear: towelsPerYear == null ? null : round(towelsPerYear, 0),
    carbonKgPerYear: round(carbonKgPerYear, 2),
    treesToAbsorb: round(treesToAbsorb, 2),
    treesCutPerYear:
      treesCutPerYear == null ? null : round(treesCutPerYear, 2),
    interpretation: `${system.name}: ≈ ${round(carbonKgPerYear, 2)} kg CO₂e/year; ~${round(treesToAbsorb, 2)} trees to absorb${
      treesCutPerYear != null
        ? `; ~${round(treesCutPerYear, 2)} trees cut for paper`
        : ''
    }.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
