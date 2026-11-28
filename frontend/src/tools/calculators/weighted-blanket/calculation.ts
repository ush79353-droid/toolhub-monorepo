/**
 * Weighted blanket sizing — pure functions, kg base.
 * W_blanket = W_body × (P/100). Couple uses combined weight.
 * Commercial sizes matched by absolute kg distance; ties prefer lighter.
 */

import type {
  BlanketCommercialSize,
  BlanketMode,
  PreferencePreset,
  WeightUnit,
  WeightedBlanketResult,
} from './types';
import { MODE_LABELS, PRESET_PERCENTS } from './types';

export const KG_PER_LB = 0.45359237;
export const LB_PER_KG = 1 / KG_PER_LB;

/** Common retail sizes (lb → kg via exact constant). */
export const COMMERCIAL_SIZES_LB: readonly number[] = [
  5, 7, 10, 12, 15, 20, 25, 30,
];

export function convertLbToKg(lb: number): number {
  return lb * KG_PER_LB;
}

export function convertKgToLb(kg: number): number {
  return kg * LB_PER_KG;
}

export function convertWeight(
  value: number,
  from: WeightUnit,
  to: WeightUnit,
): number {
  if (from === to) return value;
  if (from === 'kg') return convertKgToLb(value);
  return convertLbToKg(value);
}

export function toKg(value: number, unit: WeightUnit): number {
  return unit === 'kg' ? value : convertLbToKg(value);
}

export function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function formatKg(kg: number, digits = 2): string {
  return `${fmt(kg, digits)} kg`;
}

export function formatLb(kg: number, digits = 2): string {
  return `${fmt(convertKgToLb(kg), digits)} lb`;
}

export function getCommercialSizes(): BlanketCommercialSize[] {
  return COMMERCIAL_SIZES_LB.map((weightLb) => {
    const weightKg = convertLbToKg(weightLb);
    return {
      weightLb,
      weightKg,
      label: `${weightLb} lb (${fmt(weightKg, 2)} kg)`,
    };
  });
}

export function resolvePreferencePercent(
  preset: PreferencePreset,
  customPercent: number | null,
): number | null {
  if (preset === 'custom') return customPercent;
  return PRESET_PERCENTS[preset];
}

export function calculateSingleBlanketWeight(
  personKg: number,
  percent: number,
): number {
  return personKg * (percent / 100);
}

export function calculateCoupleBlanketWeight(
  person1Kg: number,
  person2Kg: number,
  percent: number,
): { combinedKg: number; blanketKg: number } {
  const combinedKg = person1Kg + person2Kg;
  return {
    combinedKg,
    blanketKg: combinedKg * (percent / 100),
  };
}

/**
 * Closest commercial size by |Δkg|. On equal distance, prefer the lighter size.
 */
export function findClosestCommercialSize(
  estimateKg: number,
  sizes: BlanketCommercialSize[] = getCommercialSizes(),
): BlanketCommercialSize | null {
  if (sizes.length === 0) return null;
  let best = sizes[0]!;
  let bestDist = Math.abs(best.weightKg - estimateKg);
  for (let i = 1; i < sizes.length; i++) {
    const s = sizes[i]!;
    const d = Math.abs(s.weightKg - estimateKg);
    if (d < bestDist - 1e-12) {
      best = s;
      bestDist = d;
    } else if (Math.abs(d - bestDist) <= 1e-12 && s.weightKg < best.weightKg) {
      best = s;
      bestDist = d;
    }
  }
  return best;
}

export function getCommercialSizeAlternatives(
  estimateKg: number,
  closest: BlanketCommercialSize | null,
  sizes: BlanketCommercialSize[] = getCommercialSizes(),
): { lighter: BlanketCommercialSize | null; heavier: BlanketCommercialSize | null } {
  if (!closest) return { lighter: null, heavier: null };
  const lighter =
    [...sizes]
      .filter((s) => s.weightKg < closest.weightKg - 1e-12)
      .sort((a, b) => b.weightKg - a.weightKg)[0] ?? null;
  const heavier =
    [...sizes]
      .filter((s) => s.weightKg > closest.weightKg + 1e-12)
      .sort((a, b) => a.weightKg - b.weightKg)[0] ?? null;
  // Prefer alternatives around the estimate when closest is far
  void estimateKg;
  return { lighter, heavier };
}

