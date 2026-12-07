'use client';

import type {
  DogHeatCycleFieldErrors,
  DogHeatCycleInput,
  DogHeatCycleResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: DogHeatCycleInput;
  errors: DogHeatCycleFieldErrors;
  result: DogHeatCycleResult | null;
  onChange: (input: DogHeatCycleInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DogHeatCycleForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DogHeatCycleInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="heat-first">
            First day of the cycle
          </label>
          <div className={shellClass}>
            <input
              id="heat-first"
              type="date"
              className={inputClass}
              value={input.firstDay}
              onChange={(e) => set({ firstDay: e.target.value })}
              aria-invalid={Boolean(errors.firstDay)}
            />
          </div>
          <FieldError message={errors.firstDay} />
        </div>

        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.useCustomLength}
            onChange={(e) => set({ useCustomLength: e.target.checked })}
          />
          Enter your dog&apos;s heat cycle length (if you know it)
        </label>

        {input.useCustomLength ? (
          <div>
            <label className={labelClass} htmlFor="heat-len">
              Cycle length
            </label>
            <div className={shellClass}>
              <input
                id="heat-len"
                className={inputClass}
                inputMode="decimal"
                value={input.cycleLengthMonths}
                onChange={(e) => set({ cycleLengthMonths: e.target.value })}
                aria-invalid={Boolean(errors.cycleLengthMonths)}
                autoComplete="off"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                months
              </span>
            </div>
            <FieldError message={errors.cycleLengthMonths} />
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-medium text-accent">Estimated dates</p>
        <div>
          <p className={labelClass}>Heat window (approx.)</p>
          <div className={readClass}>
            {result
              ? `${result.heatEndEarly} – ${result.heatEndLate}`
              : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Next heat (typical 5–8 months)</p>
          <div className={readClass}>
            {result
              ? `${result.nextHeatEarly} – ${result.nextHeatLate}`
              : '—'}
          </div>
        </div>
        {input.useCustomLength ? (
          <div>
            <p className={labelClass}>Next heat (your cycle length)</p>
            <div className={readClass}>
              {result?.nextHeatCustom ?? '—'}
            </div>
          </div>
        ) : null}
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
