'use client';

import { MaddreyResults } from './MaddreyResults';
import { convertBilirubinDisplay } from './validation';
import type {
  BilirubinUnit,
  MaddreyFieldErrors,
  MaddreyInput,
  MaddreyResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: MaddreyInput;
  errors: MaddreyFieldErrors;
  result: MaddreyResult | null;
  onChange: (input: MaddreyInput) => void;
}

export function MaddreyForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<MaddreyInput>) => onChange({ ...input, ...patch });

  const switchUnit = (next: BilirubinUnit) => {
    if (next === input.bilirubinUnit) return;
    set({
      bilirubinUnit: next,
      bilirubin: convertBilirubinDisplay(
        input.bilirubin,
        input.bilirubinUnit,
        next,
      ),
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        MDF = 4.6 × (patient PT − control PT) + total bilirubin (mg/dL).
        Educational score for severe alcohol-associated hepatitis context —
        not a treatment order.
      </p>

      <div>
        <label className={labelClass} htmlFor="maddrey-pt">
          Prothrombin time
        </label>
        <div className={shellClass}>
          <input
            id="maddrey-pt"
            className={inputClass}
            inputMode="decimal"
            value={input.patientPtSec}
            onChange={(e) => set({ patientPtSec: e.target.value })}
            aria-invalid={Boolean(errors.patientPtSec)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">sec</span>
        </div>
        {errors.patientPtSec ? (
          <p className="mt-1 text-xs text-rose-600">{errors.patientPtSec}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="maddrey-control">
          Prothrombin time — control
        </label>
        <div className={shellClass}>
          <input
            id="maddrey-control"
            className={inputClass}
            inputMode="decimal"
            value={input.controlPtSec}
            onChange={(e) => set({ controlPtSec: e.target.value })}
            aria-invalid={Boolean(errors.controlPtSec)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">sec</span>
        </div>
        {errors.controlPtSec ? (
          <p className="mt-1 text-xs text-rose-600">{errors.controlPtSec}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="maddrey-bili">
          Bilirubin level
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="maddrey-bili"
              className={inputClass}
              inputMode="decimal"
              value={input.bilirubin}
              onChange={(e) => set({ bilirubin: e.target.value })}
              aria-invalid={Boolean(errors.bilirubin)}
              autoComplete="off"
            />
          </div>
          <select
            aria-label="Bilirubin unit"
            className={selectClass}
            value={input.bilirubinUnit}
            onChange={(e) => switchUnit(e.target.value as BilirubinUnit)}
          >
            <option value="mg/dL">mg/dL</option>
            <option value="umol/L">µmol/L</option>
          </select>
        </div>
        {errors.bilirubin ? (
          <p className="mt-1 text-xs text-rose-600">{errors.bilirubin}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <MaddreyResults result={result} />
    </div>
  );
}
