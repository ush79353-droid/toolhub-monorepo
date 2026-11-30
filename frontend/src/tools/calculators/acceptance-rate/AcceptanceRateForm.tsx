'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  SOLVE_TARGET_LABELS,
  type AcceptanceRateFieldErrors,
  type AcceptanceRateInput,
  type AcceptanceRateResult,
  type SolveTarget,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

interface Props {
  input: AcceptanceRateInput;
  errors: AcceptanceRateFieldErrors;
  result: AcceptanceRateResult | null;
  onChange: (next: AcceptanceRateInput) => void;
}

export function AcceptanceRateForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<AcceptanceRateInput>) =>
    onChange({ ...input, ...patch });

  const solved = (t: SolveTarget) => input.solveTarget === t;

  const display = (field: 'total' | 'accepted' | 'rate'): string => {
    if (!result) {
      if (field === 'total') return input.total;
      if (field === 'accepted') return input.accepted;
      return input.rate;
    }
    const b = result.breakdown;
    if (solved('total') && field === 'total') return String(b.total);
    if (solved('accepted') && field === 'accepted') return String(b.accepted);
    if (solved('rate') && field === 'rate')
      return String(Number(b.ratePercent.toPrecision(8)));
    if (field === 'total') return input.total;
    if (field === 'accepted') return input.accepted;
    return input.rate;
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Overall program statistics only — not your personal chance of admission.
        Leave fields empty until you enter two known values.
      </p>

      <div>
        <label className={labelClass} htmlFor="ar-mode">
          Calculate
          <InfoTooltip content="Choose which value to solve. The other two are inputs." />
        </label>
        <select
          id="ar-mode"
          className={selectClass}
          value={input.solveTarget}
          onChange={(e) =>
            set({ solveTarget: e.target.value as SolveTarget })
          }
        >
          {(Object.keys(SOLVE_TARGET_LABELS) as SolveTarget[]).map((k) => (
            <option key={k} value={k}>
              {SOLVE_TARGET_LABELS[k]}
            </option>
          ))}
        </select>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="ar-total">
          Total number of applicants
          {solved('total') ? (
            <span className="text-xs font-normal text-muted-foreground">
              (calculated
              {result?.breakdown.totalIsEstimate ? ', estimate' : ''})
            </span>
          ) : null}
        </label>
        <FieldShell error={errors.total}>
          <input
            id="ar-total"
            className={inputClass}
            inputMode="numeric"
            placeholder="e.g. 10000"
            readOnly={solved('total')}
            value={display('total')}
            onChange={(e) => {
              if (!solved('total')) set({ total: e.target.value });
            }}
          />
        </FieldShell>
        {errors.total ? (
          <p className="mt-1 text-xs text-rose-600">{errors.total}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="ar-acc">
          Number of applicants accepted
          {solved('accepted') ? (
            <span className="text-xs font-normal text-muted-foreground">
              (calculated
              {result?.breakdown.acceptedIsEstimate ? ', estimate' : ''})
            </span>
          ) : null}
        </label>
        <FieldShell error={errors.accepted}>
          <input
            id="ar-acc"
            className={inputClass}
            inputMode="numeric"
            placeholder="e.g. 1500"
            readOnly={solved('accepted')}
            value={display('accepted')}
            onChange={(e) => {
              if (!solved('accepted')) set({ accepted: e.target.value });
            }}
          />
        </FieldShell>
        {errors.accepted ? (
          <p className="mt-1 text-xs text-rose-600">{errors.accepted}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="ar-rate">
          Acceptance rate (%)
          {solved('rate') ? (
            <span className="text-xs font-normal text-muted-foreground">
              (calculated)
            </span>
          ) : null}
        </label>
        <FieldShell error={errors.rate}>
          <input
            id="ar-rate"
            className={inputClass}
            inputMode="decimal"
            placeholder="e.g. 15"
            readOnly={solved('rate')}
            value={display('rate')}
            onChange={(e) => {
              if (!solved('rate')) set({ rate: e.target.value });
            }}
          />
          <span className="pr-3 text-xs text-muted-foreground">%</span>
        </FieldShell>
        {errors.rate ? (
          <p className="mt-1 text-xs text-rose-600">{errors.rate}</p>
        ) : null}
      </div>

      <section className={sectionClass}>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.showHistory}
            onChange={(e) => set({ showHistory: e.target.checked })}
          />
          Compare acceptance rates across years (hypothetical examples)
        </label>
        {input.showHistory ? (
          <div className="mt-3 space-y-2">
            {errors.history ? (
              <p className="text-xs text-rose-600">{errors.history}</p>
            ) : null}
            {input.history.map((row, idx) => (
              <div key={row.id} className="grid gap-2 sm:grid-cols-3">
                <FieldShell>
                  <input
                    className={inputClass}
                    value={row.year}
                    onChange={(e) => {
                      const history = [...input.history];
                      history[idx] = { ...row, year: e.target.value };
                      set({ history });
                    }}
                    aria-label={`Year ${idx + 1}`}
                  />
                </FieldShell>
                <FieldShell>
                  <input
                    className={inputClass}
                    inputMode="numeric"
                    value={row.total}
                    onChange={(e) => {
                      const history = [...input.history];
                      history[idx] = { ...row, total: e.target.value };
                      set({ history });
                    }}
                    aria-label={`Year ${idx + 1} total`}
                    placeholder="Total"
                  />
                </FieldShell>
                <FieldShell>
                  <input
                    className={inputClass}
                    inputMode="numeric"
                    value={row.accepted}
                    onChange={(e) => {
                      const history = [...input.history];
                      history[idx] = { ...row, accepted: e.target.value };
                      set({ history });
                    }}
                    aria-label={`Year ${idx + 1} accepted`}
                    placeholder="Accepted"
                  />
                </FieldShell>
              </div>
            ))}
            <p className="text-xs text-muted-foreground">
              Prefill rows are hypothetical examples — not real institution data.
            </p>
          </div>
        ) : null}
      </section>

      <section className={sectionClass}>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.showScenario}
            onChange={(e) => set({ showScenario: e.target.checked })}
          />
          Acceptance rate scenario planner (hypothetical)
        </label>
        {input.showScenario ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="ar-ex-app">
                Additional applicants
              </label>
              <FieldShell error={errors.scenarioExtraApplicants}>
                <input
                  id="ar-ex-app"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.scenarioExtraApplicants}
                  onChange={(e) =>
                    set({ scenarioExtraApplicants: e.target.value })
                  }
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="ar-ex-acc">
                Additional accepted
              </label>
              <FieldShell error={errors.scenarioExtraAccepted}>
                <input
                  id="ar-ex-acc"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.scenarioExtraAccepted}
                  onChange={(e) =>
                    set({ scenarioExtraAccepted: e.target.value })
                  }
                />
              </FieldShell>
            </div>
          </div>
        ) : null}
      </section>

      <section className={sectionClass}>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.showTarget}
            onChange={(e) => set({ showTarget: e.target.checked })}
          />
          Target acceptance rate utility
        </label>
        {input.showTarget ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="ar-target">
              Target rate (%)
            </label>
            <FieldShell error={errors.targetRate}>
              <input
                id="ar-target"
                className={inputClass}
                inputMode="decimal"
                value={input.targetRate}
                onChange={(e) => set({ targetRate: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">%</span>
            </FieldShell>
            <p className="mt-1 text-xs text-muted-foreground">
              Uses the solved/current total applicants. Not an official quota.
            </p>
          </div>
        ) : null}
      </section>
    </div>
  );
}
