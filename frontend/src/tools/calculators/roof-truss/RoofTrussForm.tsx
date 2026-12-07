'use client';

import type {
  RiseOrPitch,
  RoofTrussFieldErrors,
  RoofTrussGoal,
  RoofTrussInput,
  RoofTrussResult,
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
const readClass =
  'flex h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: RoofTrussInput;
  errors: RoofTrussFieldErrors;
  result: RoofTrussResult | null;
  onChange: (input: RoofTrussInput) => void;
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
  unit?: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`rt-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`rt-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        {unit ? <span className={unitClass}>{unit}</span> : null}
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function RoofTrussForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<RoofTrussInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni roof truss: count = ceil(L/s + 1), default OC 0.6 m. Optional
        install = rate × duration added to material cost.
      </p>

      <fieldset className={sectionClass}>
        <legend className="text-sm font-semibold text-accent">
          I want to calculate
        </legend>
        <div className="flex flex-wrap gap-4">
          {(
            [
              ['trussCount', 'Truss count'],
              ['rafterLength', 'Rafter length'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="rt-goal"
                checked={input.goal === value}
                onChange={() => set({ goal: value as RoofTrussGoal })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {input.goal === 'trussCount' ? (
        <div className={sectionClass}>
          <Field
            id="L"
            label="Roof length"
            unit="m"
            value={input.roofLengthM}
            error={errors.roofLengthM}
            onChange={(roofLengthM) => set({ roofLengthM })}
          />
          <Field
            id="oc"
            label="On-center spacing"
            unit="m"
            value={input.spacingM}
            error={errors.spacingM}
            onChange={(spacingM) => set({ spacingM })}
          />
          <div>
            <p className={labelClass}>Truss count</p>
            <div className={readClass}>
              <span>{result?.trussCount ?? '—'}</span>
            </div>
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-accent">
              Include installation costs?
            </legend>
            <div className="mb-3 flex gap-4">
              {(
                [
                  [false, 'No'],
                  [true, 'Yes'],
                ] as const
              ).map(([value, label]) => (
                <label
                  key={label}
                  className="flex cursor-pointer items-center gap-2 text-sm text-accent"
                >
                  <input
                    type="radio"
                    name="rt-install"
                    checked={input.includeInstall === value}
                    onChange={() => set({ includeInstall: value })}
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <Field
            id="price"
            label="Single truss cost"
            unit="PKR"
            value={input.trussPrice}
            error={errors.trussPrice}
            onChange={(trussPrice) => set({ trussPrice })}
          />
          {input.includeInstall ? (
            <>
              <Field
                id="rate"
                label="Install rate"
                unit="PKR/unit"
                value={input.installRate}
                error={errors.installRate}
                onChange={(installRate) => set({ installRate })}
              />
              <Field
                id="dur"
                label="Install duration"
                unit="units"
                value={input.installDuration}
                error={errors.installDuration}
                onChange={(installDuration) => set({ installDuration })}
              />
            </>
          ) : null}
          <div>
            <p className={labelClass}>Total expenses</p>
            <div className={readClass}>
              <span>
                {result?.totalCost == null ? '—' : result.totalCost.toFixed(2)}
              </span>
              <span className="text-xs text-muted-foreground">PKR</span>
            </div>
          </div>
        </div>
      ) : (
        <div className={sectionClass}>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-accent">
              Calculation should include
            </legend>
            <div className="mb-3 flex gap-4">
              {(
                [
                  ['rise', 'Roof rise'],
                  ['pitch', 'Roof pitch'],
                ] as const
              ).map(([value, label]) => (
                <label
                  key={value}
                  className="flex cursor-pointer items-center gap-2 text-sm text-accent"
                >
                  <input
                    type="radio"
                    name="rt-basis"
                    checked={input.basis === value}
                    onChange={() => set({ basis: value as RiseOrPitch })}
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <Field
            id="run"
            label="Run"
            unit="m"
            value={input.runM}
            error={errors.runM}
            onChange={(runM) => set({ runM })}
          />
          {input.basis === 'rise' ? (
            <Field
              id="rise"
              label="Rise"
              unit="m"
              value={input.riseM}
              error={errors.riseM}
              onChange={(riseM) => set({ riseM })}
            />
          ) : (
            <Field
              id="pitch"
              label="Pitch"
              unit="%"
              value={input.pitchPercent}
              error={errors.pitchPercent}
              onChange={(pitchPercent) => set({ pitchPercent })}
            />
          )}
          <div>
            <p className={labelClass}>Rafter length</p>
            <div className={readClass}>
              <span>
                {result?.rafterLengthM == null
                  ? '—'
                  : result.rafterLengthM.toFixed(3)}
              </span>
              <span className="text-xs text-muted-foreground">m</span>
            </div>
          </div>
        </div>
      )}

      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
