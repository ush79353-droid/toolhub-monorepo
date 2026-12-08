import { findModel, findScale, type UserScale } from './models';
import type {
  AiWaterFootprintInput,
  AiWaterFootprintResult,
} from './types';

/**
 * Omni AI water footprint:
 * total_water_mL/day = water_mL_per_prompt × prompts/day × users
 * total_energy_Wh/day = energy_Wh_per_prompt × prompts/day × users
 * showers/year = (total_water × 365.25) / (90 × 1000)   // 90 L shower
 * bottles/year = (total_water × 365.25) / 500            // 500 mL bottle
 * https://www.omnicalculator.com/ecology/ai-water-footprint
 */

function round(n: number, d = 4): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateAiWaterFootprint(
  input: AiWaterFootprintInput,
): AiWaterFootprintResult {
  const model = findModel(input.modelId);
  if (!model) throw new Error('Select an AI model.');

  const q = Number(input.queriesPerDay.trim());
  if (!Number.isFinite(q) || !(q > 0)) {
    throw new Error('Queries per day must be a positive number.');
  }

  if (!input.userScale) {
    throw new Error('Select who to calculate the AI footprint for.');
  }
  const scale = findScale(input.userScale as UserScale);
  if (!scale) throw new Error('Select a valid user scale.');

  const waterMlPerDay = model.waterMlPerPrompt * q * scale.users;
  const energyWhPerDay = model.energyWhPerPrompt * q * scale.users;
  const showersPerYear = (waterMlPerDay * 365.25) / (90 * 1000);
  const bottlesPerYear = (waterMlPerDay * 365.25) / 500;

  return {
    users: scale.users,
    waterMlPerDay: round(waterMlPerDay, 2),
    energyWhPerDay: round(energyWhPerDay, 2),
    showersPerYear: round(showersPerYear, 4),
    bottlesPerYear: round(bottlesPerYear, 2),
    interpretation: `≈ ${round(waterMlPerDay, 2)} mL water/day and ${round(energyWhPerDay, 2)} Wh/day (${model.name}; ${scale.users.toLocaleString()} users).`,
    sourceNote: `Omni AI water footprint factors (${model.note}): ${model.waterMlPerPrompt} mL and ${model.energyWhPerPrompt} Wh per prompt.`,
    disclaimer:
      'Published Omni estimate only — provider methodology, geography, and models change; treat as uncertain.',
  };
}
