'use client';

import { AcftResults } from './AcftResults';
import {
  convertDistanceDisplay,
  convertWeightDisplay,
} from './validation';
import type { DemandCategory } from './scoring-tables';
import type {
  AcftFieldErrors,
  AcftInput,
  AcftResult,
  CoreEvent,
  DistanceUnit,
  WeightUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: AcftInput;
  errors: AcftFieldErrors;
  result: AcftResult | null;
  onChange: (input: AcftInput) => void;
}

export function AcftForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<AcftInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Historical ACFT only. The Army replaced ACFT with the AFT effective 1
        June 2025. This tool is educational and not the current test of record.
      </p>

      <div>
        <label className={labelClass} htmlFor="acft-demand">
          Unit type (physical demand)
        </label>
        <select
          id="acft-demand"
          className={`${selectClass} w-full`}
          value={input.demand}
          onChange={(e) => set({ demand: e.target.value as DemandCategory })}
        >
          <option value="heavy">Heavy (min 70/event)</option>
          <option value="significant">Significant (min 65/event)</option>
          <option value="moderate">Moderate (min 60/event)</option>
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="acft-core">
          Core event
        </label>
        <select
          id="acft-core"
          className={`${selectClass} w-full`}
          value={input.coreEvent}
          onChange={(e) => set({ coreEvent: e.target.value as CoreEvent })}
        >
          <option value="legTuck">Leg tuck</option>
          <option value="plank">Plank</option>
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="acft-dl">
          3-repetition maximum deadlift
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="acft-dl"
              className={inputClass}
              inputMode="decimal"
              value={input.deadlift}
              onChange={(e) => set({ deadlift: e.target.value })}
            />
          </div>
          <select
            aria-label="Deadlift unit"
            className={selectClass}
            value={input.deadliftUnit}
            onChange={(e) => {
              const next = e.target.value as WeightUnit;
              set({
                deadliftUnit: next,
                deadlift: convertWeightDisplay(
                  input.deadlift,
                  input.deadliftUnit,
                  next,
                ),
              });
            }}
          >
            <option value="lb">lb</option>
            <option value="kg">kg</option>
          </select>
        </div>
        {errors.deadlift ? (
          <p className="mt-1 text-xs text-rose-600">{errors.deadlift}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="acft-spt">
          Standing power throw
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="acft-spt"
              className={inputClass}
              inputMode="decimal"
              value={input.powerThrow}
              onChange={(e) => set({ powerThrow: e.target.value })}
            />
          </div>
          <select
            aria-label="Throw unit"
            className={selectClass}
            value={input.powerThrowUnit}
            onChange={(e) => {
              const next = e.target.value as DistanceUnit;
              set({
                powerThrowUnit: next,
                powerThrow: convertDistanceDisplay(
                  input.powerThrow,
                  input.powerThrowUnit,
                  next,
                ),
              });
            }}
          >
            <option value="m">m</option>
            <option value="ft">ft</option>
          </select>
        </div>
        {errors.powerThrow ? (
          <p className="mt-1 text-xs text-rose-600">{errors.powerThrow}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="acft-hrp">
          Hand-release push-ups (2 minutes)
        </label>
        <div className={shellClass}>
          <input
            id="acft-hrp"
            className={inputClass}
            inputMode="numeric"
            value={input.pushUps}
            onChange={(e) => set({ pushUps: e.target.value })}
          />
          <span className="pr-3 text-xs text-muted-foreground">reps</span>
        </div>
        {errors.pushUps ? (
          <p className="mt-1 text-xs text-rose-600">{errors.pushUps}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass}>Sprint-drag-carry</label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              className={inputClass}
              inputMode="numeric"
              placeholder="min"
              value={input.sdcMin}
              onChange={(e) => set({ sdcMin: e.target.value })}
              aria-label="SDC minutes"
            />
          </div>
          <div className={shellClass}>
            <input
              className={inputClass}
              inputMode="numeric"
              placeholder="sec"
              value={input.sdcSec}
              onChange={(e) => set({ sdcSec: e.target.value })}
              aria-label="SDC seconds"
            />
          </div>
        </div>
        {errors.sdc ? (
          <p className="mt-1 text-xs text-rose-600">{errors.sdc}</p>
        ) : null}
      </div>

      {input.coreEvent === 'legTuck' ? (
        <div>
          <label className={labelClass} htmlFor="acft-ltk">
            Leg tuck
          </label>
          <div className={shellClass}>
            <input
              id="acft-ltk"
              className={inputClass}
              inputMode="numeric"
              value={input.legTucks}
              onChange={(e) => set({ legTucks: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">reps</span>
          </div>
        </div>
      ) : (
        <div>
          <label className={labelClass}>Plank</label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                className={inputClass}
                inputMode="numeric"
                placeholder="min"
                value={input.plankMin}
                onChange={(e) => set({ plankMin: e.target.value })}
                aria-label="Plank minutes"
              />
            </div>
            <div className={shellClass}>
              <input
                className={inputClass}
                inputMode="numeric"
                placeholder="sec"
                value={input.plankSec}
                onChange={(e) => set({ plankSec: e.target.value })}
                aria-label="Plank seconds"
              />
            </div>
          </div>
        </div>
      )}
      {errors.core ? (
        <p className="mt-1 text-xs text-rose-600">{errors.core}</p>
      ) : null}

      <div>
        <label className={labelClass}>Two-mile run</label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              className={inputClass}
              inputMode="numeric"
              placeholder="min"
              value={input.runMin}
              onChange={(e) => set({ runMin: e.target.value })}
              aria-label="Run minutes"
            />
          </div>
          <div className={shellClass}>
            <input
              className={inputClass}
              inputMode="numeric"
              placeholder="sec"
              value={input.runSec}
              onChange={(e) => set({ runSec: e.target.value })}
              aria-label="Run seconds"
            />
          </div>
        </div>
        {errors.run ? (
          <p className="mt-1 text-xs text-rose-600">{errors.run}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <AcftResults result={result} />
    </div>
  );
}
