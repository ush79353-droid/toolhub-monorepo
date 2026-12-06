'use client';

import { CdaiResults } from './CdaiResults';
import { convertWeightDisplay } from './validation';
import type {
  AbdominalMass,
  CdaiFieldErrors,
  CdaiInput,
  CdaiResult,
  PainLevel,
  Sex,
  WeightUnit,
  WellBeingLevel,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const optionClass =
  'flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: CdaiInput;
  errors: CdaiFieldErrors;
  result: CdaiResult | null;
  onChange: (input: CdaiInput) => void;
}

export function CdaiForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<CdaiInput>) => onChange({ ...input, ...patch });
  const setComp = (key: keyof CdaiInput['complications'], value: boolean) =>
    set({ complications: { ...input.complications, [key]: value } });

  const switchWeightUnit = (next: WeightUnit) => {
    if (next === input.weightUnit) return;
    set({
      weightUnit: next,
      currentWeight: convertWeightDisplay(
        input.currentWeight,
        input.weightUnit,
        next,
      ),
      idealWeight: convertWeightDisplay(
        input.idealWeight,
        input.weightUnit,
        next,
      ),
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Crohn&apos;s Disease Activity Index (Best). Educational activity score —
        not a diagnosis or treatment plan.
      </p>

      <p className="text-[13px] font-semibold text-accent">Patient details</p>

      <div>
        <label className={labelClass} htmlFor="cdai-current">
          Current weight
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="cdai-current"
              className={inputClass}
              inputMode="decimal"
              value={input.currentWeight}
              onChange={(e) => set({ currentWeight: e.target.value })}
              aria-invalid={Boolean(errors.currentWeight)}
              autoComplete="off"
            />
          </div>
          <select
            aria-label="Weight unit"
            className={selectClass}
            value={input.weightUnit}
            onChange={(e) => switchWeightUnit(e.target.value as WeightUnit)}
          >
            <option value="kg">kg</option>
            <option value="lb">lb</option>
          </select>
        </div>
        {errors.currentWeight ? (
          <p className="mt-1 text-xs text-rose-600">{errors.currentWeight}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="cdai-ideal">
          Ideal weight
        </label>
        <div className={shellClass}>
          <input
            id="cdai-ideal"
            className={inputClass}
            inputMode="decimal"
            value={input.idealWeight}
            onChange={(e) => set({ idealWeight: e.target.value })}
            aria-invalid={Boolean(errors.idealWeight)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">
            {input.weightUnit}
          </span>
        </div>
        {errors.idealWeight ? (
          <p className="mt-1 text-xs text-rose-600">{errors.idealWeight}</p>
        ) : null}
      </div>

      <fieldset>
        <legend className={labelClass}>Sex</legend>
        <div className="flex flex-wrap gap-2">
          {(['female', 'male'] as const).map((sex) => (
            <label key={sex} className={optionClass}>
              <input
                type="radio"
                name="cdai-sex"
                checked={input.sex === sex}
                onChange={() => set({ sex: sex as Sex })}
              />
              <span className="capitalize">{sex}</span>
            </label>
          ))}
        </div>
        {errors.sex ? (
          <p className="mt-1 text-xs text-rose-600">{errors.sex}</p>
        ) : null}
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="cdai-stools">
          Number of liquid stools (last 7 days)
        </label>
        <div className={shellClass}>
          <input
            id="cdai-stools"
            className={inputClass}
            inputMode="numeric"
            value={input.liquidStools}
            onChange={(e) => set({ liquidStools: e.target.value })}
            aria-invalid={Boolean(errors.liquidStools)}
            autoComplete="off"
          />
        </div>
        {errors.liquidStools ? (
          <p className="mt-1 text-xs text-rose-600">{errors.liquidStools}</p>
        ) : null}
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="h-4 w-4"
          checked={input.antidiarrheal}
          onChange={(e) => set({ antidiarrheal: e.target.checked })}
        />
        Antidiarrheal drugs (last 7 days)
      </label>

      <fieldset>
        <legend className={labelClass}>Abdominal pain</legend>
        <div className="space-y-2">
          {(
            [
              [0, 'None'],
              [1, 'Mild'],
              [2, 'Moderate'],
              [3, 'Severe'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className={optionClass}>
              <input
                type="radio"
                name="cdai-pain"
                checked={input.abdominalPain === value}
                onChange={() => set({ abdominalPain: value as PainLevel })}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={labelClass}>Overall well-being</legend>
        <div className="space-y-2">
          {(
            [
              [0, 'Generally well'],
              [1, 'Slightly under par'],
              [2, 'Poor'],
              [3, 'Very poor'],
              [4, 'Terrible'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className={optionClass}>
              <input
                type="radio"
                name="cdai-well"
                checked={input.wellBeing === value}
                onChange={() => set({ wellBeing: value as WellBeingLevel })}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={labelClass}>Abdominal mass</legend>
        <div className="space-y-2">
          {(
            [
              [0, 'No'],
              [2, 'Questionable'],
              [5, 'Definite'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className={optionClass}>
              <input
                type="radio"
                name="cdai-mass"
                checked={input.abdominalMass === value}
                onChange={() => set({ abdominalMass: value as AbdominalMass })}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="cdai-hct">
          Current hematocrit
        </label>
        <div className={shellClass}>
          <input
            id="cdai-hct"
            className={inputClass}
            inputMode="decimal"
            value={input.hematocrit}
            onChange={(e) => set({ hematocrit: e.target.value })}
            aria-invalid={Boolean(errors.hematocrit)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">%</span>
        </div>
        {errors.hematocrit ? (
          <p className="mt-1 text-xs text-rose-600">{errors.hematocrit}</p>
        ) : null}
      </div>

      <p className="text-[13px] font-semibold text-accent">Complications</p>
      <div className="space-y-2">
        {(
          [
            ['arthritis', 'Arthritis or arthralgias'],
            ['iritis', 'Iritis or uveitis'],
            [
              'skin',
              'Skin disease (erythema nodosum, pyoderma gangrenosum or aphthous stomatitis)',
            ],
            ['anal', 'Anal fissure, fistula, or abscess'],
            ['otherFistula', 'Other fistula'],
            ['fever', 'Fever (body temperature >37.8 °C or >100 °F)'],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className="flex items-start gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4"
              checked={input.complications[key]}
              onChange={(e) => setComp(key, e.target.checked)}
            />
            <span>{label}</span>
          </label>
        ))}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <CdaiResults result={result} />
    </div>
  );
}
