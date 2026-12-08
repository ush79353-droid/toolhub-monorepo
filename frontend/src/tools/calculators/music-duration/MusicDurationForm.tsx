'use client';

import { bpmForPreset } from './calculation';
import { MusicNotationDiagram } from './MusicNotationDiagram';
import {
  BEAT_UNITS,
  GUIDANCE_NOTE,
  TEMPO_PRESETS,
  TIME_SIGNATURES,
  defaultBeatUnitForSignature,
  type BeatUnitId,
  type MusicDurationFieldErrors,
  type MusicDurationInput,
  type MusicDurationResult,
  type StoredDurationEntry,
  type TempoPresetId,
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
const helpClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: MusicDurationInput;
  errors: MusicDurationFieldErrors;
  result: MusicDurationResult | null;
  stored: readonly StoredDurationEntry[];
  storedOpen: boolean;
  onChange: (next: MusicDurationInput) => void;
  onToggleStored: () => void;
  onStoreCurrent: () => void;
  onRemoveStored: (id: string) => void;
  onClearStored: () => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function MusicDurationForm({
  input,
  errors,
  result,
  stored,
  storedOpen,
  onChange,
  onToggleStored,
  onStoreCurrent,
  onRemoveStored,
  onClearStored,
}: Props) {
  const patch = (partial: Partial<MusicDurationInput>) => {
    onChange({ ...input, ...partial });
  };

  const diagramBpm = (result?.bpm ?? Number(input.bpm)) || 120;
  const diagramNum = result?.numerator ?? 4;
  const diagramDen = result?.denominator ?? 4;
  const diagramLabel = result?.timeSignatureLabel ?? input.timeSignature;
  const diagramTempo = result?.tempoLabel ?? 'Moderato (approx.)';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <MusicNotationDiagram
        bpm={diagramBpm}
        timeSignatureLabel={diagramLabel}
        numerator={diagramNum}
        denominator={diagramDen}
        beatUnit={input.beatUnit}
        tempoLabel={diagramTempo}
      />

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="md-ts">
            Time signature
          </label>
          <select
            id="md-ts"
            className={selectClass}
            value={input.timeSignature}
            onChange={(e) => {
              const timeSignature = e.target.value as TimeSignatureId;
              patch({
                timeSignature,
                beatUnit: defaultBeatUnitForSignature(timeSignature),
              });
            }}
          >
            {TIME_SIGNATURES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        {input.timeSignature === 'custom' ? (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass} htmlFor="md-num">
                Numerator
              </label>
              <input
                id="md-num"
                className={inputClass}
                inputMode="numeric"
                value={input.customNumerator}
                onChange={(e) => patch({ customNumerator: e.target.value })}
                aria-invalid={Boolean(errors.customNumerator)}
              />
              <FieldError message={errors.customNumerator} />
            </div>
            <div>
              <label className={labelClass} htmlFor="md-den">
                Denominator
              </label>
              <input
                id="md-den"
                className={inputClass}
                inputMode="numeric"
                value={input.customDenominator}
                onChange={(e) => patch({ customDenominator: e.target.value })}
                aria-invalid={Boolean(errors.customDenominator)}
              />
              <FieldError message={errors.customDenominator} />
            </div>
          </div>
        ) : null}

        <div>
          <label className={labelClass} htmlFor="md-bpm-beats">
            Beats per measure
          </label>
          <input
            id="md-bpm-beats"
            className={`${inputClass} bg-muted/40`}
            readOnly
            value={
              result
                ? `${result.beatsPerMeasure.toLocaleString(undefined, {
                    maximumFractionDigits: 6,
                  })} (${result.beatUnitLabel.toLowerCase()})`
                : '—'
            }
            aria-describedby="md-bpm-beats-help"
          />
          <p id="md-bpm-beats-help" className={helpClass}>
            Derived from the time signature and selected tempo beat unit — not
            always equal to the written numerator as quarter notes.
          </p>
        </div>
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="md-preset">
            Tempo marking
          </label>
          <select
            id="md-preset"
            className={selectClass}
            value={input.tempoPreset}
            onChange={(e) => {
              const tempoPreset = e.target.value as TempoPresetId;
              const bpm = bpmForPreset(tempoPreset);
              patch({
                tempoPreset,
                ...(bpm != null ? { bpm: String(bpm) } : {}),
              });
            }}
          >
            {TEMPO_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
                {p.id !== 'manual' ? ` (~${p.bpm} bpm)` : ''}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="md-bpm">
            Tempo
          </label>
          <div className="relative">
            <input
              id="md-bpm"
              className={`${inputClass} pr-14`}
              inputMode="decimal"
              value={input.bpm}
              onChange={(e) =>
                patch({ bpm: e.target.value, tempoPreset: 'manual' })
              }
              aria-invalid={Boolean(errors.bpm)}
              aria-describedby="md-bpm-help"
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
              bpm
            </span>
          </div>
          <p id="md-bpm-help" className={helpClass}>
            Enter the tempo of your music in beats per minute.
          </p>
          <FieldError message={errors.bpm} />
        </div>
        <div>
          <label className={labelClass} htmlFor="md-unit">
            Tempo beat unit
          </label>
          <select
            id="md-unit"
            className={selectClass}
            value={input.beatUnit}
            onChange={(e) =>
              patch({ beatUnit: e.target.value as BeatUnitId })
            }
          >
            {BEAT_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
          <p className={helpClass}>
            BPM counts this note value per minute (use dotted quarter for
            compound 6/8, 9/8, 12/8).
          </p>
        </div>
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="md-measures">
            Number of measures
          </label>
          <input
            id="md-measures"
            className={inputClass}
            inputMode="numeric"
            value={input.measures}
            onChange={(e) => patch({ measures: e.target.value })}
            aria-invalid={Boolean(errors.measures)}
            aria-describedby="md-measures-help"
          />
          <p id="md-measures-help" className={helpClass}>
            Enter the total number of measures in your musical piece.
          </p>
          <FieldError message={errors.measures} />
        </div>
      </div>

      {result ? (
        <div className={`${outClass} space-y-3`}>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-primary">
              Calculated duration
            </p>
            <p className="mt-1 text-2xl font-semibold text-accent">
              {result.parts.phrase}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Clock {result.parts.clock} · {result.totalSeconds.toFixed(3)} s
              total
            </p>
          </div>
          <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">Per measure</dt>
              <dd className="font-medium text-accent">
                {result.measureDurationSeconds.toFixed(4)} s
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Per beat</dt>
              <dd className="font-medium text-accent">
                {result.beatDurationSeconds.toFixed(4)} s
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Total beats</dt>
              <dd className="font-medium text-accent">
                {result.totalBeats.toLocaleString(undefined, {
                  maximumFractionDigits: 4,
                })}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Quarter-note equivalents
              </dt>
              <dd className="font-medium text-accent">
                {result.totalQuarterEquivalents.toLocaleString(undefined, {
                  maximumFractionDigits: 4,
                })}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Tempo</dt>
              <dd className="font-medium text-accent">
                {result.bpm} bpm · {result.tempoLabel}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Signature / unit</dt>
              <dd className="font-medium text-accent">
                {result.timeSignatureLabel} · {result.beatUnitLabel}
              </dd>
            </div>
          </dl>
          <p className="text-sm text-muted-foreground">{result.interpretation}</p>
        </div>
      ) : null}

      <div className={`${sectionClass} space-y-2`}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={onToggleStored}
          aria-expanded={storedOpen}
        >
          <span>Stored duration</span>
          <span className="text-xs font-normal text-muted-foreground">
            {storedOpen ? 'Hide' : 'Show'} ({stored.length})
          </span>
        </button>
        {storedOpen ? (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="h-9 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent hover:bg-muted/40 disabled:opacity-50"
                onClick={onStoreCurrent}
                disabled={!result}
              >
                Add current result
              </button>
              <button
                type="button"
                className="h-9 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent hover:bg-muted/40 disabled:opacity-50"
                onClick={onClearStored}
                disabled={stored.length === 0}
              >
                Clear stored results
              </button>
            </div>
            {stored.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                No stored calculations yet. Results stay in this browser only.
              </p>
            ) : (
              <ul className="max-h-48 space-y-2 overflow-auto">
                {stored.map((row) => (
                  <li
                    key={row.id}
                    className="rounded-lg border border-border bg-white px-3 py-2 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-accent">{row.phrase}</p>
                        <p className="mt-0.5 text-muted-foreground">
                          {row.measures} bars · {row.timeSignatureLabel} ·{' '}
                          {row.bpm} bpm ({row.beatUnitLabel})
                        </p>
                        <p className="text-muted-foreground">
                          {new Date(row.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="shrink-0 text-destructive hover:underline"
                        onClick={() => onRemoveStored(row.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
