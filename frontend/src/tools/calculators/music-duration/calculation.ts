import {
  BEAT_UNITS,
  BEAT_UNIT_WHOLE_FRACTION,
  DISCLAIMER,
  MODEL_NOTE,
  TEMPO_PRESETS,
  TIME_SIGNATURES,
  type BeatUnitId,
  type DurationParts,
  type MusicDurationInput,
  type MusicDurationResult,
  type TimeSignatureId,
} from './types';

export function trimNum(n: number, maxDecimals: number): string {
  if (!Number.isFinite(n)) return '—';
  const fixed = n.toFixed(maxDecimals);
  return fixed.replace(/\.?0+$/, '');
}

export function parseSignature(
  input: Pick<
    MusicDurationInput,
    'timeSignature' | 'customNumerator' | 'customDenominator'
  >,
): { numerator: number; denominator: number; label: string } {
  if (input.timeSignature === 'custom') {
    const numerator = Number.parseInt(input.customNumerator.trim(), 10);
    const denominator = Number.parseInt(input.customDenominator.trim(), 10);
    return {
      numerator,
      denominator,
      label: `${numerator}/${denominator}`,
    };
  }
  const row = TIME_SIGNATURES.find((t) => t.id === input.timeSignature);
  if (!row) {
    return { numerator: 4, denominator: 4, label: '4/4' };
  }
  return {
    numerator: row.numerator,
    denominator: row.denominator,
    label: row.label,
  };
}

/** Q = N × 4/D — quarter-note equivalents in one measure. */
export function quarterEquivalentsPerMeasure(
  numerator: number,
  denominator: number,
): number {
  return numerator * (4 / denominator);
}

/**
 * Beats per measure when BPM counts `beatUnit`.
 * = (N/D) / unitWholeFraction
 */
export function beatsPerMeasure(
  numerator: number,
  denominator: number,
  beatUnit: BeatUnitId,
): number {
  const unitFrac = BEAT_UNIT_WHOLE_FRACTION[beatUnit];
  return numerator / denominator / unitFrac;
}

export function beatDurationSeconds(bpm: number): number {
  return 60 / bpm;
}

export function measureDurationSeconds(
  bpm: number,
  numerator: number,
  denominator: number,
  beatUnit: BeatUnitId,
): number {
  return beatsPerMeasure(numerator, denominator, beatUnit) * beatDurationSeconds(bpm);
}

export function totalDurationSeconds(
  measures: number,
  bpm: number,
  numerator: number,
  denominator: number,
  beatUnit: BeatUnitId,
): number {
  return measures * measureDurationSeconds(bpm, numerator, denominator, beatUnit);
}

/** Split total seconds into h/m/s/ms without float drift in the display parts. */
export function formatDurationParts(totalSeconds: number): DurationParts {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    return {
      totalSeconds: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
      clock: '00:00:00.000',
      phrase: '0 seconds',
    };
  }

  const totalMs = Math.round(totalSeconds * 1000);
  const hours = Math.floor(totalMs / 3_600_000);
  const minutes = Math.floor((totalMs % 3_600_000) / 60_000);
  const seconds = Math.floor((totalMs % 60_000) / 1000);
  const milliseconds = totalMs % 1000;

  const pad2 = (n: number) => String(n).padStart(2, '0');
  const pad3 = (n: number) => String(n).padStart(3, '0');
  const clock =
    hours > 0
      ? `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}.${pad3(milliseconds)}`
      : `${pad2(minutes)}:${pad2(seconds)}.${pad3(milliseconds)}`;

  const chunks: string[] = [];
  if (hours > 0) chunks.push(`${hours} hour${hours === 1 ? '' : 's'}`);
  if (minutes > 0) chunks.push(`${minutes} minute${minutes === 1 ? '' : 's'}`);
  if (seconds > 0 || (hours === 0 && minutes === 0 && milliseconds === 0)) {
    chunks.push(`${seconds} second${seconds === 1 ? '' : 's'}`);
  }
  if (milliseconds > 0 && hours === 0 && minutes === 0 && seconds === 0) {
    chunks.push(`${milliseconds} millisecond${milliseconds === 1 ? '' : 's'}`);
  } else if (milliseconds > 0 && totalSeconds < 60) {
    // keep phrase simple for short clips with fractional seconds
    chunks[chunks.length - 1] = `${trimNum(totalSeconds, 3)} seconds`;
  }

  let phrase = chunks.join(' ');
  if (hours === 0 && minutes > 0 && seconds === 0 && milliseconds === 0) {
    phrase = `${minutes} minute${minutes === 1 ? '' : 's'}`;
  }
  if (hours === 0 && minutes === 0 && seconds > 0 && milliseconds === 0) {
    phrase = `${seconds} second${seconds === 1 ? '' : 's'}`;
  }
  if (
    hours === 0 &&
    minutes > 0 &&
    seconds > 0 &&
    milliseconds === 0
  ) {
    phrase = `${minutes} minute${minutes === 1 ? '' : 's'} ${seconds} second${seconds === 1 ? '' : 's'}`;
  }

  return {
    totalSeconds,
    hours,
    minutes,
    seconds,
    milliseconds,
    clock,
    phrase,
  };
}

