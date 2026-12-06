'use client';

import { ApftResults } from './ApftResults';
import { APFT_RETIRED_NOTICE } from './scoring-tables';
import type { ApftFieldErrors, ApftInput, ApftResult, Sex } from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const errClass = 'mt-1 text-xs text-destructive';

interface Props {
  input: ApftInput;
  errors: ApftFieldErrors;
  result: ApftResult | null;
  onChange: (input: ApftInput) => void;
}

export function ApftForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<ApftInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-amber-200/80 bg-amber-50/80 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        <span className="font-semibold">Legacy test.</span> {APFT_RETIRED_NOTICE}{' '}
        Use for historical scores only; the ACFT and AFT are the current Army
        fitness tests.
      </p>

      <div>
        <p className="mb-2 text-[13px] font-semibold text-accent">Your details</p>
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="apft-sex">
              Sex
            </label>
            <select
              id="apft-sex"
              className={selectClass}
              value={input.sex}
              onChange={(e) => set({ sex: e.target.value as Sex })}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="apft-age">
              Age (years)
            </label>
            <div className={shellClass}>
              <input
                id="apft-age"
                className={inputClass}
                inputMode="numeric"
                placeholder="e.g. 26"
                value={input.ageYears}
                onChange={(e) => set({ ageYears: e.target.value })}
                aria-invalid={Boolean(errors.ageYears)}
              />
            </div>
            {errors.ageYears ? (
              <p className={errClass}>{errors.ageYears}</p>
            ) : (
              <p className="mt-1 text-[11px] text-muted-foreground">
                APFT tables use age bands 17–21 through 62+.
              </p>
            )}
          </div>
        </div>
      </div>

      <div>
        <p className="mb-2 text-[13px] font-semibold text-accent">
          Your performance
        </p>
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="apft-pu">
              Push-ups (2 minutes)
            </label>
            <div className={shellClass}>
              <input
                id="apft-pu"
                className={inputClass}
                inputMode="numeric"
                value={input.pushUps}
                onChange={(e) => set({ pushUps: e.target.value })}
                aria-invalid={Boolean(errors.pushUps)}
              />
            </div>
            {errors.pushUps ? <p className={errClass}>{errors.pushUps}</p> : null}
          </div>

          <div>
            <label className={labelClass} htmlFor="apft-su">
              Sit-ups (2 minutes)
            </label>
            <div className={shellClass}>
              <input
                id="apft-su"
                className={inputClass}
                inputMode="numeric"
                value={input.sitUps}
                onChange={(e) => set({ sitUps: e.target.value })}
                aria-invalid={Boolean(errors.sitUps)}
              />
            </div>
            {errors.sitUps ? <p className={errClass}>{errors.sitUps}</p> : null}
            <p className="mt-1 text-[11px] text-muted-foreground">
              Sit-up standards are the same for men and women on DA Form 705.
            </p>
          </div>

          <div>
            <label className={labelClass}>2-mile run time</label>
            <div className="flex gap-2">
              <div className={shellClass}>
                <input
                  className={inputClass}
                  inputMode="numeric"
                  placeholder="Min"
                  aria-label="Run minutes"
                  value={input.runMin}
                  onChange={(e) => set({ runMin: e.target.value })}
                  aria-invalid={Boolean(errors.run)}
                />
              </div>
              <div className={shellClass}>
                <input
                  className={inputClass}
                  inputMode="numeric"
                  placeholder="Sec"
                  aria-label="Run seconds"
                  value={input.runSec}
                  onChange={(e) => set({ runSec: e.target.value })}
                  aria-invalid={Boolean(errors.run)}
                />
              </div>
            </div>
            {errors.run ? <p className={errClass}>{errors.run}</p> : null}
          </div>
        </div>
      </div>

      <ApftResults result={result} />
    </div>
  );
}