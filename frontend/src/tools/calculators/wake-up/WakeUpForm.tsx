'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import type {
  WakeUpFieldErrors,
  WakeUpInput,
  WakeUpResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

const TIME_OPTIONS: string[] = Array.from({ length: 96 }, (_, i) => {
  const total = i * 15;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
});

const HOUR_OPTIONS = [4, 5, 6, 7, 8, 9, 10, 11] as const;

interface Props {
  input: WakeUpInput;
  errors: WakeUpFieldErrors;
  result: WakeUpResult | null;
  onChange: (input: WakeUpInput) => void;
}

export function WakeUpForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<WakeUpInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Your sleeping habit and sleep cycles — pick bedtime and/or wake time for
        3–6 cycle suggestions (default 90 min).
      </p>

      <div>
        <label className={labelClass} htmlFor="wu-latency">
          Time to fall asleep
        </label>
        <div className="relative flex h-11 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring">
          <input
            id="wu-latency"
            className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums outline-none"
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

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          checked={input.customCycles}
          onChange={(e) => set({ customCycles: e.target.checked })}
        />
        Enter custom sleep cycle lengths
      </label>

      {input.customCycles ? (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {input.cycleLengths.map((value, index) => (
            <div key={`wu-c-${index}`}>
              <label className={labelClass} htmlFor={`wu-c-${index}`}>
                Cycle {index + 1}
              </label>
              <div className="relative flex h-11 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring">
                <input
                  id={`wu-c-${index}`}
                  className="h-11 w-full bg-transparent px-3 text-sm tabular-nums outline-none"
                  inputMode="numeric"
                  value={value}
                  onChange={(e) => {
                    const next = [
                      ...input.cycleLengths,
                    ] as WakeUpInput['cycleLengths'];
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

      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-accent">
          Your wake-up times
        </legend>
        <p className="text-xs text-muted-foreground">
          Find wake-up times from your sleeping time.
        </p>
        <div>
          <label className={labelClass} htmlFor="wu-bed">
            Sleeping time
          </label>
          <select
            id="wu-bed"
            className={selectClass}
            value={input.bedtime}
            onChange={(e) => set({ bedtime: e.target.value })}
          >
            <option value="">Select</option>
            {TIME_OPTIONS.map((t) => (
              <option key={`b-${t}`} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        {result && result.wakeSuggestions.length > 0 ? (
          <ul className="space-y-1 text-sm tabular-nums text-accent">
            {result.wakeSuggestions.map((s) => (
              <li key={`w-${s.cycles}`}>
                {s.cycles} cycles: <span className="font-semibold">{s.timeLabel}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-muted-foreground">Select a sleeping time.</p>
        )}
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-accent">
          Your sleeping times
        </legend>
        <p className="text-xs text-muted-foreground">
          Find bedtimes from your target waking-up time.
        </p>
        <div>
          <label className={labelClass} htmlFor="wu-wake">
            Waking up time
          </label>
          <select
            id="wu-wake"
            className={selectClass}
            value={input.wakeTime}
            onChange={(e) => set({ wakeTime: e.target.value })}
          >
            <option value="">Select</option>
            {TIME_OPTIONS.map((t) => (
              <option key={`w-${t}`} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        {result && result.bedtimeSuggestions.length > 0 ? (
          <ul className="space-y-1 text-sm tabular-nums text-accent">
            {result.bedtimeSuggestions.map((s) => (
              <li key={`s-${s.cycles}`}>
                {s.cycles} cycles: <span className="font-semibold">{s.timeLabel}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-muted-foreground">
            Select a waking-up time.
          </p>
        )}
      </fieldset>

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
              Optional average nightly sleep hours shows published all-cause
              mortality association vs 7 h/night (Shen et al. 2016). Not from
              cycle math; not a personal prognosis.
            </p>
            <div>
              <label className={labelClass} htmlFor="wu-avg">
                Night-time sleep duration
              </label>
              <select
                id="wu-avg"
                className={selectClass}
                value={input.averageSleepHours}
                onChange={(e) => set({ averageSleepHours: e.target.value })}
              >
                <option value="">Select hours</option>
                {HOUR_OPTIONS.map((h) => (
                  <option key={h} value={String(h)}>
                    {h} hours
                  </option>
                ))}
              </select>
            </div>
            {result?.mortality ? (
              <p className="text-sm text-accent">
                {result.mortality.percentIncrease === 0
                  ? 'No added association vs 7 hours/night (reference).'
                  : `About ${result.mortality.percentIncrease}% higher all-cause mortality association vs 7 hours/night (RR ${result.mortality.relativeRisk.toFixed(2)}).`}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
