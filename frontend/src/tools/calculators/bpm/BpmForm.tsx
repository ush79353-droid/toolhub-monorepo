'use client';

import * as React from 'react';
import {
  formatMs,
  formatSeconds,
  trimNum,
} from './calculation';
import {
  BEAT_UNITS,
  GUIDANCE_NOTE,
  NOTE_LABELS,
  TIME_SIGNATURES,
  type BeatUnitId,
  type BpmFieldErrors,
  type BpmInput,
  type BpmResult,
  type TapTempoState,
  type TimeSignatureId,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: BpmInput;
  errors: BpmFieldErrors;
  result: BpmResult | null;
  tap: TapTempoState;
  onChange: (next: BpmInput) => void;
  onTap: () => void;
  onTapReset: () => void;
  onApplyTapBpm: () => void;
  onApplyCountBpm: () => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BpmForm({
  input,
  errors,
  result,
  tap,
  onChange,
  onTap,
  onTapReset,
  onApplyTapBpm,
  onApplyCountBpm,
}: Props) {
  const [pulse, setPulse] = React.useState(false);
  const patch = (partial: Partial<BpmInput>) =>
    onChange({ ...input, ...partial });

  const handleTap = () => {
    setPulse(true);
    window.setTimeout(() => setPulse(false), 120);
    onTap();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      handleTap();
    }
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      {/* Tap tempo */}
      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Tap to find BPM!</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Start tapping here to get BPM. Space or Enter also works.
        </p>
        <button
          type="button"
          className={`mt-3 flex h-28 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-primary/40 bg-white text-accent transition ${
            pulse ? 'scale-[0.98] bg-primary/10' : 'hover:bg-primary/5'
          }`}
          onClick={handleTap}
          onKeyDown={onKeyDown}
          aria-label="Tap to measure BPM"
        >
          <span className="text-3xl font-semibold tabular-nums text-primary">
            {tap.bpm != null ? trimNum(tap.bpm, 2) : '—'}
          </span>
          <span className="mt-1 text-xs text-muted-foreground">BPM estimate</span>
        </button>
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-muted-foreground sm:grid-cols-4">
          <div>
            Taps:{' '}
            <span className="font-medium text-accent">{tap.tapCount}</span>
          </div>
          <div>
            Avg:{' '}
            <span className="font-medium text-accent">
              {tap.averageIntervalMs != null
                ? formatMs(tap.averageIntervalMs)
                : '—'}
            </span>
          </div>
          <div>
            Last:{' '}
            <span className="font-medium text-accent">
              {tap.lastIntervalMs != null
                ? formatMs(tap.lastIntervalMs)
                : '—'}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-md border border-border px-2 py-1 text-xs text-accent hover:bg-muted"
              onClick={onTapReset}
            >
              Reset taps
            </button>
            <button
              type="button"
              className="rounded-md border border-primary/30 bg-primary/10 px-2 py-1 text-xs text-primary disabled:opacity-40"
              onClick={onApplyTapBpm}
              disabled={tap.bpm == null}
            >
              Use as BPM
            </button>
          </div>
        </div>
      </div>

      {/* Manual count */}
      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">
          Count beats over time
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bpm-count-beats">
              Beats counted
            </label>
            <input
              id="bpm-count-beats"
              className={inputClass}
              inputMode="decimal"
              value={input.countBeats}
              onChange={(e) => patch({ countBeats: e.target.value })}
              placeholder="e.g. 30"
            />
            <FieldError message={errors.countBeats} />
          </div>
          <div>
            <label className={labelClass} htmlFor="bpm-count-sec">
              Time (seconds)
            </label>
            <input
              id="bpm-count-sec"
              className={inputClass}
              inputMode="decimal"
              value={input.countSeconds}
              onChange={(e) => patch({ countSeconds: e.target.value })}
              placeholder="e.g. 15"
            />
            <FieldError message={errors.countSeconds} />
          </div>
        </div>
        <button
          type="button"
          className="h-10 rounded-lg border border-primary/30 bg-primary/10 px-3 text-sm font-medium text-primary disabled:opacity-40"
          onClick={onApplyCountBpm}
        >
          Apply counted BPM
        </button>
      </div>

      {/* BPM calculation */}
      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">BPM calculation</h3>
        <div>
          <label className={labelClass} htmlFor="bpm-time-sig">
            Time signature
          </label>
          <select
            id="bpm-time-sig"
            className={selectClass}
            value={input.timeSignature}
            onChange={(e) =>
              patch({ timeSignature: e.target.value as TimeSignatureId })
            }
          >
            {TIME_SIGNATURES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="bpm-beat-unit">
            Beat unit (what BPM counts)
          </label>
          <select
            id="bpm-beat-unit"
            className={selectClass}
            value={input.beatUnit}
            onChange={(e) =>
              patch({ beatUnit: e.target.value as BeatUnitId })
            }
          >
            {BEAT_UNITS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="bpm-value">
            BPM
          </label>
          <input
            id="bpm-value"
            className={inputClass}
            inputMode="decimal"
            value={input.bpm}
            onChange={(e) => patch({ bpm: e.target.value })}
          />
          <FieldError message={errors.bpm} />
        </div>

        {result ? (
          <div className="grid gap-2 sm:grid-cols-2">
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Bar duration</p>
              <p className="mt-1 text-sm font-semibold text-accent">
                {formatSeconds(result.barDurationSeconds)}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatMs(result.barDurationMs)}
              </p>
            </div>
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Beat duration</p>
              <p className="mt-1 text-sm font-semibold text-accent">
                {formatSeconds(result.beatDurationSeconds)}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatMs(result.beatDurationMs)}
              </p>
            </div>
          </div>
        ) : null}

        {result ? (
          <p className="text-xs text-muted-foreground">
            Tempo word: <span className="text-accent">{result.tempoLabel}</span>
          </p>
        ) : null}
      </div>

      {/* Notes duration */}
      <div className={`${sectionClass} space-y-2`}>
        <h3 className="text-sm font-semibold text-accent">Notes duration</h3>
        <p className="text-xs text-muted-foreground">
          Absolute note lengths for the current BPM and beat unit.
        </p>
        <ul className="divide-y divide-border rounded-lg border border-border bg-white">
          {(result?.notes ??
            NOTE_LABELS.map((n) => ({
              id: n.id,
              label: n.label,
              secondsLabel: '—',
              msLabel: '—',
            }))).map((n) => (
            <li
              key={n.id}
              className="flex items-center justify-between gap-2 px-3 py-2 text-sm"
            >
              <span className="text-accent">{n.label}</span>
              <span className="text-right font-mono text-xs text-muted-foreground">
                {n.secondsLabel}
                <span className="mx-1 text-border">·</span>
                {n.msLabel}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
