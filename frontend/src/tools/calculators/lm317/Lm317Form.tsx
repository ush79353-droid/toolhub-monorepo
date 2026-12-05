'use client';

import * as React from 'react';
import { formatResistance, formatVoltage } from './calculation';
import { Lm317CircuitDiagram } from './Lm317CircuitDiagram';
import {
  CALC_MODES,
  GUIDANCE_NOTE,
  RES_UNITS,
  type CalcMode,
  type EquationMode,
  type Lm317Input,
  type Lm317Result,
  type LmFieldErrors,
  type ResistanceUnit,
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
  input: Lm317Input;
  errors: LmFieldErrors;
  result: Lm317Result | null;
  onChange: (next: Lm317Input) => void;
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

export function Lm317Form({ input, errors, result, onChange }: Props) {
  const [copied, setCopied] = React.useState(false);
  const patch = (partial: Partial<Lm317Input>) =>
    onChange({ ...input, ...partial });

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="lm-mode">
          Calculation mode
        </label>
        <select
          id="lm-mode"
          className={`${selectClass} w-full`}
          value={input.mode}
          onChange={(e) => patch({ mode: e.target.value as CalcMode })}
        >
          {CALC_MODES.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Equation</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-5">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="lm-eq"
              checked={input.equation === 'full'}
              onChange={() => patch({ equation: 'full' as EquationMode })}
              className="accent-primary"
            />
            Full (includes Iadj)
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="lm-eq"
              checked={input.equation === 'ideal'}
              onChange={() => patch({ equation: 'ideal' as EquationMode })}
              className="accent-primary"
            />
            Ideal (ignore Iadj)
          </label>
        </div>
      </div>

      {(input.mode === 'vout' || input.mode === 'r2') && (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="lm-r1">
            Resistor (R1)
          </label>
          <div className="flex gap-2">
            <input
              id="lm-r1"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.r1}
              onChange={(e) => patch({ r1: e.target.value })}
            />
            <select
              className={selectClass}
              aria-label="R1 unit"
              value={input.r1Unit}
              onChange={(e) =>
                patch({ r1Unit: e.target.value as ResistanceUnit })
              }
            >
              {RES_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.r1} />
        </div>
      )}

      {(input.mode === 'vout' || input.mode === 'r1') && (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="lm-r2">
            Resistor (R2)
          </label>
          <div className="flex gap-2">
            <input
              id="lm-r2"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.r2}
              onChange={(e) => patch({ r2: e.target.value })}
            />
            <select
              className={selectClass}
              aria-label="R2 unit"
              value={input.r2Unit}
              onChange={(e) =>
                patch({ r2Unit: e.target.value as ResistanceUnit })
              }
            >
              {RES_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.r2} />
        </div>
      )}

      {(input.mode === 'r1' || input.mode === 'r2') && (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="lm-vt">
            Target output voltage (V)
          </label>
          <input
            id="lm-vt"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.vTarget}
            onChange={(e) => patch({ vTarget: e.target.value })}
          />
          <FieldError message={errors.vTarget} />
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="lm-vin">
            Input voltage Vin (optional)
          </label>
          <input
            id="lm-vin"
            type="text"
            inputMode="decimal"
            className={inputClass}
            placeholder="V"
            value={input.vin}
            onChange={(e) => patch({ vin: e.target.value })}
          />
          <FieldError message={errors.vin} />
        </div>
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="lm-iadj">
            Iadj (µA)
          </label>
          <input
            id="lm-iadj"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.iadjUa}
            onChange={(e) => patch({ iadjUa: e.target.value })}
            disabled={input.equation === 'ideal'}
          />
          <FieldError message={errors.iadjUa} />
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="lm-vref">
          Vref (V)
        </label>
        <input
          id="lm-vref"
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={input.vref}
          onChange={(e) => patch({ vref: e.target.value })}
        />
        <FieldError message={errors.vref} />
      </div>

      <div className={outClass}>
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-accent">Results</p>
          <button
            type="button"
            onClick={() => void handleCopy()}
            disabled={!result}
            className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent disabled:opacity-40"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        {result ? (
          <div className="space-y-3">
            <ResultRow
              label={result.primaryLabel}
              value={result.primaryValue}
            />
            <ResultRow
              label="Output voltage (selected equation)"
              value={formatVoltage(result.vout)}
            />
            <ResultRow
              label="Ideal Vout (Iadj=0)"
              value={formatVoltage(result.voutIdeal)}
            />
            <ResultRow
              label="Iadj × R2 contribution"
              value={formatVoltage(result.iadjContributionV)}
            />
            <ResultRow label="R1" value={formatResistance(result.r1Ohm)} />
            <ResultRow label="R2" value={formatResistance(result.r2Ohm)} />
            {result.headroomWarn ? (
              <p className="text-xs text-amber-800" role="status">
                {result.headroomWarn}
              </p>
            ) : null}
            {result.rangeWarn ? (
              <p className="text-xs text-amber-800" role="status">
                {result.rangeWarn}
              </p>
            ) : null}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Enter valid resistor / target values to see results.
          </p>
        )}
      </div>

      {result ? (
        <Lm317CircuitDiagram
          r1Ohm={result.r1Ohm}
          r2Ohm={result.r2Ohm}
          vout={result.vout}
          vinLabel={
            result.vin != null ? formatVoltage(result.vin) : '(optional)'
          }
        />
      ) : null}
    </div>
  );
}
