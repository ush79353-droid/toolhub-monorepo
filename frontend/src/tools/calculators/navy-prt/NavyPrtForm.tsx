'use client';

import { NavyPrtResults } from './NavyPrtResults';
import {
  CARDIO_LABELS,
  PRT_ALTITUDE_NOTE,
  type CardioEvent,
  type Elevation,
  type Sex,
} from './scoring-tables';
import type { NavyPrtFieldErrors, NavyPrtInput, NavyPrtResult } from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const errClass = 'mt-1 text-xs text-destructive';

const CARDIO_OPTIONS: CardioEvent[] = [
  'run15Mi',
  'swim500Yd',
  'swim450m',
  'row2km',
];

interface Props {
  input: NavyPrtInput;
  errors: NavyPrtFieldErrors;
  result: NavyPrtResult | null;
  onChange: (input: NavyPrtInput) => void;
}

export function NavyPrtForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<NavyPrtInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-sky-200/80 bg-sky-50/80 px-3 py-2.5 text-xs leading-relaxed text-sky-950">
        Scoring uses Guide 5 (JUN 2021) tables from the official Navy Physical
        Readiness Test guide. Current fleet PFAs may publish newer Guide-5A
        tables — confirm with your CFL before treating results as official.
      </p>

      <div>
        <p className="mb-2 text-[13px] font-semibold text-accent">Your details</p>
        <div className="space-y-3">
          <fieldset>
            <legend className={labelClass}>Sex</legend>
            <div className="flex gap-4 text-sm text-accent">
              {(['male', 'female'] as Sex[]).map((s) => (
                <label key={s} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="navy-prt-sex"
                    checked={input.sex === s}
                    onChange={() => set({ sex: s })}
                  />
                  {s === 'male' ? 'Male' : 'Female'}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label className={labelClass} htmlFor="navy-prt-age">
              Age (years)
            </label>
            <div className={shellClass}>
              <input
                id="navy-prt-age"
                className={inputClass}
                inputMode="numeric"
                placeholder="e.g. 18"
                value={input.ageYears}
                onChange={(e) => set({ ageYears: e.target.value })}
                aria-invalid={Boolean(errors.ageYears)}
              />
            </div>
            {errors.ageYears ? (
              <p className={errClass}>{errors.ageYears}</p>
            ) : (
              <p className="mt-1 text-[11px] text-muted-foreground">
                PRT tables use 11 age bands from 17–19 through 65+.
              </p>
            )}
          </div>

          <div>
            <label className={labelClass} htmlFor="navy-prt-elevation">
              Test elevation
            </label>
            <select
              id="navy-prt-elevation"
              className={selectClass}
              value={input.elevation}
              onChange={(e) =>
                set({ elevation: e.target.value as Elevation })
              }
            >
              <option value="below5000">Below 5,000 ft</option>
              <option value="atOrAbove5000">5,000 ft or higher</option>
            </select>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {PRT_ALTITUDE_NOTE}
            </p>
          </div>
        </div>
      </div>

      <div>
        <p className="mb-2 text-[13px] font-semibold text-accent">
          Your performance
        </p>
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="navy-prt-pu">
              Push-ups (2 minutes)
            </label>
            <div className={shellClass}>
              <input
                id="navy-prt-pu"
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
            <span className={labelClass}>Forearm plank</span>
            <TimeFields
              min={input.plankMin}
              sec={input.plankSec}
              error={errors.plank}
              onMin={(v) => set({ plankMin: v })}
              onSec={(v) => set({ plankSec: v })}
              ariaLabel="Plank"
            />
          </div>

          <fieldset>
            <legend className={labelClass}>Cardio event</legend>
            <div className="space-y-2 text-sm text-accent">
              {CARDIO_OPTIONS.map((c) => (
                <label key={c} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="navy-prt-cardio"
                    checked={input.cardio === c}
                    onChange={() => set({ cardio: c })}
                  />
                  {CARDIO_LABELS[c]}
                </label>
              ))}
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">
              The alternate is a 450-meter swim (not a run). Bike and treadmill
              options require CO approval and are not scored here.
            </p>
          </fieldset>

          <div>
            <span className={labelClass}>{CARDIO_LABELS[input.cardio]}</span>
            <TimeFields
              min={input.cardioMin}
              sec={input.cardioSec}
              error={errors.cardio}
              onMin={(v) => set({ cardioMin: v })}
              onSec={(v) => set({ cardioSec: v })}
              ariaLabel={CARDIO_LABELS[input.cardio]}
            />
          </div>
        </div>
      </div>

      <div>
        <p className="mb-2 text-[13px] font-semibold text-accent">Results</p>
        <NavyPrtResults result={result} />
      </div>
    </div>
  );
}

function TimeFields({
  min,
  sec,
  error,
  onMin,
  onSec,
  ariaLabel,
}: {
  min: string;
  sec: string;
  error?: string;
  onMin: (v: string) => void;
  onSec: (v: string) => void;
  ariaLabel: string;
}) {
  return (
    <>
      <div className="flex gap-2">
        <div className={shellClass}>
          <input
            className={inputClass}
            inputMode="numeric"
            placeholder="Min"
            aria-label={`${ariaLabel} minutes`}
            value={min}
            onChange={(e) => onMin(e.target.value)}
            aria-invalid={Boolean(error)}
          />
        </div>
        <div className={shellClass}>
          <input
            className={inputClass}
            inputMode="numeric"
            placeholder="Sec"
            aria-label={`${ariaLabel} seconds`}
            value={sec}
            onChange={(e) => onSec(e.target.value)}
            aria-invalid={Boolean(error)}
          />
        </div>
      </div>
      {error ? <p className={errClass}>{error}</p> : null}
    </>
  );
}