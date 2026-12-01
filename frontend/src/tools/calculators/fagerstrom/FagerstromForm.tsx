'use client';

import type {
  CigarettesPerDay,
  FagerstromFieldErrors,
  FagerstromInput,
  FagerstromResult,
  HateMost,
  TimeToFirst,
  YesNo,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: FagerstromInput;
  errors: FagerstromFieldErrors;
  result: FagerstromResult | null;
  onChange: (input: FagerstromInput) => void;
}

function RadioRow<T extends string>({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2">
      {options.map((o) => (
        <label
          key={o.value}
          className="flex cursor-pointer items-center gap-2 text-sm"
        >
          <input
            type="radio"
            name={name}
            className="h-4 w-4 accent-primary"
            checked={value === o.value}
            onChange={() => onChange(o.value)}
          />
          {o.label}
        </label>
      ))}
    </div>
  );
}

export function FagerstromForm({ input, result, onChange }: FormProps) {
  const set = (patch: Partial<FagerstromInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <section className={sectionClass} aria-label="FTND questions">
        <fieldset>
          <legend className={labelClass}>Do you currently smoke?</legend>
          <RadioRow
            name="ftnd-smoker"
            value={input.smoker}
            onChange={(v) => set({ smoker: v as YesNo })}
            options={[
              { value: 'no', label: 'No' },
              { value: 'yes', label: 'Yes' },
            ]}
          />
        </fieldset>

        {input.smoker === 'yes' ? (
          <>
            <fieldset>
              <legend className={labelClass}>
                How soon after you wake up do you smoke your first cigarette?
              </legend>
              <RadioRow
                name="ftnd-time"
                value={input.timeToFirst}
                onChange={(v) => set({ timeToFirst: v as TimeToFirst })}
                options={[
                  { value: 'within5', label: 'Within 5 min' },
                  { value: '6to30', label: '6–30 min' },
                  { value: '31to60', label: '31–60 min' },
                  { value: 'after60', label: 'After 60 min' },
                ]}
              />
            </fieldset>
            <fieldset>
              <legend className={labelClass}>
                Do you find it difficult to refrain from smoking in places where
                it is forbidden?
              </legend>
              <RadioRow
                name="ftnd-forbidden"
                value={input.difficultForbidden}
                onChange={(v) => set({ difficultForbidden: v as YesNo })}
                options={[
                  { value: 'no', label: 'No' },
                  { value: 'yes', label: 'Yes' },
                ]}
              />
            </fieldset>
            <fieldset>
              <legend className={labelClass}>
                Which cigarette would you hate most to give up?
              </legend>
              <RadioRow
                name="ftnd-hate"
                value={input.hateMost}
                onChange={(v) => set({ hateMost: v as HateMost })}
                options={[
                  {
                    value: 'firstMorning',
                    label: 'The first one in the morning',
                  },
                  { value: 'allOthers', label: 'All others' },
                ]}
              />
            </fieldset>
            <fieldset>
              <legend className={labelClass}>
                How many cigarettes per day do you smoke?
              </legend>
              <RadioRow
                name="ftnd-cpd"
                value={input.cigarettesPerDay}
                onChange={(v) =>
                  set({ cigarettesPerDay: v as CigarettesPerDay })
                }
                options={[
                  { value: 'le10', label: '≤10' },
                  { value: '11to20', label: '11–20' },
                  { value: '21to30', label: '21–30' },
                  { value: 'ge31', label: '≥31' },
                ]}
              />
            </fieldset>
            <fieldset>
              <legend className={labelClass}>
                Do you smoke more frequently during the first hours after waking
                than during the rest of the day?
              </legend>
              <RadioRow
                name="ftnd-morning"
                value={input.moreInMorning}
                onChange={(v) => set({ moreInMorning: v as YesNo })}
                options={[
                  { value: 'no', label: 'No' },
                  { value: 'yes', label: 'Yes' },
                ]}
              />
            </fieldset>
            <fieldset>
              <legend className={labelClass}>
                Do you smoke when you are so ill that you are in bed most of the
                day?
              </legend>
              <RadioRow
                name="ftnd-ill"
                value={input.smokeWhenIll}
                onChange={(v) => set({ smokeWhenIll: v as YesNo })}
                options={[
                  { value: 'no', label: 'No' },
                  { value: 'yes', label: 'Yes' },
                ]}
              />
            </fieldset>
          </>
        ) : null}
      </section>

      <section className={sectionClass} aria-label="Results">
        <div>
          <label className={labelClass} htmlFor="ftnd-total">
            Total score
          </label>
          <div id="ftnd-total" className={resultBox} aria-live="polite">
            {result?.totalScore != null ? result.totalScore : ''}
          </div>
        </div>
        {result ? (
          <p className="text-sm leading-relaxed text-foreground/90">
            {result.interpretation}
          </p>
        ) : null}
      </section>
    </form>
  );
}
