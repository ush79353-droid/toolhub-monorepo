'use client';

import type {
  Intensity,
  ScoradFieldErrors,
  ScoradInput,
  ScoradResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm text-accent';

interface FormProps {
  input: ScoradInput;
  errors: ScoradFieldErrors;
  result: ScoradResult | null;
  onChange: (input: ScoradInput) => void;
}

const INTENSITY_OPTS: { value: Intensity; label: string }[] = [
  { value: 0, label: 'None' },
  { value: 1, label: 'Mild' },
  { value: 2, label: 'Moderate' },
  { value: 3, label: 'Severe' },
];

function PctField({
  id,
  label,
  value,
  onChange,
  error,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          max={100}
          className={inputClass}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
          %
        </span>
      </div>
      {error ? <p className="mt-1 text-xs text-destructive">{error}</p> : null}
    </div>
  );
}

function IntensitySelect({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: Intensity;
  onChange: (v: Intensity) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className={selectClass}
        value={value}
        onChange={(e) => onChange(Number(e.target.value) as Intensity)}
      >
        {INTENSITY_OPTS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function ScoradForm({ input, errors, result, onChange }: FormProps) {
  const set = (patch: Partial<ScoradInput>) => onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Educational SCORAD eczema severity index. Regional % is involvement of
        that region (rule of nines weights) — not additive whole-body percents.
      </p>

      <section className={sectionClass} aria-label="Affected area">
        <PctField
          id="sc-head"
          label="Head and neck"
          value={input.headNeckRaw}
          onChange={(headNeckRaw) => set({ headNeckRaw })}
          error={errors.headNeckRaw}
        />
        <PctField
          id="sc-ue"
          label="Upper extremities"
          value={input.upperLimbsRaw}
          onChange={(upperLimbsRaw) => set({ upperLimbsRaw })}
          error={errors.upperLimbsRaw}
        />
        <PctField
          id="sc-ant"
          label="Anterior trunk"
          value={input.anteriorTrunkRaw}
          onChange={(anteriorTrunkRaw) => set({ anteriorTrunkRaw })}
          error={errors.anteriorTrunkRaw}
        />
        <PctField
          id="sc-back"
          label="Back"
          value={input.backRaw}
          onChange={(backRaw) => set({ backRaw })}
          error={errors.backRaw}
        />
        <PctField
          id="sc-le"
          label="Lower limbs"
          value={input.lowerLimbsRaw}
          onChange={(lowerLimbsRaw) => set({ lowerLimbsRaw })}
          error={errors.lowerLimbsRaw}
        />
        <PctField
          id="sc-gen"
          label="Genitals"
          value={input.genitalsRaw}
          onChange={(genitalsRaw) => set({ genitalsRaw })}
          error={errors.genitalsRaw}
        />
      </section>

      <section className={sectionClass} aria-label="Clinical signs intensity">
        <IntensitySelect
          id="sc-red"
          label="Redness"
          value={input.erythema}
          onChange={(erythema) => set({ erythema })}
        />
        <IntensitySelect
          id="sc-dry"
          label="Dryness"
          value={input.dryness}
          onChange={(dryness) => set({ dryness })}
        />
        <IntensitySelect
          id="sc-ooze"
          label="Oozing"
          value={input.oozing}
          onChange={(oozing) => set({ oozing })}
        />
        <IntensitySelect
          id="sc-thick"
          label="Thickening"
          value={input.lichenification}
          onChange={(lichenification) => set({ lichenification })}
        />
        <IntensitySelect
          id="sc-swell"
          label="Swelling"
          value={input.edema}
          onChange={(edema) => set({ edema })}
        />
        <IntensitySelect
          id="sc-scratch"
          label="Scratch marks"
          value={input.excoriation}
          onChange={(excoriation) => set({ excoriation })}
        />
      </section>

      <section className={sectionClass} aria-label="Subjective symptoms">
        <p className="text-xs text-muted-foreground">
          Subjective symptoms intensity — last three days (0–10)
        </p>
        <div>
          <label className={labelClass} htmlFor="sc-itch">
            Pruritus (Itching)
          </label>
          <input
            id="sc-itch"
            type="number"
            min={0}
            max={10}
            className={inputClass}
            value={input.pruritusRaw}
            onChange={(e) => set({ pruritusRaw: e.target.value })}
          />
          {errors.pruritusRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.pruritusRaw}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="sc-sleep">
            Insomnia
          </label>
          <input
            id="sc-sleep"
            type="number"
            min={0}
            max={10}
            className={inputClass}
            value={input.sleeplessnessRaw}
            onChange={(e) => set({ sleeplessnessRaw: e.target.value })}
          />
          {errors.sleeplessnessRaw ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.sleeplessnessRaw}
            </p>
          ) : null}
        </div>
      </section>

      <section className={sectionClass} aria-label="Result">
        <div className={resultBox} aria-live="polite">
          {result
            ? `The SCORAD result is ${result.scorad} points. This suggests a ${result.severityLabel}.`
            : '—'}
        </div>
        <p className="text-xs text-muted-foreground">
          SCORAD results range from 0 to 103 — the bigger the result, the more
          severe the disease.
        </p>
        {result ? (
          <p className="text-xs text-muted-foreground">
            A={result.areaA}%, B={result.intensityB}, C={result.symptomsC}.{' '}
            {result.disclaimer}
          </p>
        ) : null}
      </section>
    </form>
  );
}
