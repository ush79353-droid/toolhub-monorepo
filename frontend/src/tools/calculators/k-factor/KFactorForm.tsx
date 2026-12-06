'use client';

import type {
  KFactorFieldErrors,
  KFactorInput,
  KFactorResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

const FIELDS: {
  key: keyof KFactorInput;
  label: string;
  unit: string;
}[] = [
  { key: 'thicknessMm', label: 'Material thickness T', unit: 'mm' },
  { key: 'insideRadiusMm', label: 'Inside radius Ri', unit: 'mm' },
  { key: 'bendAngleDeg', label: 'Bend angle θ', unit: '°' },
  { key: 'bendAllowanceMm', label: 'Bend allowance BA', unit: 'mm' },
  { key: 'kFactor', label: 'K-factor K', unit: '—' },
  { key: 'neutralAxisMm', label: 'Neutral axis location t', unit: 'mm' },
];

interface Props {
  input: KFactorInput;
  errors: KFactorFieldErrors;
  result: KFactorResult | null;
  onChange: (input: KFactorInput) => void;
}

export function KFactorForm({ input, errors, result, onChange }: Props) {
  const set = (key: keyof KFactorInput, value: string) =>
    onChange({ ...input, [key]: value });

  const display = (key: keyof KFactorInput): string => {
    if (input[key].trim() !== '') return input[key];
    if (!result) return '';
    const map: Record<keyof KFactorInput, number> = {
      thicknessMm: result.thicknessMm,
      insideRadiusMm: result.insideRadiusMm,
      bendAngleDeg: result.bendAngleDeg,
      bendAllowanceMm: result.bendAllowanceMm,
      kFactor: result.kFactor,
      neutralAxisMm: result.neutralAxisMm,
    };
    return String(map[key]);
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Enter known bend values; leave unknowns blank to solve. Educational
        sheet-metal estimate.
      </p>

      {FIELDS.map(({ key, label, unit }) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`kf-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`kf-${key}`}
              className={inputClass}
              inputMode="decimal"
              value={input[key]}
              placeholder={
                result && input[key].trim() === '' ? display(key) : undefined
              }
              onChange={(e) => set(key, e.target.value)}
              aria-invalid={Boolean(errors[key])}
              autoComplete="off"
            />
            <span className={unitClass}>{unit}</span>
          </div>
          {errors[key] ? (
            <p className="mt-1 text-xs text-rose-600">{errors[key]}</p>
          ) : null}
        </div>
      ))}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">K-factor</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? result.kFactor : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Bend allowance</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.bendAllowanceMm} mm` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Neutral axis t</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.neutralAxisMm} mm` : '—'}
          </span>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
