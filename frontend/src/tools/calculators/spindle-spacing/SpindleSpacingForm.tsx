'use client';

import type {
  SpindleSpacingFieldErrors,
  SpindleSpacingInput,
  SpindleSpacingResult,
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

interface Props {
  input: SpindleSpacingInput;
  errors: SpindleSpacingFieldErrors;
  result: SpindleSpacingResult | null;
  onChange: (input: SpindleSpacingInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`spindle-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`spindle-${id}`}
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

export function SpindleSpacingForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<SpindleSpacingInput>) =>
    onChange({ ...input, ...patch });
  const showEven =
    input.spacingOption === 'evenly' || input.spacingOption === 'both';
  const showCentered =
    input.spacingOption === 'centered' || input.spacingOption === 'both';

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Deck or stair spindle count with even or centered layouts under a
        maximum clear gap (commonly 10 cm).
      </p>

      <div>
        <p className={labelClass}>Calculate spindle spacing for</p>
        <div className="flex gap-4 text-[13px] text-accent">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="spindle-app"
              checked={input.application === 'deck'}
              onChange={() => set({ application: 'deck' })}
            />
            A deck
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="spindle-app"
              checked={input.application === 'stairs'}
              onChange={() => set({ application: 'stairs' })}
            />
            A flight of stairs
          </label>
        </div>
      </div>

      <div>
        <p className={labelClass}>Spacing option</p>
        <div className="flex flex-col gap-2 text-[13px] text-accent">
          {(
            [
              ['evenly', 'Evenly-spaced spindles'],
              ['centered', 'Centered spindles'],
              ['both', 'Both spacing options'],
            ] as const
          ).map(([id, label]) => (
            <label key={id} className="flex items-center gap-2">
              <input
                type="radio"
                name="spindle-opt"
                checked={input.spacingOption === id}
                onChange={() => set({ spacingOption: id })}
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      <Field
        id="insideDistanceM"
        label="Inside railing distance"
        unit="m"
        value={input.insideDistanceM}
        error={errors.insideDistanceM}
        onChange={(insideDistanceM) => set({ insideDistanceM })}
      />
      <Field
        id="spindleWidthCm"
        label="Spindle width"
        unit="cm"
        value={input.spindleWidthCm}
        error={errors.spindleWidthCm}
        onChange={(spindleWidthCm) => set({ spindleWidthCm })}
      />
      <Field
        id="maxSpacingCm"
        label="Maximum allowable spacing"
        unit="cm"
        value={input.maxSpacingCm}
        error={errors.maxSpacingCm}
        onChange={(maxSpacingCm) => set({ maxSpacingCm })}
      />

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Number of spindles</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? result.spindleCount : '—'}
          </span>
        </div>
        {showEven ? (
          <div className={resultRowClass}>
            <span className="text-sm text-muted-foreground">Even spindle spacing</span>
            <span className="tabular-nums text-accent">
              {result?.evenSpacingCm != null
                ? `${result.evenSpacingCm} cm`
                : '—'}
            </span>
          </div>
        ) : null}
        {showCentered ? (
          <>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                Centered end spacing
              </span>
              <span className="tabular-nums text-accent">
                {result?.centeredEndSpacingCm != null
                  ? `${result.centeredEndSpacingCm} cm`
                  : '—'}
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                Spacing between spindles
              </span>
              <span className="tabular-nums text-accent">
                {result?.centeredGapCm != null
                  ? `${result.centeredGapCm} cm`
                  : '—'}
              </span>
            </div>
          </>
        ) : null}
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
