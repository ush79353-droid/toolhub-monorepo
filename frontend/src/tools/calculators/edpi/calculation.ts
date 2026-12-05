/**
 * eDPI Calculator — pure engine.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  getGameConfig,
  type EdpiResult,
  type GameType,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

/** Fortnite percentage: eDPI = DPI × (sens / 100) */
export function calculateFortniteEdpi(dpi: number, sensPct: number): number {
  return clean(dpi * (sensPct / 100));
}

/** CS:GO / CS2: eDPI = DPI × sens */
export function calculateCsEdpi(dpi: number, sens: number): number {
  return clean(dpi * sens);
}

/** Valorant: eDPI = DPI × sens */
export function calculateValorantEdpi(dpi: number, sens: number): number {
  return clean(dpi * sens);
}

/** Custom: eDPI = DPI × sens (no % conversion) */
export function calculateCustomEdpi(dpi: number, sens: number): number {
  return clean(dpi * sens);
}

export function calculateEdpi(
  game: GameType,
  dpi: number,
  sensitivity: number
): number {
  switch (game) {
    case 'fortnite':
      return calculateFortniteEdpi(dpi, sensitivity);
    case 'csgo':
      return calculateCsEdpi(dpi, sensitivity);
    case 'valorant':
      return calculateValorantEdpi(dpi, sensitivity);
    case 'custom':
      return calculateCustomEdpi(dpi, sensitivity);
  }
}

export function formatEdpiResult(edpi: number): string {
  if (!Number.isFinite(edpi)) return '—';
  return `${Number(edpi.toPrecision(8))} eDPI`;
}

export function formatSensitivityDisplay(
  sensitivity: number,
  usesPercent: boolean
): string {
  if (!Number.isFinite(sensitivity)) return '—';
  const v = Number(sensitivity.toPrecision(8));
  return usesPercent ? `${v}%` : String(v);
}

export function generateEdpiResult(opts: {
  game: GameType;
  dpi: number;
  sensitivity: number;
}): EdpiResult {
  const cfg = getGameConfig(opts.game);
  const edpi = calculateEdpi(opts.game, opts.dpi, opts.sensitivity);

  return {
    edpi,
    dpi: opts.dpi,
    sensitivity: opts.sensitivity,
    game: opts.game,
    gameLabel: cfg.label,
    formulaLabel: cfg.formulaLabel,
    usesPercent: cfg.usesPercent,
    displayEdpi: formatEdpiResult(edpi),
    displayDpi: `${Number(opts.dpi.toPrecision(8))} DPI`,
    displaySensitivity: formatSensitivityDisplay(
      opts.sensitivity,
      cfg.usesPercent
    ),
    summaryText: [
      'eDPI Calculator',
      `Game: ${cfg.label}`,
      `Mouse DPI: ${Number(opts.dpi.toPrecision(8))}`,
      `Sensitivity: ${formatSensitivityDisplay(opts.sensitivity, cfg.usesPercent)}`,
      `Formula: ${cfg.formulaLabel}`,
      `Result: ${formatEdpiResult(edpi)}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: EdpiResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
