import {
  DISCLAIMER,
  MODEL_NOTE,
  RUST_MATERIALS,
  type RustDecayResult,
  type RustMaterialConfig,
  type RustMaterialId,
} from './types';

export function getMaterialConfig(
  id: RustMaterialId
): RustMaterialConfig | undefined {
  return RUST_MATERIALS.find((m) => m.id === id);
}

export function getMaterialDecayDuration(id: RustMaterialId): number {
  const m = getMaterialConfig(id);
  if (!m) throw new Error(`Unknown material: ${id}`);
  return m.fullDecayHours;
}

export function calculateHealthPercentage(
  current: number,
  maximum: number
): number {
  if (maximum <= 0) return 0;
  return (current / maximum) * 100;
}

export function calculateRemainingDecayTime(
  fullDecayHours: number,
  healthPercent: number
): number {
  if (healthPercent <= 0) return 0;
  if (fullDecayHours <= 0) return 0;
  return fullDecayHours * (healthPercent / 100);
}

/** Format hours into a compact human string. */
export function formatDecayDuration(hours: number): string {
  if (!(hours > 0) || !Number.isFinite(hours)) return '0 minutes';

  const totalMinutes = Math.round(hours * 60);
  if (totalMinutes < 1) {
    const secs = Math.max(1, Math.round(hours * 3600));
    return secs === 1 ? '1 second' : `${secs} seconds`;
  }
  if (totalMinutes < 60) {
    return totalMinutes === 1 ? '1 minute' : `${totalMinutes} minutes`;
  }

  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  const hPart = h === 1 ? '1 hour' : `${h} hours`;
  if (m === 0) return hPart;
  const mPart = m === 1 ? '1 minute' : `${m} minutes`;
  return `${hPart} ${mPart}`;
}

export function calculateDecayEstimate(
  materialId: RustMaterialId,
  healthPercent: number
): RustDecayResult {
  const material = getMaterialConfig(materialId);
  if (!material) {
    throw new Error(`Unknown material: ${materialId}`);
  }
  const fullDecayHours = material.fullDecayHours;
  const remainingHours = calculateRemainingDecayTime(
    fullDecayHours,
    healthPercent
  );
  const formattedDuration = formatDecayDuration(remainingHours);

  return {
    materialId,
    materialLabel: material.label,
    healthPercent,
    fullDecayHours,
    remainingHours,
    remainingSeconds: remainingHours * 3600,
    formattedDuration,
    summaryText: `${material.label} @ ${healthPercent}% → ${formattedDuration} (of ${formatDecayDuration(fullDecayHours)} full)`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: RustDecayResult,
  pageUrl: string
): string {
  return [result.summaryText, result.disclaimer, pageUrl].join('\n');
}
