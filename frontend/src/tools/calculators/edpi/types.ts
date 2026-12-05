/**
 * eDPI Calculator — types and defaults.
 */

export type GameType = 'fortnite' | 'csgo' | 'valorant' | 'custom';

export const GAME_OPTIONS: readonly {
  value: GameType;
  label: string;
  sensitivityHint: string;
  usesPercent: boolean;
  formulaLabel: string;
}[] = [
  {
    value: 'fortnite',
    label: 'Fortnite (%)',
    sensitivityHint: 'X-axis / look sensitivity as a percentage (0–100)',
    usesPercent: true,
    formulaLabel: 'eDPI = DPI × (Sensitivity / 100)',
  },
  {
    value: 'csgo',
    label: 'CS:GO / CS2',
    sensitivityHint: 'Numeric mouse sensitivity (e.g. 1.5)',
    usesPercent: false,
    formulaLabel: 'eDPI = DPI × Sensitivity',
  },
  {
    value: 'valorant',
    label: 'Valorant',
    sensitivityHint: 'Numeric general sensitivity (e.g. 0.4)',
    usesPercent: false,
    formulaLabel: 'eDPI = DPI × Sensitivity',
  },
  {
    value: 'custom',
    label: 'Custom',
    sensitivityHint: 'Numeric multiplier — no automatic % conversion',
    usesPercent: false,
    formulaLabel: 'eDPI = DPI × Sensitivity',
  },
];

export function getGameConfig(game: GameType) {
  return GAME_OPTIONS.find((g) => g.value === game) ?? GAME_OPTIONS[0];
}

export interface EdpiInput {
  game: GameType;
  mouseDpi: string;
  sensitivity: string;
  /** Informational only — not used in eDPI math */
  additionalOpen: boolean;
  noteHorizontal: string;
  noteVertical: string;
  noteTargeting: string;
  noteScope: string;
  noteZoom: string;
  noteCustom: string;
}

export interface EdpiResult {
  edpi: number;
  dpi: number;
  sensitivity: number;
  game: GameType;
  gameLabel: string;
  formulaLabel: string;
  usesPercent: boolean;
  displayEdpi: string;
  displayDpi: string;
  displaySensitivity: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type EdpiFieldErrors = {
  mouseDpi?: string;
  sensitivity?: string;
  form?: string;
};

export const GUIDANCE_NOTE =
  'Select your game, enter mouse DPI and in-game sensitivity. Fortnite (%) divides sensitivity by 100; CS2, Valorant, and Custom multiply DPI × sensitivity directly.';

export const MODEL_NOTE =
  'Scoped / ADS / zoom multipliers are informational only and are not multiplied into base eDPI.';

export const DISCLAIMER =
  'eDPI compares DPI × sensitivity within one game’s scale. Equal eDPI across different games does not guarantee identical physical aim.';

/** Fortnite default: 800 DPI × 10% → 80 eDPI */
export function createEmptyInput(): EdpiInput {
  return {
    game: 'fortnite',
    mouseDpi: '800',
    sensitivity: '10',
    additionalOpen: false,
    noteHorizontal: '',
    noteVertical: '',
    noteTargeting: '',
    noteScope: '',
    noteZoom: '',
    noteCustom: '',
  };
}

export function createBlankInput(): EdpiInput {
  return {
    game: 'fortnite',
    mouseDpi: '',
    sensitivity: '',
    additionalOpen: false,
    noteHorizontal: '',
    noteVertical: '',
    noteTargeting: '',
    noteScope: '',
    noteZoom: '',
    noteCustom: '',
  };
}
