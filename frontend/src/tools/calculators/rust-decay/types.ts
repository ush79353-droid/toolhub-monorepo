/**
 * Rust Decay Calculator — proportional remaining time from material + health %.
 *
 * Durations are illustrative defaults (not server guarantees). TC upkeep and
 * server settings can change real decay.
 */

export type RustMaterialId =
  | 'twig'
  | 'wood'
  | 'stone'
  | 'sheet-metal'
  | 'armored';

export interface RustMaterialConfig {
  id: RustMaterialId;
  label: string;
  /** Full decay duration at 100% health, in hours. */
  fullDecayHours: number;
  maxHealth: number;
  description: string;
}

/** Central material table — illustrative reference values. */
export const RUST_MATERIALS: readonly RustMaterialConfig[] = [
  {
    id: 'twig',
    label: 'Twig',
    fullDecayHours: 1,
    maxHealth: 100,
    description: 'Fastest decay; early-game frames.',
  },
  {
    id: 'wood',
    label: 'Wood',
    fullDecayHours: 3,
    maxHealth: 100,
    description: 'Common early walls and floors.',
  },
  {
    id: 'stone',
    label: 'Stone',
    fullDecayHours: 5,
    maxHealth: 100,
    description: 'Mid-tier building material.',
  },
  {
    id: 'sheet-metal',
    label: 'Sheet metal',
    fullDecayHours: 8,
    maxHealth: 100,
    description: 'Stronger metal tier.',
  },
  {
    id: 'armored',
    label: 'Armored',
    fullDecayHours: 12,
    maxHealth: 100,
    description: 'Slowest illustrative decay among presets.',
  },
] as const;

export const MODEL_NOTE =
  'Tr = Td × (H/100). Td is the configured full-material duration; H is health %. Simplified proportional estimate—not an exact Rust server timer. TC upkeep, cupboard coverage, and server rates override this.';

export const DISCLAIMER =
  'Illustrative estimate only. Real decay depends on Tool Cupboard upkeep, building privilege, material, and server configuration.';

export const GUIDANCE_NOTE =
  'Pick a building material and enter current health %. Remaining decay time updates from the configured full duration.';

export interface RustDecayInput {
  materialId: RustMaterialId;
  health: string;
}

export interface RustDecayResult {
  materialId: RustMaterialId;
  materialLabel: string;
  healthPercent: number;
  fullDecayHours: number;
  remainingHours: number;
  remainingSeconds: number;
  formattedDuration: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type RdFieldErrors = {
  form?: string;
  materialId?: string;
  health?: string;
};

export function createEmptyInput(): RustDecayInput {
  return {
    materialId: 'wood',
    health: '50',
  };
}

export function createBlankInput(): RustDecayInput {
  return {
    materialId: 'wood',
    health: '',
  };
}
