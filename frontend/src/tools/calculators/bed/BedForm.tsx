'use client';

import { convertDoseDisplay } from './validation';
import type {
  BedFieldErrors,
  BedInput,
  BedResult,
  DoseUnit,
  IrradiationDuration,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: BedInput;
  errors: BedFieldErrors;
  result: BedResult | null;
  onChange: (input: BedInput) => void;
}

export function BedForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<BedInput>) => onChange({ ...input, ...patch });

  const switchFractionUnit = (next: DoseUnit) => {
    if (next === input.dosePerFractionUnit) return;
    set({
      dosePerFractionUnit: next,
      dosePerFraction: convertDoseDisplay(
        input.dosePerFraction,
        input.dosePerFractionUnit,
        next,
      ),
    });
  };

  const switchTotalUnit = (next: DoseUnit) => {
    if (next === input.totalDoseUnit) return;
    set({
      totalDoseUnit: next,
      totalDose: convertDoseDisplay(
        input.totalDose,
        input.totalDoseUnit,
        next,
      ),
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Linear-quadratic BED and EQD2 for fractionated radiotherapy. Educational
        radiobiology worksheet — not a treatment prescription.
      </p>

      <fieldset>
        <legend className={labelClass}>Irradiation duration</legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          {(
            [
              ['short', '< few minutes'],
              ['long', '> few minutes'],
            ] as const satisfies ReadonlyArray<
              readonly [IrradiationDuration, string]
            >
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-border px-3 text-sm text-accent"
            >
              <input
                type="radio"
                name="bed-duration"
                checked={input.duration === value}
                onChange={() => set({ duration: value })}
                className="accent-[var(--accent)]"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="bed-ab">
          α/β ratio
        </label>
        <div className={shellClass}>
          <input
            id="bed-ab"
            className={inputClass}
            inputMode="decimal"
            value={input.alphaBeta}
            onChange={(e) => set({ alphaBeta: e.target.value })}
            aria-invalid={Boolean(errors.alphaBeta)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">Gy</span>
        </div>
        {errors.alphaBeta ? (
          <p className="mt-1 text-xs text-rose-600">{errors.alphaBeta}</p>
        ) : (
          <p className="mt-1 text-xs text-muted-foreground">
            Late-reacting ≈ 3; early-reacting ≈ 10; CNS/kidney ≈ 2.
          </p>
        )}
      </div>

      {input.duration === 'long' ? (
        <div>
          <label className={labelClass} htmlFor="bed-g">
            Dose-rate factor (g)
          </label>
          <div className={shellClass}>
            <input
              id="bed-g"
              className={inputClass}
              inputMode="decimal"
              value={input.doseRateFactor}
              onChange={(e) => set({ doseRateFactor: e.target.value })}
              aria-invalid={Boolean(errors.doseRateFactor)}
              autoComplete="off"
            />
          </div>
          {errors.doseRateFactor ? (
            <p className="mt-1 text-xs text-rose-600">{errors.doseRateFactor}</p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Incomplete-repair factor for longer fractions (0 &lt; g ≤ 1).
            </p>
          )}
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="bed-fraction">
          Dose per fraction
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="bed-fraction"
              className={inputClass}
              inputMode="decimal"
              value={input.dosePerFraction}
              onChange={(e) => set({ dosePerFraction: e.target.value })}
              aria-invalid={Boolean(errors.dosePerFraction)}
              autoComplete="off"
            />
          </div>
          <select
            className={selectClass}
            aria-label="Dose per fraction unit"
            value={input.dosePerFractionUnit}
            onChange={(e) => switchFractionUnit(e.target.value as DoseUnit)}
          >
            <option value="Gy">Gy</option>
            <option value="cGy">cGy</option>
          </select>
        </div>
        {errors.dosePerFraction ? (
          <p className="mt-1 text-xs text-rose-600">{errors.dosePerFraction}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="bed-total">
          Total dose
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="bed-total"
              className={inputClass}
              inputMode="decimal"
              value={input.totalDose}
              onChange={(e) => set({ totalDose: e.target.value })}
              aria-invalid={Boolean(errors.totalDose)}
              autoComplete="off"
            />
          </div>
          <select
            className={selectClass}
            aria-label="Total dose unit"
            value={input.totalDoseUnit}
            onChange={(e) => switchTotalUnit(e.target.value as DoseUnit)}
          >
            <option value="Gy">Gy</option>
            <option value="cGy">cGy</option>
          </select>
        </div>
        {errors.totalDose ? (
          <p className="mt-1 text-xs text-rose-600">{errors.totalDose}</p>
        ) : null}
      </div>

      <div className="space-y-3 rounded-xl border border-border bg-muted/25 p-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              BED (biologically effective dose)
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
              {result ? result.formattedBed : '—'}
            </p>
          </div>
          <select
            className={selectClass}
            aria-label="Result dose unit"
            value={input.resultUnit}
            onChange={(e) => set({ resultUnit: e.target.value as DoseUnit })}
          >
            <option value="Gy">Gy</option>
            <option value="cGy">cGy</option>
          </select>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            EQD2
          </p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-accent">
            {result ? `${result.formattedEqd2} ${input.resultUnit}` : '—'}
          </p>
        </div>
        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.formulaNote} {result.disclaimer}
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">
            Enter α/β, dose per fraction, and total dose to compute BED and
            EQD2.
          </p>
        )}
        {errors.form ? (
          <p className="text-xs text-rose-600">{errors.form}</p>
        ) : null}
      </div>
    </div>
  );
}
