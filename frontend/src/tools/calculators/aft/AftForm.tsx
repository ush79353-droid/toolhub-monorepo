'use client';

import { AGE_BANDS, type AlternateKind } from './scoring-tables';
import { AftResults } from './AftResults';
import { convertWeightDisplay } from './validation';
import type {
  AftFieldErrors,
  AftInput,
  AftResult,
  Sex,
  WeightUnit,
} from './types';
import type { AftStandard } from './scoring-tables';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const errClass = 'mt-1 text-xs text-destructive';

interface Props {
  input: AftInput;
  errors: AftFieldErrors;
  result: AftResult | null;
  onChange: (input: AftInput) => void;
}

export function AftForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<AftInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Standards effective 1 June 2025 (approved 15 May 2025). Combat uses the
        sex-neutral M|C column; General uses age- and sex-normed tables.
      </p>

      <div>
        <p className="mb-2 text-[13px] font-semibold text-accent">Your details</p>
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="aft-age">
              Age group
            </label>
            <select
              id="aft-age"
              className={`${selectClass} w-full`}
              value={input.ageBand}
              onChange={(e) =>
                set({ ageBand: e.target.value as AftInput['ageBand'] })
              }
            >
              {AGE_BANDS.map((b) => (
                <option key={b} value={b}>
                  {b === '62+' ? 'Over 62' : b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="aft-std">
              AFT standard
            </label>
            <select
              id="aft-std"
              className={`${selectClass} w-full`}
              value={input.standard}
              onChange={(e) =>
                set({ standard: e.target.value as AftStandard })
              }
            >
              <option value="general">General (non-combat)</option>
              <option value="combat">Combat</option>
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="aft-sex">
              Sex
            </label>
            <select
              id="aft-sex"
              className={`${selectClass} w-full`}
              value={input.sex}
              disabled={input.standard === 'combat'}
              onChange={(e) => set({ sex: e.target.value as Sex })}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            {input.standard === 'combat' ? (
              <p className="mt-1 text-[11px] text-muted-foreground">
                Combat scoring is sex-neutral (M|C column).
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <div>
        <p className="mb-2 text-[13px] font-semibold text-accent">
          Your performance
        </p>
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="aft-dl">
              3-Rep Max Deadlift (MDL)
            </label>
            <div className="flex gap-2">
              <div className={shellClass}>
                <input
                  id="aft-dl"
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
              <p className={errClass}>{errors.deadlift}</p>
            ) : null}
          </div>

          <div>
            <label className={labelClass} htmlFor="aft-hrp">
              Hand-Release Push-Ups (HRP) in 2 minutes
            </label>
            <div className={shellClass}>
              <input
                id="aft-hrp"
                className={inputClass}
                inputMode="numeric"
                value={input.pushUps}
                onChange={(e) => set({ pushUps: e.target.value })}
                aria-describedby="aft-hrp-u"
              />
              <span
                id="aft-hrp-u"
                className="shrink-0 pr-3 text-sm text-muted-foreground"
              >
                reps
              </span>
            </div>
            {errors.pushUps ? (
              <p className={errClass}>{errors.pushUps}</p>
            ) : null}
          </div>

          <TimePair
            id="aft-sdc"
            label="Sprint-Drag-Carry (SDC) time"
            min={input.sdcMin}
            sec={input.sdcSec}
            error={errors.sdc}
            onMin={(v) => set({ sdcMin: v })}
            onSec={(v) => set({ sdcSec: v })}
          />

          <TimePair
            id="aft-plk"
            label="Plank (PLK) time"
            min={input.plankMin}
            sec={input.plankSec}
            error={errors.plank}
            onMin={(v) => set({ plankMin: v })}
            onSec={(v) => set({ plankSec: v })}
          />

          <label className="flex items-start gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="mt-1"
              checked={input.medicalAlternate}
              onChange={(e) =>
                set({ medicalAlternate: e.target.checked })
              }
            />
            <span>
              I have a medical condition that impedes me executing the Two-Mile
              Run event.
            </span>
          </label>

          {input.medicalAlternate ? (
            <div className="space-y-3 rounded-lg border border-border bg-muted/20 p-3">
              <div>
                <label className={labelClass} htmlFor="aft-alt-kind">
                  Alternate aerobic event
                </label>
                <select
                  id="aft-alt-kind"
                  className={`${selectClass} w-full`}
                  value={input.alternateKind}
                  onChange={(e) =>
                    set({
                      alternateKind: e.target.value as AlternateKind,
                    })
                  }
                >
                  <option value="walk">2.5-mile walk</option>
                  <option value="bike">12 km bike</option>
                  <option value="swim">1 km swim</option>
                  <option value="row">5 km row</option>
                </select>
              </div>
              <TimePair
                id="aft-alt"
                label="Alternate event time"
                min={input.altMin}
                sec={input.altSec}
                error={errors.alternate}
                onMin={(v) => set({ altMin: v })}
                onSec={(v) => set({ altSec: v })}
              />
              <p className="text-[11px] text-muted-foreground">
                Official alternate events are Go/No-Go (no 0–100 points). A Go
                credits the 60-point event minimum toward the composite for this
                educational estimate.
              </p>
            </div>
          ) : (
            <TimePair
              id="aft-run"
              label="Two-Mile Run (2MR) time"
              min={input.runMin}
              sec={input.runSec}
              error={errors.run}
              onMin={(v) => set({ runMin: v })}
              onSec={(v) => set({ runSec: v })}
            />
          )}
        </div>
      </div>

      <AftResults result={result} />
    </div>
  );
}

function TimePair({
  id,
  label,
  min,
  sec,
  error,
  onMin,
  onSec,
}: {
  id: string;
  label: string;
  min: string;
  sec: string;
  error?: string;
  onMin: (v: string) => void;
  onSec: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`${id}-min`}>
        {label}
      </label>
      <div className="flex gap-2">
        <div className={shellClass}>
          <input
            id={`${id}-min`}
            className={inputClass}
            inputMode="numeric"
            value={min}
            onChange={(e) => onMin(e.target.value)}
            aria-label={`${label} minutes`}
          />
          <span className="shrink-0 pr-3 text-sm text-muted-foreground">
            min
          </span>
        </div>
        <div className={shellClass}>
          <input
            id={`${id}-sec`}
            className={inputClass}
            inputMode="numeric"
            value={sec}
            onChange={(e) => onSec(e.target.value)}
            aria-label={`${label} seconds`}
          />
          <span className="shrink-0 pr-3 text-sm text-muted-foreground">
            sec
          </span>
        </div>
      </div>
      {error ? <p className={errClass}>{error}</p> : null}
    </div>
  );
}
