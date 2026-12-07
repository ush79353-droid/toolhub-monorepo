'use client';

import type {
  GallonsPerMinuteFieldErrors,
  GallonsPerMinuteInput,
  GallonsPerMinuteResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: GallonsPerMinuteInput;
  errors: GallonsPerMinuteFieldErrors;
  result: GallonsPerMinuteResult | null;
  onChange: (input: GallonsPerMinuteInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  solved,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  solved?: boolean;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`gpm-${id}`}>
        {label}
        {solved ? (
          <span className="ml-2 text-xs font-normal text-emerald-700">
            (solved)
          </span>
        ) : null}
      </label>
      <div className={shellClass}>
        <input
          id={`gpm-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className={unitClass}>{unit}</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function GallonsPerMinuteForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<GallonsPerMinuteInput>) =>
    onChange({ ...input, ...patch });

  const volume =
    result &&
    result.solvedField === 'volumeGal' &&
    input.volumeGal.trim() === ''
      ? String(result.volumeGal)
      : input.volumeGal;
  const time =
    result && result.solvedField === 'timeSec' && input.timeSec.trim() === ''
      ? String(result.timeSec)
      : input.timeSec;
  const flow =
    result && result.solvedField === 'flowGpm' && input.flowGpm.trim() === ''
      ? String(result.flowGpm)
      : input.flowGpm;

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        US gallons per minute from volume and time (seconds). Enter any two
        linked values. Not Imperial gallons.
      </p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Volume / time</h3>
        <Field
          id="v"
          label="Volume"
          unit="US gal"
          value={volume}
          error={errors.volumeGal}
          solved={result?.solvedField === 'volumeGal'}
          onChange={(volumeGal) => set({ volumeGal })}
        />
        <Field
          id="t"
          label="Time"
          unit="sec"
          value={time}
          error={errors.timeSec}
          solved={result?.solvedField === 'timeSec'}
          onChange={(timeSec) => set({ timeSec })}
        />
        <Field
          id="q"
          label="Flow rate"
          unit="US gal/min"
          value={flow}
          error={errors.flowGpm}
          solved={result?.solvedField === 'flowGpm'}
          onChange={(flowGpm) => set({ flowGpm })}
        />
        {result ? (
          <p className="text-xs text-muted-foreground">
            {result.interpretation}
          </p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
