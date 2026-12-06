'use client';

import type {
  ArchFieldErrors,
  ArchInput,
  ArchResult,
  LengthUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'h-11 w-[5rem] shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: ArchInput;
  errors: ArchFieldErrors;
  result: ArchResult | null;
  onChange: (input: ArchInput) => void;
}

export function ArchForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<ArchInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Circular arch from base (chord) and rise. Radius R = b²/(8h) + h/2; arc
        length = R × θ. Educational geometry only.
      </p>

      <svg viewBox="0 0 200 110" className="mx-auto h-28 w-full max-w-xs" aria-hidden>
        <path
          d="M20 90 Q100 10 180 90"
          fill="none"
          stroke="currentColor"
          className="text-accent"
          strokeWidth="2"
        />
        <line x1="20" y1="90" x2="180" y2="90" stroke="currentColor" className="text-muted-foreground" strokeWidth="1.5" />
        <line x1="100" y1="90" x2="100" y2="28" stroke="currentColor" className="text-muted-foreground" strokeWidth="1" strokeDasharray="3 2" />
        <text x="100" y="105" textAnchor="middle" className="fill-muted-foreground text-[10px]">
          base b
        </text>
        <text x="108" y="60" className="fill-muted-foreground text-[10px]">
          rise h
        </text>
      </svg>

      <div>
        <label className={labelClass} htmlFor="arch-base">
          Arch base length (chord)
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="arch-base"
              className={inputClass}
              inputMode="decimal"
              value={input.base}
              onChange={(e) => set({ base: e.target.value })}
              aria-invalid={Boolean(errors.base)}
              autoComplete="off"
            />
          </div>
          <select
            className={unitClass}
            value={input.lengthUnit}
            aria-label="Length unit"
            onChange={(e) => set({ lengthUnit: e.target.value as LengthUnit })}
          >
            <option value="cm">cm</option>
            <option value="m">m</option>
            <option value="mm">mm</option>
            <option value="ft">ft</option>
            <option value="in">in</option>
          </select>
        </div>
        {errors.base ? (
          <p className="mt-1 text-xs text-rose-600">{errors.base}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="arch-rise">
          Rise
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="arch-rise"
              className={inputClass}
              inputMode="decimal"
              value={input.rise}
              onChange={(e) => set({ rise: e.target.value })}
              aria-invalid={Boolean(errors.rise)}
              autoComplete="off"
            />
          </div>
          <span className="flex h-11 items-center text-sm text-muted-foreground">
            {input.lengthUnit}
          </span>
        </div>
        {errors.rise ? (
          <p className="mt-1 text-xs text-rose-600">{errors.rise}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      {result ? (
        <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4 space-y-2">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Arch length
          </p>
          <p className="text-center text-3xl font-semibold tabular-nums text-accent">
            {result.formattedArcLength}
          </p>
          <p className="text-center text-sm text-accent">
            Radius: {result.formattedRadius}
          </p>
          <p className="text-center text-sm text-accent">
            Central angle: {result.centralAngleDeg.toFixed(2)}°
          </p>
          <p className="text-center text-sm text-accent">{result.interpretation}</p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter base and rise to compute circular arch length.
        </p>
      )}
    </div>
  );
}
