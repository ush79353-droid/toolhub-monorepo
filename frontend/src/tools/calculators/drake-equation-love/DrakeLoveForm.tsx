'use client';

import {
  DEFAULT_ASSUMPTION_PCTS,
  EXAMPLE_PRESETS,
  GENDER_PREF_LABELS,
  RELATIONSHIP_GOAL_LABELS,
  type DrakeLoveFieldErrors,
  type DrakeLoveInput,
  type GenderPref,
  type RelationshipGoal,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: DrakeLoveInput;
  errors: DrakeLoveFieldErrors;
  onChange: (next: DrakeLoveInput) => void;
}

function PctField({
  id,
  label,
  value,
  error,
  hint,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  hint?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={0}
        max={100}
        step="any"
        className={inputClass}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        className="mt-2 w-full accent-[hsl(var(--accent))]"
        value={Number.isFinite(Number(value)) ? Math.min(100, Math.max(0, Number(value))) : 0}
        onChange={(e) => onChange(e.target.value)}
        aria-label={`${label} slider`}
      />
      {error ? (
        <p className="mt-1 text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className={hintClass}>{hint}</p>
      ) : null}
    </div>
  );
}

export function DrakeLoveForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<DrakeLoveInput>) =>
    onChange({ ...input, ...patch });

  const toggleGender = (g: GenderPref) => {
    let next = [...input.genderPrefs];
    if (g === 'no_preference') {
      next = next.includes('no_preference') ? [] : ['no_preference'];
    } else {
      next = next.filter((x) => x !== 'no_preference');
      next = next.includes(g) ? next.filter((x) => x !== g) : [...next, g];
    }
    set({ genderPrefs: next });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Playful Drake-style estimate of a dating pool from{' '}
        <strong className="font-medium text-accent">your</strong> assumptions.
        Not a scientific prediction of love. Adults 18+ only. We do not invent
        city demographics.
      </p>

      <div className="flex flex-wrap gap-2">
        {EXAMPLE_PRESETS.map((ex) => (
          <button
            key={ex.id}
            type="button"
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
            onClick={() => set({ ...ex.patch })}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <p className="mb-3 text-sm font-semibold text-accent">About you</p>
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="dl-location">
              Where are you looking for love?
            </label>
            <input
              id="dl-location"
              type="text"
              className={inputClass}
              placeholder="City, region, or label (optional)"
              value={input.locationLabel}
              onChange={(e) => set({ locationLabel: e.target.value })}
            />
            <p className={hintClass}>
              Label only — enter population yourself. No device location is
              used.
            </p>
          </div>
          <div>
            <label className={labelClass} htmlFor="dl-pop">
              Population of the selected area
            </label>
            <input
              id="dl-pop"
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              className={inputClass}
              value={input.population}
              onChange={(e) => set({ population: e.target.value })}
            />
            {errors.population ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.population}
              </p>
            ) : (
              <p className={hintClass}>
                Whole people count from a source you trust (census, estimate).
              </p>
            )}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="dl-age">
                Your age
              </label>
              <input
                id="dl-age"
                type="number"
                min={18}
                className={inputClass}
                value={input.yourAge}
                onChange={(e) => set({ yourAge: e.target.value })}
              />
              {errors.yourAge ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.yourAge}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="dl-goal">
                What relationship are you looking for?
              </label>
              <select
                id="dl-goal"
                className={inputClass}
                value={input.relationshipGoal}
                onChange={(e) =>
                  set({
                    relationshipGoal: e.target.value as RelationshipGoal,
                  })
                }
              >
                {(
                  Object.keys(RELATIONSHIP_GOAL_LABELS) as RelationshipGoal[]
                ).map((k) => (
                  <option key={k} value={k}>
                    {RELATIONSHIP_GOAL_LABELS[k]}
                  </option>
                ))}
              </select>
              <p className={hintClass}>
                Preference label only — no automatic statistical multiplier.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="mb-3 text-sm font-semibold text-accent">
          What are you looking for in a partner?
        </p>
        <fieldset>
          <legend className={labelClass}>Partner gender preference</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(GENDER_PREF_LABELS) as GenderPref[]).map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={input.genderPrefs.includes(g)}
                className={`h-9 rounded-lg border px-3 text-xs font-medium ${
                  input.genderPrefs.includes(g)
                    ? 'border-accent bg-accent text-white'
                    : 'border-border bg-white text-accent'
                }`}
                onClick={() => toggleGender(g)}
              >
                {GENDER_PREF_LABELS[g]}
              </button>
            ))}
          </div>
          {errors.genderPrefs ? (
            <p className="mt-1 text-xs text-destructive" role="alert">
              {errors.genderPrefs}
            </p>
          ) : (
            <p className={hintClass}>
              Selection does not auto-set the gender fraction — enter that
              percentage from your own assumptions below.
            </p>
          )}
          {input.genderPrefs.includes('other') ? (
            <input
              type="text"
              className={`${inputClass} mt-2`}
              placeholder="Describe other preference (optional)"
              value={input.genderOtherNote}
              onChange={(e) => set({ genderOtherNote: e.target.value })}
            />
          ) : null}
        </fieldset>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="dl-amin">
              Minimum partner age
            </label>
            <input
              id="dl-amin"
              type="number"
              min={18}
              className={inputClass}
              value={input.partnerAgeMin}
              onChange={(e) => set({ partnerAgeMin: e.target.value })}
            />
            {errors.partnerAgeMin ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.partnerAgeMin}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="dl-amax">
              Maximum partner age
            </label>
            <input
              id="dl-amax"
              type="number"
              min={18}
              className={inputClass}
              value={input.partnerAgeMax}
              onChange={(e) => set({ partnerAgeMax: e.target.value })}
            />
            {errors.partnerAgeMax ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.partnerAgeMax}
              </p>
            ) : null}
          </div>
        </div>
        <p className={hintClass}>
          Age range is a preference. Supply age eligibility % yourself — we do
          not invent local age distributions.
        </p>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <PctField
            id="dl-age-pct"
            label="Age eligibility (%)"
            value={input.ageFractionPct}
            error={errors.ageFractionPct}
            hint="Share of population in your preferred adult age band (your data)."
            onChange={(v) => set({ ageFractionPct: v })}
          />
          <PctField
            id="dl-gender-pct"
            label="Gender preference compatibility (%)"
            value={input.genderFractionPct}
            error={errors.genderFractionPct}
            hint="Demographic eligibility ≠ mutual attraction."
            onChange={(v) => set({ genderFractionPct: v })}
          />
          <PctField
            id="dl-avail"
            label="Estimated % available for dating"
            value={input.availabilityPct}
            error={errors.availabilityPct}
            onChange={(v) => set({ availabilityPct: v })}
          />
          <PctField
            id="dl-mutual"
            label="Estimated % with mutual romantic interest"
            value={input.mutualInterestPct}
            error={errors.mutualInterestPct}
            hint="Cannot be inferred from census data alone."
            onChange={(v) => set({ mutualInterestPct: v })}
          />
          <PctField
            id="dl-life"
            label="Lifestyle compatibility (%)"
            value={input.lifestylePct}
            error={errors.lifestylePct}
            onChange={(v) => set({ lifestylePct: v })}
          />
          <PctField
            id="dl-values"
            label="Shared values and priorities (%)"
            value={input.valuesPct}
            error={errors.valuesPct}
            onChange={(v) => set({ valuesPct: v })}
          />
          <PctField
            id="dl-add"
            label="Additional preferences (%)"
            value={input.additionalPct}
            error={errors.additionalPct}
            onChange={(v) => set({ additionalPct: v })}
          />
        </div>
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          aria-expanded={input.advancedOpen}
          onClick={() => set({ advancedOpen: !input.advancedOpen })}
        >
          Advanced calculation settings
          <span aria-hidden>{input.advancedOpen ? '−' : '+'}</span>
        </button>
        {input.advancedOpen ? (
          <div className="mt-3 space-y-3">
            <p className={hintClass}>
              Same factors as above, collected for transparency. Reset restores
              the illustrative worked-example percentages.
            </p>
            <ButtonResetAssumptions
              onReset={() => set({ ...DEFAULT_ASSUMPTION_PCTS })}
            />
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          aria-expanded={input.encounterOpen}
          onClick={() => set({ encounterOpen: !input.encounterOpen })}
        >
          Optional encounter probability
          <span aria-hidden>{input.encounterOpen ? '−' : '+'}</span>
        </button>
        {input.encounterOpen ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="dl-enc">
                Estimated people met (encounters)
              </label>
              <input
                id="dl-enc"
                type="number"
                min={0}
                step={1}
                className={inputClass}
                value={input.encounters}
                onChange={(e) => set({ encounters: e.target.value })}
              />
              {errors.encounters ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.encounters}
                </p>
              ) : null}
            </div>
            <PctField
              id="dl-enc-q"
              label="Compatibility probability per encounter (%)"
              value={input.encounterCompatPct}
              error={errors.encounterCompatPct}
              hint="P(≥1) = 1 − (1 − q)ⁿ under i.i.d. meetings — not guaranteed love."
              onChange={(v) => set({ encounterCompatPct: v })}
            />
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          aria-expanded={input.scenarioOpen}
          onClick={() => set({ scenarioOpen: !input.scenarioOpen })}
        >
          Scenario comparison (A vs B)
          <span aria-hidden>{input.scenarioOpen ? '−' : '+'}</span>
        </button>
        {input.scenarioOpen ? (
          <div className="mt-3 space-y-3">
            <p className={hintClass}>
              Scenario A uses your current inputs. Scenario B uses the fields
              below. Larger numbers are not a reason to compromise boundaries.
            </p>
            <div>
              <label className={labelClass} htmlFor="dl-sb-pop">
                Scenario B population
              </label>
              <input
                id="dl-sb-pop"
                type="number"
                min={0}
                step={1}
                className={inputClass}
                value={input.scenarioPopulation}
                onChange={(e) => set({ scenarioPopulation: e.target.value })}
              />
              {errors.scenarioPopulation ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.scenarioPopulation}
                </p>
              ) : null}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <PctField
                id="dl-sb-age"
                label="B age eligibility (%)"
                value={input.scenarioAgePct}
                error={errors.scenarioAgePct}
                onChange={(v) => set({ scenarioAgePct: v })}
              />
              <PctField
                id="dl-sb-g"
                label="B gender (%)"
                value={input.scenarioGenderPct}
                error={errors.scenarioGenderPct}
                onChange={(v) => set({ scenarioGenderPct: v })}
              />
              <PctField
                id="dl-sb-a"
                label="B availability (%)"
                value={input.scenarioAvailabilityPct}
                error={errors.scenarioAvailabilityPct}
                onChange={(v) => set({ scenarioAvailabilityPct: v })}
              />
              <PctField
                id="dl-sb-m"
                label="B mutual interest (%)"
                value={input.scenarioMutualPct}
                error={errors.scenarioMutualPct}
                onChange={(v) => set({ scenarioMutualPct: v })}
              />
              <PctField
                id="dl-sb-l"
                label="B lifestyle (%)"
                value={input.scenarioLifestylePct}
                error={errors.scenarioLifestylePct}
                onChange={(v) => set({ scenarioLifestylePct: v })}
              />
              <PctField
                id="dl-sb-v"
                label="B values (%)"
                value={input.scenarioValuesPct}
                error={errors.scenarioValuesPct}
                onChange={(v) => set({ scenarioValuesPct: v })}
              />
              <PctField
                id="dl-sb-x"
                label="B additional (%)"
                value={input.scenarioAdditionalPct}
                error={errors.scenarioAdditionalPct}
                onChange={(v) => set({ scenarioAdditionalPct: v })}
              />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function ButtonResetAssumptions({ onReset }: { onReset: () => void }) {
  return (
    <button
      type="button"
      className="h-10 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent hover:bg-muted/20"
      onClick={onReset}
    >
      Reset assumptions to illustrative example
    </button>
  );
}
