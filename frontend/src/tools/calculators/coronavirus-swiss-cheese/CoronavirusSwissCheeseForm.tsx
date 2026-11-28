'use client';

import type {
  CoronavirusSwissCheeseFieldErrors,
  CoronavirusSwissCheeseInput,
  CoronavirusSwissCheeseResult,
  DistanceBand,
  YesNo,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const resultBox =
  'rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-3 text-sm text-accent';

interface FormProps {
  input: CoronavirusSwissCheeseInput;
  errors: CoronavirusSwissCheeseFieldErrors;
  result: CoronavirusSwissCheeseResult | null;
  onChange: (input: CoronavirusSwissCheeseInput) => void;
}

export function CoronavirusSwissCheeseForm({
  input,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<CoronavirusSwissCheeseInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Educational Swiss-cheese layers for a two-person encounter. Defaults
        match the reference (all No, &lt;6 ft). Qualitative feedback only — not
        an infection probability.
      </p>

      <section className={sectionClass} aria-label="Me">
        <h3 className="text-sm font-semibold text-accent">Me</h3>
        <YesNoRadios
          legend="Do you wear a mask?"
          name="sc-me-mask"
          value={input.meMask}
          onChange={(v) => set({ meMask: v })}
        />
        <YesNoRadios
          legend="Do you wash your hands often, > 10 times a day?"
          name="sc-me-hands"
          value={input.meHands}
          onChange={(v) => set({ meHands: v })}
        />
        <YesNoRadios
          legend="Do you wear eye protection?"
          name="sc-me-eyes"
          value={input.meEyes}
          onChange={(v) => set({ meEyes: v })}
        />
      </section>

      <section className={sectionClass} aria-label="The other person">
        <h3 className="text-sm font-semibold text-accent">The other person</h3>
        <YesNoRadios
          legend="Do they wear a mask?"
          name="sc-other-mask"
          value={input.otherMask}
          onChange={(v) => set({ otherMask: v })}
        />
        <YesNoRadios
          legend="Do they wash their hands often, > 10 times a day?"
          name="sc-other-hands"
          value={input.otherHands}
          onChange={(v) => set({ otherHands: v })}
        />
      </section>

      <section className={sectionClass} aria-label="Distance">
        <h3 className="text-sm font-semibold text-accent">
          Distance between you two
        </h3>
        <fieldset>
          <legend className={labelClass}>Distance kept</legend>
          <div className="space-y-2">
            <Radio
              name="sc-distance"
              label="< 6 ft (1.8 m)"
              checked={input.distance === 'under6ft'}
              onChange={() => set({ distance: 'under6ft' as DistanceBand })}
            />
            <Radio
              name="sc-distance"
              label="> 6 ft (1.8 m)"
              checked={input.distance === 'over6ft'}
              onChange={() => set({ distance: 'over6ft' as DistanceBand })}
            />
          </div>
        </fieldset>
      </section>

      {result ? (
        <section className={sectionClass} aria-label="Results">
          <h3 className="text-sm font-semibold text-accent">Results</h3>
          <div className={resultBox}>
            <p className="font-medium">{result.headline}</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
              {result.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          <div className="mt-3">
            <p className={labelClass}>Layers illustration</p>
            <div className="flex flex-wrap gap-2">
              {result.activeLayers.map((l) => (
                <span
                  key={l}
                  className="rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-900"
                >
                  {l}
                </span>
              ))}
              {result.inactiveLayers.map((l) => (
                <span
                  key={l}
                  className="rounded-full border border-border bg-muted/30 px-2.5 py-1 text-xs text-muted-foreground line-through"
                >
                  {l}
                </span>
              ))}
            </div>
          </div>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </section>
      ) : null}
    </form>
  );
}

function YesNoRadios({
  legend,
  name,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  value: YesNo;
  onChange: (v: YesNo) => void;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="flex flex-wrap gap-4">
        <Radio
          name={name}
          label="No"
          checked={value === 'no'}
          onChange={() => onChange('no')}
        />
        <Radio
          name={name}
          label="Yes"
          checked={value === 'yes'}
          onChange={() => onChange('yes')}
        />
      </div>
    </fieldset>
  );
}

function Radio({
  name,
  label,
  checked,
  onChange,
}: {
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
      <input
        type="radio"
        name={name}
        className="h-4 w-4 accent-primary"
        checked={checked}
        onChange={onChange}
      />
      {label}
    </label>
  );
}
