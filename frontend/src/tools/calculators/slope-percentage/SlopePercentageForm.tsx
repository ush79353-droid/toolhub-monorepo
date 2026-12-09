'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import {
  LENGTH_OPTIONS,
  type LengthUnit,
  type SlopeDriver,
  type SlopePercentageFieldErrors,
  type SlopePercentageInput,
  type SlopePercentageResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: SlopePercentageInput;
  errors: SlopePercentageFieldErrors;
  result: SlopePercentageResult | null;
  incomplete: boolean;
  onChange: (next: SlopePercentageInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function SlopePercentageForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const [formulaOpen, setFormulaOpen] = useState(true);

  const setField = (field: SlopeDriver, value: string) => {
    onChange({ ...input, [field]: value, lastEdited: field });
  };

  const setUnit = (which: 'riseUnit' | 'runUnit', unit: LengthUnit) => {
    onChange({ ...input, [which]: unit });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="sp-rise">
          Rise
          <InfoTooltip
            label="Rise"
            text="Vertical distance between the starting point and ending point of the slope. Use a negative value for downhill."
          />
        </label>
        <div className="flex gap-2">
          <input
            id="sp-rise"
            type="text"
            inputMode="decimal"
            className={`${inputClass} min-w-0 flex-1 ${errors.rise ? 'border-rose-400' : ''}`}
            value={input.rise}
            placeholder="Enter rise"
            aria-invalid={Boolean(errors.rise)}
            onChange={(e) => setField('rise', e.target.value)}
          />
          <select
            className={selectClass}
            aria-label="Rise unit"
            value={input.riseUnit}
            onChange={(e) =>
              setUnit('riseUnit', e.target.value as LengthUnit)
            }
          >
            {LENGTH_OPTIONS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.rise} />
      </div>

      <div>
        <label className={labelClass} htmlFor="sp-run">
          Run
          <InfoTooltip
            label="Run"
            text="Horizontal distance covered by the slope."
          />
        </label>
        <div className="flex gap-2">
          <input
            id="sp-run"
            type="text"
            inputMode="decimal"
            className={`${inputClass} min-w-0 flex-1 ${errors.run ? 'border-rose-400' : ''}`}
            value={input.run}
            placeholder="Enter run"
            aria-invalid={Boolean(errors.run)}
            onChange={(e) => setField('run', e.target.value)}
          />
          <select
            className={selectClass}
            aria-label="Run unit"
            value={input.runUnit}
            onChange={(e) => setUnit('runUnit', e.target.value as LengthUnit)}
          >
            {LENGTH_OPTIONS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.run} />
      </div>

      <div>
        <label className={labelClass} htmlFor="sp-angle">
          Angle
          <InfoTooltip
            label="Angle"
            text="Angle of inclination relative to the horizontal, in degrees (°)."
          />
        </label>
        <div className="relative">
          <input
            id="sp-angle"
            type="text"
            inputMode="decimal"
            className={`${inputClass} pr-8 ${errors.angle ? 'border-rose-400' : ''}`}
            value={input.angle}
            placeholder="Enter angle"
            aria-invalid={Boolean(errors.angle)}
            onChange={(e) => setField('angle', e.target.value)}
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            °
          </span>
        </div>
        <FieldError message={errors.angle} />
      </div>

      <div>
        <label className={labelClass} htmlFor="sp-percent">
          Slope percentage
          <InfoTooltip
            label="Slope percentage"
            text="Steepness of a slope as a percentage. Enter a value to reverse-calculate angle or missing rise/run."
          />
        </label>
        <div className="relative">
          <input
            id="sp-percent"
            type="text"
            inputMode="decimal"
            className={`${inputClass} pr-8 ${errors.percent ? 'border-rose-400' : ''}`}
            value={input.percent}
            placeholder="Enter slope percentage"
            aria-invalid={Boolean(errors.percent)}
            onChange={(e) => setField('percent', e.target.value)}
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            %
          </span>
        </div>
        <FieldError message={errors.percent} />
      </div>

      <div className="rounded-lg border border-border bg-white">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
          aria-expanded={formulaOpen}
          onClick={() => setFormulaOpen((v) => !v)}
        >
          <span>Slope percentage formula</span>
          {formulaOpen ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden />
          )}
        </button>
        {formulaOpen ? (
          <div className="border-t border-border px-3 py-3">
            <div className={formulaClass}>
              <p className="font-medium">Slope % = (Rise ÷ Run) × 100</p>
              <p className="mt-1 text-xs text-muted-foreground">
                θ = arctan(Rise ÷ Run) · Slope % = tan(θ) × 100
              </p>
            </div>
          </div>
        ) : null}
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Results
        </p>
        {result ? (
          <>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">Slope percentage</p>
                <p className="text-2xl font-semibold tabular-nums text-accent">
                  {result.formattedPercent}%
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Angle</p>
                <p className="text-2xl font-semibold tabular-nums text-accent">
                  {result.formattedAngle}°
                </p>
              </div>
            </div>
            <div className="mt-3 grid gap-2 text-sm text-accent sm:grid-cols-2">
              <p>
                Rise:{' '}
                <span className="font-medium tabular-nums">
                  {result.formattedRise} {result.riseUnit}
                </span>
              </p>
              <p>
                Run:{' '}
                <span className="font-medium tabular-nums">
                  {result.formattedRun} {result.runUnit}
                </span>
              </p>
              <p className="sm:col-span-2">
                Slope ratio:{' '}
                <span className="font-medium tabular-nums">
                  {result.slopeRatio}
                </span>
              </p>
            </div>
            <p className="mt-2 text-sm text-accent">{result.explanation}</p>
          </>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter rise and run, an angle, or a slope percentage to calculate.'
              : errors.rise || errors.run || errors.angle || errors.percent
                ? errors.rise || errors.run || errors.angle || errors.percent
                : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>

      {result ? (
        <div className="rounded-lg border border-border bg-white">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
            aria-expanded={stepsOpen}
            onClick={() => setStepsOpen((v) => !v)}
          >
            <span>How was this calculated?</span>
            {stepsOpen ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            )}
          </button>
          {stepsOpen ? (
            <ol className="space-y-1.5 border-t border-border px-3 py-2 text-xs text-muted-foreground">
              {result.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
