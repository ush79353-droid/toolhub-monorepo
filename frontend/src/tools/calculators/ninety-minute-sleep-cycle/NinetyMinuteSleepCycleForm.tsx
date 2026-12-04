'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { NinetyMinuteSleepCycleResults } from './NinetyMinuteSleepCycleResults';
import type {
  NinetyMinuteSleepCycleFieldErrors,
  NinetyMinuteSleepCycleInput,
  NinetyMinuteSleepCycleResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';

/** 15-minute steps across 24h for selectors. */
const TIME_OPTIONS: string[] = Array.from({ length: 96 }, (_, i) => {
  const total = i * 15;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
});

const HOUR_OPTIONS = [4, 5, 6, 7, 8, 9, 10, 11] as const;

interface Props {
  input: NinetyMinuteSleepCycleInput;
  errors: NinetyMinuteSleepCycleFieldErrors;
  result: NinetyMinuteSleepCycleResult | null;
  onChange: (input: NinetyMinuteSleepCycleInput) => void;
}

export function NinetyMinuteSleepCycleForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<NinetyMinuteSleepCycleInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Results update as you change values. Suggestions use bedtime or wake
        time plus fall-asleep latency and complete sleep cycles (~90 minutes by
        default). Individual sleep stages vary — educational only.
      </p>

      <fieldset className="space-y-3.5">
        <legend className="text-sm font-semibold text-accent">
          Your sleeping habit and sleep cycles
        </legend>

        <div>
          <label className={labelClass} htmlFor="nmsc-latency">
            Time to fall asleep
          </label>
          <div className="relative flex h-11 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring">
            <input
              id="nmsc-latency"
              className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none"
              inputMode="numeric"
              value={input.latencyMinutes}
              onChange={(e) => set({ latencyMinutes: e.target.value })}
              aria-invalid={Boolean(errors.latencyMinutes)}
              autoComplete="off"
            />
            <span className="pr-3 text-xs text-muted-foreground">minutes</span>
          </div>
          {errors.latencyMinutes ? (
            <p className="mt-1 text-xs text-rose-600">{errors.latencyMinutes}</p>
          ) : null}
        </div>

        <label className="flex items-center gap-2.5 text-sm text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 accent-primary"
            checked={input.customCycles}
            onChange={(e) => set({ customCycles: e.target.checked })}
          />
          Enter custom sleep cycle lengths
        </label>

        {input.customCycles ? (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {input.cycleLengths.map((value, index) => (
              <div key={`cycle-${index}`}>
                <label className={labelClass} htmlFor={`nmsc-cycle-${index}`}>
                  Cycle {index + 1}
                </label>
                <div className="relative flex h-11 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring">
                  <input
                    id={`nmsc-cycle-${index}`}
                    className="h-11 w-full bg-transparent px-3 text-sm tabular-nums outline-none"
                    inputMode="numeric"
                    value={value}
                    onChange={(e) => {
                      const next = [...input.cycleLengths] as NinetyMinuteSleepCycleInput['cycleLengths'];
                      next[index] = e.target.value;
                      set({ cycleLengths: next });
                    }}
                    autoComplete="off"
                  />
                  <span className="pr-2 text-xs text-muted-foreground">min</span>
                </div>
              </div>
            ))}
          </div>
        ) : null}
        {errors.cycleLengths ? (
          <p className="text-xs text-rose-600">{errors.cycleLengths}</p>
        ) : null}
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-accent">
          Your wake-up times
        </legend>
        <div>
          <label className={labelClass} htmlFor="nmsc-bedtime">
            Sleeping time
          </label>
          <select
            id="nmsc-bedtime"
            className={inputClass}
            value={input.bedtime}
            onChange={(e) => set({ bedtime: e.target.value })}
            aria-invalid={Boolean(errors.bedtime)}
          >
            <option value="">Select bedtime</option>
            {TIME_OPTIONS.map((t) => (
              <option key={`bed-${t}`} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.bedtime ? (
            <p className="mt-1 text-xs text-rose-600">{errors.bedtime}</p>
          ) : null}
        </div>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-accent">
          Your sleeping times
        </legend>
        <div>
          <label className={labelClass} htmlFor="nmsc-wake">
            Waking up time
          </label>
          <select
            id="nmsc-wake"
            className={inputClass}
            value={input.wakeTime}
            onChange={(e) => set({ wakeTime: e.target.value })}
            aria-invalid={Boolean(errors.wakeTime)}
          >
            <option value="">Select wake time</option>
            {TIME_OPTIONS.map((t) => (
              <option key={`wake-${t}`} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.wakeTime ? (
            <p className="mt-1 text-xs text-rose-600">{errors.wakeTime}</p>
          ) : null}
        </div>
      </fieldset>

      <NinetyMinuteSleepCycleResults result={result} />

      <div className="rounded-xl border border-border">
        <button
          type="button"
          className="flex h-11 w-full items-center justify-between gap-2 px-3.5 text-left text-sm font-semibold text-accent"
          onClick={() => set({ dangerOpen: !input.dangerOpen })}
          aria-expanded={input.dangerOpen}
        >
          How dangerous is my sleep routine?
          {input.dangerOpen ? (
            <ChevronUp className="h-4 w-4" aria-hidden />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden />
          )}
        </button>
        {input.dangerOpen ? (
          <div className="space-y-3 border-t border-border px-3.5 py-3">
            <p className="text-xs leading-relaxed text-muted-foreground">
              Average nightly sleep duration (rounded to a whole hour). Shows
              the published all-cause mortality association vs 7 hours/night
              from Shen et al. 2016 (nighttime sleep). Not derived from cycle
              arithmetic and not a personal medical risk score.
            </p>
            <div>
              <label className={labelClass} htmlFor="nmsc-avg-hours">
                Night-time sleep duration
              </label>
              <select
                id="nmsc-avg-hours"
                className={inputClass}
                value={input.averageSleepHours}
                onChange={(e) => set({ averageSleepHours: e.target.value })}
                aria-invalid={Boolean(errors.averageSleepHours)}
              >
                <option value="">Select hours</option>
                {HOUR_OPTIONS.map((h) => (
                  <option key={h} value={String(h)}>
                    {h} hours
                  </option>
                ))}
              </select>
              {errors.averageSleepHours ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.averageSleepHours}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
