'use client';

import { AGE_BANDS, type AgeBand, type Sex } from './scoring-tables';
import { AfptResults } from './AfptResults';
import { convertCircDisplay } from './validation';
import type {
  AerobicMode,
  AfptFieldErrors,
  AfptInput,
  AfptResult,
  CircUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const errClass = 'mt-1 text-xs text-destructive';

interface Props {
  input: AfptInput;
  errors: AfptFieldErrors;
  result: AfptResult | null;
  onChange: (input: AfptInput) => void;
}

export function AfptForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<AfptInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Legacy Air Force FA scorer (abdominal circumference model). Current DAF
        fitness guidance is at{' '}
        <a
          className="underline"
          href="https://www.af.mil/Fitness/"
          target="_blank"
          rel="noreferrer"
        >
          af.mil/Fitness
        </a>
        . Results are educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="afpt-age">
          Age
        </label>
        <select
          id="afpt-age"
          className={`${selectClass} w-full`}
          value={input.ageBand}
          onChange={(e) => set({ ageBand: e.target.value as AgeBand })}
        >
          {AGE_BANDS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className={labelClass}>Sex</legend>
        <div className="flex gap-4 text-sm text-accent">
          {(['female', 'male'] as Sex[]).map((s) => (
            <label key={s} className="flex items-center gap-2">
              <input
                type="radio"
                name="afpt-sex"
                checked={input.sex === s}
                onChange={() => set({ sex: s })}
              />
              {s === 'male' ? 'Male' : 'Female'}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="afpt-ac">
          Abdominal circumference
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="afpt-ac"
              className={inputClass}
              inputMode="decimal"
              value={input.circumference}
              onChange={(e) => set({ circumference: e.target.value })}
            />
          </div>
          <select
            aria-label="Circumference unit"
            className={selectClass}
            value={input.circUnit}
            onChange={(e) => {
              const next = e.target.value as CircUnit;
              set({
                circUnit: next,
                circumference: convertCircDisplay(
                  input.circumference,
                  input.circUnit,
                  next,
                ),
              });
            }}
          >
            <option value="cm">cm</option>
            <option value="in">inch</option>
          </select>
        </div>
        {errors.circumference ? (
          <p className={errClass}>{errors.circumference}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="afpt-pu">
          Push-ups (1 minute)
        </label>
        <div className={shellClass}>
          <input
            id="afpt-pu"
            className={inputClass}
            inputMode="numeric"
            value={input.pushUps}
            onChange={(e) => set({ pushUps: e.target.value })}
          />
        </div>
        {errors.pushUps ? <p className={errClass}>{errors.pushUps}</p> : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="afpt-su">
          Sit-ups (1 minute)
        </label>
        <div className={shellClass}>
          <input
            id="afpt-su"
            className={inputClass}
            inputMode="numeric"
            value={input.sitUps}
            onChange={(e) => set({ sitUps: e.target.value })}
          />
        </div>
        {errors.sitUps ? <p className={errClass}>{errors.sitUps}</p> : null}
      </div>

      <fieldset>
        <legend className={labelClass}>Aerobic exercise</legend>
        <div className="flex gap-4 text-sm text-accent">
          {(['walk', 'run'] as AerobicMode[]).map((m) => (
            <label key={m} className="flex items-center gap-2">
              <input
                type="radio"
                name="afpt-aero"
                checked={input.aerobic === m}
                onChange={() => set({ aerobic: m })}
              />
              {m === 'run' ? 'Run' : 'Walk'}
            </label>
          ))}
        </div>
      </fieldset>

      {input.aerobic === 'run' ? (
        <TimePair
          id="afpt-run"
          label="1.5-mile run"
          min={input.runMin}
          sec={input.runSec}
          error={errors.run}
          onMin={(v) => set({ runMin: v })}
          onSec={(v) => set({ runSec: v })}
        />
      ) : (
        <div className="space-y-3 rounded-lg border border-border bg-muted/20 p-3">
          <p className="text-[11px] text-muted-foreground">
            Official alternate is the <strong>1.0-mile walk</strong> scored with
            estimated VO₂ (weight + post-walk HR). Omni&apos;s 2 km walk UI is
            not used for official points.
          </p>
          <TimePair
            id="afpt-walk"
            label="1.0-mile walk time"
            min={input.walkMin}
            sec={input.walkSec}
            error={undefined}
            onMin={(v) => set({ walkMin: v })}
            onSec={(v) => set({ walkSec: v })}
          />
          <div>
            <label className={labelClass} htmlFor="afpt-wt">
              Body weight
            </label>
            <div className={shellClass}>
              <input
                id="afpt-wt"
                className={inputClass}
                inputMode="decimal"
                value={input.walkWeightLb}
                onChange={(e) => set({ walkWeightLb: e.target.value })}
              />
              <span className="shrink-0 pr-3 text-sm text-muted-foreground">
                lb
              </span>
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="afpt-hr">
              Post-walk heart rate
            </label>
            <div className={shellClass}>
              <input
                id="afpt-hr"
                className={inputClass}
                inputMode="numeric"
                value={input.walkHr}
                onChange={(e) => set({ walkHr: e.target.value })}
              />
              <span className="shrink-0 pr-3 text-sm text-muted-foreground">
                bpm
              </span>
            </div>
          </div>
          {errors.walk ? <p className={errClass}>{errors.walk}</p> : null}
        </div>
      )}

      <AfptResults result={result} />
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
