'use client';

import { FISH_SPECIES } from './presets';
import type {
  FishMercuryFieldErrors,
  FishMercuryInput,
  FishMercuryResult,
  FishSpeciesId,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: FishMercuryInput;
  errors: FishMercuryFieldErrors;
  result: FishMercuryResult | null;
  onChange: (input: FishMercuryInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function FishMercuryForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<FishMercuryInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Mercury per serving of fish
        </p>
        <div>
          <label className={labelClass} htmlFor="fm-fish">
            Fish
          </label>
          <select
            id="fm-fish"
            className={selectClass}
            value={input.fishId}
            onChange={(e) => {
              const id = e.target.value as FishSpeciesId | '';
              const fish = FISH_SPECIES.find((f) => f.id === id);
              set({
                fishId: id,
                mercuryPpm: fish ? String(fish.ppm) : input.mercuryPpm,
              });
            }}
          >
            <option value="">Select</option>
            {FISH_SPECIES.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="fm-ppm">
            Mercury concentration
          </label>
          <div className={shellClass}>
            <input
              id="fm-ppm"
              className={inputClass}
              inputMode="decimal"
              value={input.mercuryPpm}
              onChange={(e) => set({ mercuryPpm: e.target.value })}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              ppm
            </span>
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="fm-serving">
            Serving size
          </label>
          <div className={shellClass}>
            <input
              id="fm-serving"
              className={inputClass}
              inputMode="decimal"
              value={input.servingG}
              onChange={(e) => set({ servingG: e.target.value })}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              g
            </span>
          </div>
        </div>
        {result ? (
          <div>
            <p className={labelClass}>Mercury per serving</p>
            <div className={readClass}>
              <span className="flex-1">{result.mercuryPerServingUg}</span>
              <span className="text-xs text-muted-foreground">µg</span>
            </div>
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Percentage of your weekly safe limit of mercury
        </p>
        <div>
          <label className={labelClass} htmlFor="fm-weight">
            Your weight
          </label>
          <div className={shellClass}>
            <input
              id="fm-weight"
              className={inputClass}
              inputMode="decimal"
              value={input.weightKg}
              onChange={(e) => set({ weightKg: e.target.value })}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              kg
            </span>
          </div>
        </div>
        {result ? (
          <>
            <div>
              <p className={labelClass}>Weekly safe limit</p>
              <div className={readClass}>
                <span className="flex-1">{result.weeklySafeLimitUg}</span>
                <span className="text-xs text-muted-foreground">µg</span>
              </div>
            </div>
            <div>
              <p className={labelClass}>Percentage</p>
              <div className={readClass}>
                <span className="flex-1">{result.percentOfWeeklyLimit}</span>
                <span className="text-xs text-muted-foreground">%</span>
              </div>
            </div>
            <p className="text-sm text-accent">{result.interpretation}</p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </>
        ) : null}
      </div>

      <FieldError message={errors.form} />
    </div>
  );
}
