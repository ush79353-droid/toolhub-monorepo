'use client';

import type {
  HeightUnit,
  StopBangFieldErrors,
  StopBangInput,
  StopBangResult,
  WeightUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: StopBangInput;
  errors: StopBangFieldErrors;
  result: StopBangResult | null;
  onChange: (input: StopBangInput) => void;
}

function formatBmi(bmi: number | null): string {
  if (bmi == null) return '—';
  return (Math.round(bmi * 10) / 10).toFixed(1);
}

export function StopBangForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<StopBangInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-5">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        STOP-Bang OSA screening (0–8). BMI &gt; 35 and male sex score
        automatically from your entries. Educational screening only — not a
        diagnosis.
      </p>

      <fieldset className="space-y-3">
        <legend className="text-[13px] font-semibold text-accent">
          Risk factors
        </legend>
        <div>
          <p className={labelClass}>Sex</p>
          <div className="flex gap-4 text-sm text-accent">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="sb-sex"
                checked={input.sex === 'female'}
                onChange={() => set({ sex: 'female' })}
              />
              Female
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="sb-sex"
                checked={input.sex === 'male'}
                onChange={() => set({ sex: 'male' })}
              />
              Male
            </label>
          </div>
          {errors.sex ? (
            <p className="mt-1 text-xs text-rose-600">{errors.sex}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="sb-height">
            Your height
          </label>
          <div className="flex gap-2">
            <input
              id="sb-height"
              className="h-11 min-w-0 flex-1 rounded-lg border border-border bg-white px-3 text-sm tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              inputMode="decimal"
              value={input.height}
              onChange={(e) => set({ height: e.target.value })}
              aria-invalid={Boolean(errors.height)}
              autoComplete="off"
            />
            <select
              className={`${selectClass} w-20 shrink-0`}
              value={input.heightUnit}
              onChange={(e) =>
                set({ heightUnit: e.target.value as HeightUnit })
              }
              aria-label="Height unit"
            >
              <option value="cm">cm</option>
              <option value="in">in</option>
            </select>
          </div>
          {errors.height ? (
            <p className="mt-1 text-xs text-rose-600">{errors.height}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="sb-weight">
            Your weight
          </label>
          <div className="flex gap-2">
            <input
              id="sb-weight"
              className="h-11 min-w-0 flex-1 rounded-lg border border-border bg-white px-3 text-sm tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              inputMode="decimal"
              value={input.weight}
              onChange={(e) => set({ weight: e.target.value })}
              aria-invalid={Boolean(errors.weight)}
              autoComplete="off"
            />
            <select
              className={`${selectClass} w-20 shrink-0`}
              value={input.weightUnit}
              onChange={(e) =>
                set({ weightUnit: e.target.value as WeightUnit })
              }
              aria-label="Weight unit"
            >
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
          {errors.weight ? (
            <p className="mt-1 text-xs text-rose-600">{errors.weight}</p>
          ) : null}
        </div>

        <div className="space-y-2 text-sm text-accent">
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              className="mt-0.5"
              checked={input.ageOver50}
              onChange={(e) => set({ ageOver50: e.target.checked })}
            />
            <span>Age older than 50</span>
          </label>
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              className="mt-0.5"
              checked={input.neckLarge}
              onChange={(e) => set({ neckLarge: e.target.checked })}
            />
            <span>Neck collar 16 in (40 cm) or larger</span>
          </label>
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              className="mt-0.5"
              checked={input.highBloodPressure}
              onChange={(e) => set({ highBloodPressure: e.target.checked })}
            />
            <span>High blood pressure (or on treatment)</span>
          </label>
        </div>
      </fieldset>

      <fieldset className="space-y-2">
        <legend className="text-[13px] font-semibold text-accent">
          Symptoms
        </legend>
        <div className="space-y-2 text-sm text-accent">
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              className="mt-0.5"
              checked={input.observedApnea}
              onChange={(e) => set({ observedApnea: e.target.checked })}
            />
            <span>
              Someone has seen me stop breathing, gasp, or choke during sleep
            </span>
          </label>
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              className="mt-0.5"
              checked={input.loudSnoring}
              onChange={(e) => set({ loudSnoring: e.target.checked })}
            />
            <span>
              I snore loudly (heard through closed doors / partner elbows you)
            </span>
          </label>
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              className="mt-0.5"
              checked={input.daytimeTired}
              onChange={(e) => set({ daytimeTired: e.target.checked })}
            />
            <span>
              I often feel tired, fatigued, or sleepy during the daytime
            </span>
          </label>
        </div>
      </fieldset>

      {result ? (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-border bg-muted/25 px-4 py-3">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                STOP-Bang score
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
                {result.score}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-muted/25 px-4 py-3">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                BMI
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
                {formatBmi(result.bmi)}
              </p>
            </div>
          </div>
          <p className="text-sm font-medium text-accent">{result.riskLabel}</p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Select sex to see your STOP-Bang score. Height and weight optional for
          BMI and the BMI &gt; 35 item.
        </p>
      )}
    </div>
  );
}