export function getBlanketSafetyGuidance(args: {
  person1Kg: number;
  person2Kg: number | null;
  mode: BlanketMode;
  percent: number;
}): { blocked: boolean; warnings: string[]; fitNotes: string[] } {
  const warnings: string[] = [];
  const fitNotes: string[] = [
    'This estimate is a starting point for shopping, not a medical recommendation.',
    'Choose a blanket you can remove independently without help.',
    'Never cover the head or face; stop if breathing feels restricted or you overheat.',
  ];
  let blocked = false;

  const minKg = Math.min(
    args.person1Kg,
    args.person2Kg != null ? args.person2Kg : args.person1Kg,
  );

  // Pediatric / very low body weight — do not give an adult shopping recommendation
  if (minKg < 25) {
    blocked = true;
    warnings.push(
      'Body weight is too low for an adult-oriented weighted-blanket shopping estimate. Do not place weighted blankets on infants. For children, ask a qualified clinician before use.',
    );
  } else if (minKg < 40) {
    warnings.push(
      'Lower body weights need extra caution — consult a healthcare professional before using a weighted blanket, especially for children or teens.',
    );
  }

  if (args.percent >= 12) {
    warnings.push(
      'Heavier preference (≥12%) increases load — comfort and ability to remove the blanket matter more than matching a percentage.',
    );
  }

  if (args.mode === 'couple' && args.person2Kg != null) {
    const ratio =
      Math.max(args.person1Kg, args.person2Kg) /
      Math.min(args.person1Kg, args.person2Kg);
    if (ratio >= 1.35) {
      fitNotes.push(
        'Large body-weight difference — a shared blanket may feel too heavy for the lighter person; consider separate blankets.',
      );
    }
    fitNotes.push(
      'A combined-weight estimate does not guarantee equal pressure or suitability for both people.',
    );
  }

  warnings.push(
    'Weighted blankets are not proven medical treatments for anxiety, insomnia, or other conditions.',
  );

  return { blocked, warnings, fitNotes };
}

export function calculateWeightedBlanket(args: {
  mode: BlanketMode;
  person1Kg: number;
  person2Kg: number | null;
  preferencePercent: number;
}): WeightedBlanketResult {
  const { mode, person1Kg, person2Kg, preferencePercent } = args;
  const safety = getBlanketSafetyGuidance({
    person1Kg,
    person2Kg,
    mode,
    percent: preferencePercent,
  });

  const formulaSteps: string[] = [
    `Mode: ${MODE_LABELS[mode]}`,
    `Preference P = ${fmt(preferencePercent, 1)}%`,
  ];

  let totalBodyWeightKg = person1Kg;
  let estimatedBlanketWeightKg = 0;
  let individual2Kg: number | null = null;

  const individual1Kg = calculateSingleBlanketWeight(
    person1Kg,
    preferencePercent,
  );

  if (mode === 'couple' && person2Kg != null) {
    const c = calculateCoupleBlanketWeight(
      person1Kg,
      person2Kg,
      preferencePercent,
    );
    totalBodyWeightKg = c.combinedKg;
    estimatedBlanketWeightKg = c.blanketKg;
    individual2Kg = calculateSingleBlanketWeight(
      person2Kg,
      preferencePercent,
    );
    formulaSteps.push(
      `W₁ = ${fmt(person1Kg, 2)} kg · W₂ = ${fmt(person2Kg, 2)} kg`,
    );
    formulaSteps.push(
      `W_combined = ${fmt(totalBodyWeightKg, 2)} kg`,
    );
    formulaSteps.push(
      `W_blanket = ${fmt(totalBodyWeightKg, 2)} × ${fmt(preferencePercent / 100, 3)} = ${fmt(estimatedBlanketWeightKg, 2)} kg`,
    );
  } else {
    estimatedBlanketWeightKg = individual1Kg;
    formulaSteps.push(`W_person = ${fmt(person1Kg, 2)} kg`);
    formulaSteps.push(
      `W_blanket = ${fmt(person1Kg, 2)} × ${fmt(preferencePercent / 100, 3)} = ${fmt(estimatedBlanketWeightKg, 2)} kg`,
    );
  }

  const shoppingRangeMinKg = estimatedBlanketWeightKg * 0.9;
  const shoppingRangeMaxKg = estimatedBlanketWeightKg * 1.1;

  let closest: BlanketCommercialSize | null = null;
  let lighter: BlanketCommercialSize | null = null;
  let heavier: BlanketCommercialSize | null = null;

  if (!safety.blocked) {
    closest = findClosestCommercialSize(estimatedBlanketWeightKg);
    const alts = getCommercialSizeAlternatives(
      estimatedBlanketWeightKg,
      closest,
    );
    lighter = alts.lighter;
    heavier = alts.heavier;
    if (closest) {
      formulaSteps.push(
        `Closest retail ≈ ${closest.label} (Δ ${fmt(Math.abs(closest.weightKg - estimatedBlanketWeightKg), 2)} kg)`,
      );
    }
  }

  let suggestSeparateBlankets = false;
  if (mode === 'couple' && person2Kg != null) {
    const ratio =
      Math.max(person1Kg, person2Kg) / Math.min(person1Kg, person2Kg);
    suggestSeparateBlankets = ratio >= 1.35;
  }

  const estimatedBlanketWeightLb = convertKgToLb(estimatedBlanketWeightKg);

  const explanation = safety.blocked
    ? 'No adult shopping estimate — review the safety guidance below.'
    : `${MODE_LABELS[mode]} estimate at ${fmt(preferencePercent, 1)}% of body weight ≈ ${formatKg(estimatedBlanketWeightKg)} (${formatLb(estimatedBlanketWeightKg)}).`;

  return {
    mode,
    person1Kg,
    person2Kg,
    totalBodyWeightKg,
    preferencePercent,
    estimatedBlanketWeightKg,
    estimatedBlanketWeightLb,
    individual1Kg,
    individual2Kg,
    shoppingRangeMinKg,
    shoppingRangeMaxKg,
    closest,
    lighter,
    heavier,
    suggestSeparateBlankets,
    safetyBlocked: safety.blocked,
    explanation,
    fitNotes: safety.fitNotes,
    warnings: safety.warnings,
    formulaSteps,
  };
}
