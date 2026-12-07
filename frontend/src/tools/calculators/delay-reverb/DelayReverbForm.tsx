'use client';

import {
  GUIDANCE_NOTE,
  NOTE_LENGTHS,
  PRESETS,
  TIME_SIGNATURES,
  applyPresetToInput,
  type DelayReverbFieldErrors,
  type DelayReverbInput,
  type DelayReverbResult,
  type NoteLengthId,
  type PresetId,
  type TimeSignatureId,
  type TimingMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const radioRowClass = 'flex flex-wrap gap-4 text-sm text-accent';

interface Props {
  input: DelayReverbInput;
  errors: DelayReverbFieldErrors;
  result: DelayReverbResult | null;
  onChange: (next: DelayReverbInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

const GROUPS = ['Standard', 'Dotted', 'Triplet'] as const;

function NoteSelect({
  id,
  value,
  onChange,
}: {
  id: string;
  value: NoteLengthId;
  onChange: (v: NoteLengthId) => void;
}) {
  return (
    <select
      id={id}
      className={selectClass}
      value={value}
      onChange={(e) => onChange(e.target.value as NoteLengthId)}
    >
      {GROUPS.map((group) => (
        <optgroup key={group} label={group}>
          {NOTE_LENGTHS.filter((n) => n.group === group).map((n) => (
            <option key={n.id} value={n.id}>
              {n.label}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}

export function DelayReverbForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<DelayReverbInput>) => {
    onChange({ ...input, ...partial });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">Note length</h3>
        <div>
          <label className={labelClass} htmlFor="dr-bpm">
            Input your BPM
          </label>
          <div className="relative">
            <input
              id="dr-bpm"
              className={`${inputClass} pr-12`}
              inputMode="decimal"
              value={input.bpm}
              onChange={(e) => patch({ bpm: e.target.value })}
              aria-invalid={Boolean(errors.bpm)}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              bpm
            </span>
          </div>
          <FieldError message={errors.bpm} />
        </div>
        <div>
          <label className={labelClass} htmlFor="dr-ts">
            Time signature
          </label>
          <select
            id="dr-ts"
            className={selectClass}
            value={input.timeSignature}
            onChange={(e) =>
              patch({ timeSignature: e.target.value as TimeSignatureId })
            }
          >
            {TIME_SIGNATURES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
                {t.meter === 'compound' ? ' (compound)' : ''}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="dr-note">
            Note length
          </label>
          <NoteSelect
            id="dr-note"
            value={input.noteLength}
            onChange={(noteLength) => patch({ noteLength })}
          />
        </div>
        {result ? (
          <div className={outClass}>
            <p className="text-xs text-muted-foreground">Note duration</p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
              {result.noteDurationLabel}
            </p>
            <p className="text-xs text-muted-foreground">
              {result.noteDurationSecondsLabel} · pulse ({result.beatLabel}):{' '}
              {result.beatDurationLabel}
            </p>
          </div>
        ) : null}
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">
          Pre-delay and decay times
        </h3>
        <div>
          <label className={labelClass} htmlFor="dr-preset">
            Preset
          </label>
          <select
            id="dr-preset"
            className={selectClass}
            value={input.preset}
            onChange={(e) =>
              onChange(
                applyPresetToInput(input, e.target.value as PresetId)
              )
            }
          >
            {PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              {result.presetDescription}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <p className="text-[13px] font-medium text-accent">Pre-delay</p>
          <div className={radioRowClass} role="radiogroup" aria-label="Pre-delay mode">
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="dr-pd-mode"
                checked={input.preDelayMode === 'note'}
                onChange={() =>
                  patch({ preDelayMode: 'note' as TimingMode, preset: 'custom' })
                }
              />
              Note-synced
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="dr-pd-mode"
                checked={input.preDelayMode === 'manual'}
                onChange={() =>
                  patch({
                    preDelayMode: 'manual' as TimingMode,
                    preset: 'custom',
                    preDelayMs:
                      input.preDelayMs ||
                      (result ? String(Math.round(result.preDelayMs * 100) / 100) : ''),
                  })
                }
              />
              Manual (ms)
            </label>
          </div>
          {input.preDelayMode === 'note' ? (
            <NoteSelect
              id="dr-pd-note"
              value={input.preDelayNote}
              onChange={(preDelayNote) =>
                patch({ preDelayNote, preset: 'custom' })
              }
            />
          ) : (
            <div>
              <input
                id="dr-pd-ms"
                className={inputClass}
                inputMode="decimal"
                value={input.preDelayMs}
                onChange={(e) =>
                  patch({ preDelayMs: e.target.value, preset: 'custom' })
                }
                aria-label="Pre-delay milliseconds"
              />
              <FieldError message={errors.preDelayMs} />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <p className="text-[13px] font-medium text-accent">Reverb decay</p>
          <div className={radioRowClass} role="radiogroup" aria-label="Decay mode">
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="dr-dec-mode"
                checked={input.decayMode === 'note'}
                onChange={() =>
                  patch({ decayMode: 'note' as TimingMode, preset: 'custom' })
                }
              />
              Note-synced
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="dr-dec-mode"
                checked={input.decayMode === 'manual'}
                onChange={() =>
                  patch({
                    decayMode: 'manual' as TimingMode,
                    preset: 'custom',
                    decayMs:
                      input.decayMs ||
                      (result ? String(Math.round(result.decayMs * 100) / 100) : ''),
                  })
                }
              />
              Manual (ms)
            </label>
          </div>
          {input.decayMode === 'note' ? (
            <NoteSelect
              id="dr-dec-note"
              value={input.decayNote}
              onChange={(decayNote) => patch({ decayNote, preset: 'custom' })}
            />
          ) : (
            <div>
              <input
                id="dr-dec-ms"
                className={inputClass}
                inputMode="decimal"
                value={input.decayMs}
                onChange={(e) =>
                  patch({ decayMs: e.target.value, preset: 'custom' })
                }
                aria-label="Decay milliseconds"
              />
              <FieldError message={errors.decayMs} />
            </div>
          )}
        </div>
      </div>

      {result ? (
        <div className={`${outClass} space-y-2`}>
          <p className="text-xs font-medium uppercase tracking-wide text-primary">
            Audio timing results
          </p>
          <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">Tempo</dt>
              <dd className="font-medium tabular-nums text-accent">
                {result.bpm} BPM
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Time signature</dt>
              <dd className="font-medium text-accent">
                {result.timeSignatureLabel}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Selected note</dt>
              <dd className="font-medium text-accent">{result.noteLabel}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Preset</dt>
              <dd className="font-medium text-accent">{result.presetLabel}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Note duration</dt>
              <dd className="font-semibold tabular-nums text-accent">
                {result.noteDurationLabel}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Pre-delay</dt>
              <dd className="font-semibold tabular-nums text-accent">
                {result.preDelayLabel}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Reverb decay</dt>
              <dd className="font-semibold tabular-nums text-accent">
                {result.decayLabel}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Total effect timing
              </dt>
              <dd className="font-semibold tabular-nums text-accent">
                {result.totalLabel}
              </dd>
            </div>
          </dl>
        </div>
      ) : null}
    </div>
  );
}
