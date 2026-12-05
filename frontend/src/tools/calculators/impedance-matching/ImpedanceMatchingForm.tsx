'use client';

import * as React from 'react';
import { ImpedanceMatchingChart } from './ImpedanceMatchingChart';
import { formatCapacitance, formatInductance } from './calculation';
import {
  CIRCUIT_OPTIONS,
  FREQ_UNITS,
  GUIDANCE_NOTE,
  PLOT_OPTIONS,
  type CircuitType,
  type DcMode,
  type FreqUnit,
  type ImpedanceMatchingInput,
  type ImpedanceMatchingResult,
  type ImFieldErrors,
  type PlotMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 font-mono text-sm text-primary outline-none';

interface Props {
  input: ImpedanceMatchingInput;
  errors: ImFieldErrors;
  result: ImpedanceMatchingResult | null;
  onChange: (next: ImpedanceMatchingInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <input type="text" readOnly className={resultInputClass} value={value} />
    </div>
  );
}

export function ImpedanceMatchingForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<ImpedanceMatchingInput>) =>
    onChange({ ...input, ...partial });

  const showQ = input.circuitType !== 'l-match';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className="mb-2 text-[13px] font-semibold text-accent">
          Circuit information
        </p>
        <p className={labelClass}>Circuit type</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-5">
          {CIRCUIT_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="im-circuit"
                checked={input.circuitType === opt.value}
                onChange={() =>
                  patch({ circuitType: opt.value as CircuitType })
                }
                className="accent-primary"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="im-f">
          Frequency (f)
        </label>
        <div className="flex gap-2">
          <input
            id="im-f"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.frequency}
            onChange={(e) => patch({ frequency: e.target.value })}
          />
          <select
            className={selectClass}
            aria-label="Frequency unit"
            value={input.freqUnit}
            onChange={(e) =>
              patch({ freqUnit: e.target.value as FreqUnit })
            }
          >
            {FREQ_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.frequency} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="im-rs">
            Source resistance (Rs) · Ω
          </label>
          <input
            id="im-rs"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.rs}
            onChange={(e) => patch({ rs: e.target.value })}
          />
          <FieldError message={errors.rs} />
        </div>
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="im-xs">
            Source reactance (Xs) · Ω
          </label>
          <input
            id="im-xs"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.xs}
            onChange={(e) => patch({ xs: e.target.value })}
          />
          <FieldError message={errors.xs} />
        </div>
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="im-rl">
            Load resistance (RL) · Ω
          </label>
          <input
            id="im-rl"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.rl}
            onChange={(e) => patch({ rl: e.target.value })}
          />
          <FieldError message={errors.rl} />
        </div>
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="im-xl">
            Load reactance (XL) · Ω
          </label>
          <input
            id="im-xl"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.xl}
            onChange={(e) => patch({ xl: e.target.value })}
          />
          <FieldError message={errors.xl} />
        </div>
      </div>

      {showQ ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="im-q">
            Q factor
          </label>
          <input
            id="im-q"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.qFactor}
            onChange={(e) => patch({ qFactor: e.target.value })}
          />
          <FieldError message={errors.qFactor} />
          <p className="mt-1 text-[11px] text-muted-foreground">
            Must be ≥ Qmin for the resistance ratio. L-match derives Q
            automatically.
          </p>
        </div>
      ) : null}

      <div className={sectionClass}>
        <p className={labelClass}>Circuit DC current</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-5">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="im-dc"
              checked={input.dcMode === 'pass'}
              onChange={() => patch({ dcMode: 'pass' as DcMode })}
              className="accent-primary"
            />
            Pass DC Current
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="im-dc"
              checked={input.dcMode === 'block'}
              onChange={() => patch({ dcMode: 'block' as DcMode })}
              className="accent-primary"
            />
            Block DC Current
          </label>
        </div>
      </div>

      <div className={outClass}>
        <p className="mb-3 text-[13px] font-semibold text-accent">Results</p>
        {result ? (
          <div className="space-y-3">
            <ResultRow label="Inductance (L)" value={result.inductanceLabel} />
            <ResultRow
              label="Capacitance (C)"
              value={result.capacitanceLabel}
            />
            <ResultRow
              label={result.qIsDerived ? 'Q factor (derived)' : 'Q factor'}
              value={result.qUsed.toFixed(4)}
            />
            <ResultRow
              label="Zin (verified)"
              value={`${result.zinRe.toFixed(3)} + j${result.zinIm.toFixed(3)} Ω`}
            />
            <ResultRow
              label="Match error |Zin − Zs*|"
              value={`${result.matchingErrorOhm.toFixed(4)} Ω`}
            />
            {result.vswr != null ? (
              <ResultRow
                label="VSWR (vs Rs)"
                value={
                  Number.isFinite(result.vswr)
                    ? result.vswr.toFixed(3)
                    : '∞'
                }
              />
            ) : null}
            {result.returnLossDb != null &&
            Number.isFinite(result.returnLossDb) ? (
              <ResultRow
                label="Return loss"
                value={`${result.returnLossDb.toFixed(2)} dB`}
              />
            ) : null}
            <div className="space-y-1 text-xs text-muted-foreground">
              {result.elements.map((el) => (
                <p key={el.position}>
                  {el.position}: {el.kind}{' '}
                  {el.kind === 'L'
                    ? formatInductance(el.value)
                    : formatCapacitance(el.value)}{' '}
                  (X={el.reactance.toFixed(3)} Ω)
                </p>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">{result.topologyNote}</p>
            <p className="text-xs text-muted-foreground">{result.dcNote}</p>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Enter valid circuit parameters to see matching results.
          </p>
        )}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="im-plot">
          Show plot?
        </label>
        <select
          id="im-plot"
          className={`${selectClass} w-full`}
          value={input.plotMode}
          onChange={(e) =>
            patch({ plotMode: e.target.value as PlotMode })
          }
        >
          {PLOT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="mt-3">
          {result ? (
            <ImpedanceMatchingChart
              points={result.sweep}
              mode={input.plotMode}
              designHz={result.freqHz}
            />
          ) : (
            <div className="flex h-44 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground">
              Graph appears after a valid solution
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