export function classifyTempo(bpm: number): string {
  if (!Number.isFinite(bpm) || bpm <= 0) return '—';
  if (bpm < 25) return 'Extremely slow';
  if (bpm < 45) return 'Grave (approx.)';
  if (bpm < 60) return 'Largo (approx.)';
  if (bpm < 66) return 'Lento (approx.)';
  if (bpm < 76) return 'Adagio (approx.)';
  if (bpm < 108) return 'Andante (approx.)';
  if (bpm < 120) return 'Moderato (approx.)';
  if (bpm < 156) return 'Allegro (approx.)';
  if (bpm < 176) return 'Vivace (approx.)';
  if (bpm <= 200) return 'Presto (approx.)';
  return 'Prestissimo (approx.)';
}

export function calculateMusicDuration(args: {
  bpm: number;
  measures: number;
  numerator: number;
  denominator: number;
  timeSignatureLabel: string;
  beatUnit: BeatUnitId;
}): MusicDurationResult {
  const {
    bpm,
    measures,
    numerator,
    denominator,
    timeSignatureLabel,
    beatUnit,
  } = args;

  const beatUnitLabel =
    BEAT_UNITS.find((b) => b.id === beatUnit)?.label ?? beatUnit;
  const q = quarterEquivalentsPerMeasure(numerator, denominator);
  const bpmBeats = beatsPerMeasure(numerator, denominator, beatUnit);
  const beatSec = beatDurationSeconds(bpm);
  const measureSec = measureDurationSeconds(
    bpm,
    numerator,
    denominator,
    beatUnit,
  );
  const totalSec = totalDurationSeconds(
    measures,
    bpm,
    numerator,
    denominator,
    beatUnit,
  );
  const parts = formatDurationParts(totalSec);
  const tempoLabel = classifyTempo(bpm);
  const totalBeats = measures * bpmBeats;
  const totalQ = measures * q;

  const interpretation = `${measures} measure${measures === 1 ? '' : 's'} of ${timeSignatureLabel} at ${trimNum(bpm, 4)} ${beatUnitLabel.toLowerCase()} BPM (${tempoLabel}) lasts ${parts.phrase} (${trimNum(totalSec, 6)} s). Each measure is ${trimNum(measureSec, 6)} s with ${trimNum(bpmBeats, 6)} beat${bpmBeats === 1 ? '' : 's'} in the selected unit (${trimNum(q, 6)} quarter-note equivalents).`;

  const summaryText = [
    `Duration: ${parts.phrase}`,
    `Clock: ${parts.clock}`,
    `Total seconds: ${trimNum(totalSec, 6)}`,
    `Measures: ${measures}`,
    `Time signature: ${timeSignatureLabel}`,
    `Tempo: ${trimNum(bpm, 4)} BPM (${beatUnitLabel})`,
    `Beats/measure: ${trimNum(bpmBeats, 6)}`,
    `Quarter equivalents/measure: ${trimNum(q, 6)}`,
  ].join('\n');

  return {
    bpm,
    timeSignatureLabel,
    numerator,
    denominator,
    beatUnit,
    beatUnitLabel,
    measures,
    writtenBeatsPerMeasure: numerator,
    beatsPerMeasure: bpmBeats,
    quarterEquivalentsPerMeasure: q,
    totalBeats,
    totalQuarterEquivalents: totalQ,
    measureDurationSeconds: measureSec,
    beatDurationSeconds: beatSec,
    totalSeconds: totalSec,
    parts,
    tempoLabel,
    interpretation,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateFromInput(
  input: MusicDurationInput,
  parsed: {
    bpm: number;
    measures: number;
    numerator: number;
    denominator: number;
    label: string;
  },
): MusicDurationResult {
  return calculateMusicDuration({
    bpm: parsed.bpm,
    measures: parsed.measures,
    numerator: parsed.numerator,
    denominator: parsed.denominator,
    timeSignatureLabel: parsed.label,
    beatUnit: input.beatUnit,
  });
}

export function formatResultSummary(
  result: MusicDurationResult,
  pageUrl: string,
): string {
  return `${result.summaryText}\n${pageUrl}`;
}

export function bpmForPreset(id: string): number | null {
  const row = TEMPO_PRESETS.find((p) => p.id === id);
  if (!row || row.id === 'manual') return null;
  return row.bpm;
}

export function isCompoundSignature(id: TimeSignatureId): boolean {
  return id === '6/8' || id === '9/8' || id === '12/8';
}
