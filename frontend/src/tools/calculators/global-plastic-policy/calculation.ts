import {
  CO2_T_PER_T_PLASTIC,
  POLICIES,
  REGIONS,
} from './presets';
import type {
  GlobalPlasticPolicyInput,
  GlobalPlasticPolicyResult,
} from './types';

/**
 * Omni Global Plastic Policy (region fate table + policy cut fractions).
 * waste_Mt = recycled + landfilled + mismanaged + incinerated
 * CO2_Mt = 0.75 × waste_Mt
 * Policy cuts waste by Omni fractions (ban 60%, reduce/recycle 45%, producer 10%)
 * or a custom %; ocean avoided ≈ cut% × ocean tonnes.
 * https://www.omnicalculator.com/ecology/global-plastic-policy
 */

export const SOURCE_NOTE =
  'Omni Global Plastic Policy region plastic-fate table and policy cut fractions (ban 60%, reduce/recycle 45%, producer 10%).';

export const DISCLAIMER =
  'Illustrative scenario only — policy effectiveness is Omni’s simplified lever, not a guaranteed forecast for any jurisdiction.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateGlobalPlasticPolicy(
  input: GlobalPlasticPolicyInput,
): GlobalPlasticPolicyResult {
  const region = REGIONS.find((r) => r.id === input.regionId);
  if (!region) throw new Error('Select a region.');

  const wasteGeneratedMt =
    region.recycled +
    region.landfilled +
    region.mismanaged +
    region.incinerated;
  const baselineCo2Mt = CO2_T_PER_T_PLASTIC * wasteGeneratedMt;

  let cutFraction: number;
  let policyName: string;

  if (input.useCustom) {
    const raw = input.customCutPercent.trim();
    if (!raw) throw new Error('Enter a custom policy cut %.');
    const pct = Number(raw);
    if (!Number.isFinite(pct) || pct < 0 || pct > 100) {
      throw new Error('Custom policy cut must be 0–100%.');
    }
    cutFraction = pct / 100;
    policyName = `Custom policy (${pct}%)`;
  } else {
    const policy = POLICIES.find((p) => p.id === input.policyId);
    if (!policy) throw new Error('Select a plastic policy.');
    cutFraction = policy.wasteCut;
    policyName = policy.name;
  }

  const wasteCutMt = wasteGeneratedMt * cutFraction;
  const wasteAfterMt = wasteGeneratedMt - wasteCutMt;
  const co2AfterMt = CO2_T_PER_T_PLASTIC * wasteAfterMt;
  const co2AvoidedMt = baselineCo2Mt - co2AfterMt;
  const oceanTonnesAvoided = region.oceanTonnes * cutFraction;

  return {
    regionName: region.name,
    wasteGeneratedMt: round(wasteGeneratedMt, 1),
    baselineCo2Mt: round(baselineCo2Mt, 1),
    policyName,
    wasteCutMt: round(wasteCutMt, 1),
    wasteAfterMt: round(wasteAfterMt, 1),
    co2AfterMt: round(co2AfterMt, 1),
    co2AvoidedMt: round(co2AvoidedMt, 1),
    oceanTonnesBaseline: region.oceanTonnes,
    oceanTonnesAvoided: round(oceanTonnesAvoided, 0),
    interpretation: `${region.name}: ${round(wasteGeneratedMt, 1)} Mt waste/year. ${policyName} cuts ≈ ${round(wasteCutMt, 1)} Mt (→ ${round(wasteAfterMt, 1)} Mt) and ≈ ${round(co2AvoidedMt, 1)} Mt CO₂; ocean plastics avoided ≈ ${round(oceanTonnesAvoided, 0).toLocaleString()} t.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
