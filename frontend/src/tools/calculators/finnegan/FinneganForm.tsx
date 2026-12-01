'use client';

import type {
  CryChoice,
  FinneganFieldErrors,
  FinneganInput,
  FinneganResult,
  MoroChoice,
  RespChoice,
  SleepChoice,
  StoolChoice,
  TempChoice,
  TremorChoice,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: FinneganInput;
  errors: FinneganFieldErrors;
  result: FinneganResult | null;
  onChange: (input: FinneganInput) => void;
}

function RadioGroup<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="space-y-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex cursor-pointer items-start gap-2 text-sm"
          >
            <input
              type="radio"
              name={name}
              className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
              checked={value === o.value}
              onChange={() => onChange(o.value)}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Check({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-2 text-sm">
      <input
        id={id}
        type="checkbox"
        className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}

export function FinneganForm({ input, result, onChange }: FormProps) {
  const set = (patch: Partial<FinneganInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Educational single Finnegan assessment. Does not issue treatment orders
        from one score.
      </p>

      <section className={sectionClass} aria-label="CNS disturbances">
        <h3 className="text-sm font-semibold text-accent">
          Central nervous system disturbances
        </h3>
        <RadioGroup
          name="fin-cry"
          legend="Cry"
          value={input.cry}
          onChange={(v) => set({ cry: v as CryChoice })}
          options={[
            { value: 'normal', label: 'Normal' },
            {
              value: 'excessive',
              label: 'Excessive high-pitched cry <5 min',
            },
            {
              value: 'continuous',
              label: 'Continuous high-pitched cry >5 min',
            },
          ]}
        />
        <RadioGroup
          name="fin-sleep"
          legend="Sleep"
          value={input.sleep}
          onChange={(v) => set({ sleep: v as SleepChoice })}
          options={[
            { value: 'normal', label: 'Normal' },
            { value: 'lt3h', label: 'Sleeps <3 hrs after feeding' },
            { value: 'lt2h', label: 'Sleeps <2 hrs after feeding' },
            { value: 'lt1h', label: 'Sleeps <1 hour after feeding' },
          ]}
        />
        <RadioGroup
          name="fin-moro"
          legend="Moro reflex"
          value={input.moro}
          onChange={(v) => set({ moro: v as MoroChoice })}
          options={[
            { value: 'normal', label: 'Normal' },
            { value: 'hyperactive', label: 'Hyperactive' },
            { value: 'markedly', label: 'Markedly hyperactive' },
          ]}
        />
        <RadioGroup
          name="fin-tremor"
          legend="Tremors"
          value={input.tremors}
          onChange={(v) => set({ tremors: v as TremorChoice })}
          options={[
            { value: 'none', label: 'None' },
            { value: 'mildDisturbed', label: 'Mild tremors disturbed' },
            {
              value: 'modSevDisturbed',
              label: 'Moderate-severe tremors disturbed',
            },
            { value: 'mildUndisturbed', label: 'Mild tremors undisturbed' },
            {
              value: 'modSevUndisturbed',
              label: 'Moderate-severe tremors undisturbed',
            },
          ]}
        />
        <div className="space-y-2">
          <p className={labelClass}>Also check all that apply</p>
          <Check
            id="fin-tone"
            label="Has increased muscle tone"
            checked={input.increasedTone}
            onChange={(v) => set({ increasedTone: v })}
          />
          <Check
            id="fin-excor"
            label="Excoriations or skin lesions are present"
            checked={input.excoriations}
            onChange={(v) => set({ excoriations: v })}
          />
          <Check
            id="fin-myo"
            label="Myoclonic jerking of limbs are observable during sleep"
            checked={input.myoclonicJerks}
            onChange={(v) => set({ myoclonicJerks: v })}
          />
          <Check
            id="fin-conv"
            label="Generalized convulsions occur"
            checked={input.generalizedConvulsions}
            onChange={(v) => set({ generalizedConvulsions: v })}
          />
        </div>
      </section>

      <section
        className={sectionClass}
        aria-label="Metabolic vasomotor respiratory"
      >
        <h3 className="text-sm font-semibold text-accent">
          Metabolic, vasomotor, and respiratory disturbances
        </h3>
        <RadioGroup
          name="fin-temp"
          legend="Body temperature"
          value={input.temperature}
          onChange={(v) => set({ temperature: v as TempChoice })}
          options={[
            {
              value: 'normal',
              label: 'Normal (up to 37.2 °C / 98.9 °F)',
            },
            {
              value: 'elevated',
              label: '37.2–38.3 °C (99–100.9 °F)',
            },
            {
              value: 'high',
              label: 'Over 38.3 °C (101 °F)',
            },
          ]}
        />
        <RadioGroup
          name="fin-resp"
          legend="Respiratory rate"
          value={input.respiration}
          onChange={(v) => set({ respiration: v as RespChoice })}
          options={[
            {
              value: 'normal',
              label: 'Normal (40–60 breaths/minute)',
            },
            {
              value: 'gt60',
              label: '>60 breaths/minute, no retractions',
            },
            {
              value: 'gt60Retractions',
              label: '>60 breaths/minute with retractions',
            },
          ]}
        />
        <div className="space-y-2">
          <p className={labelClass}>Please check all that apply</p>
          <Check
            id="fin-sweat"
            label="Sweating is present"
            checked={input.sweating}
            onChange={(v) => set({ sweating: v })}
          />
          <Check
            id="fin-yawn"
            label="Frequent or over 3–4 times yawning per scoring interval"
            checked={input.yawning}
            onChange={(v) => set({ yawning: v })}
          />
          <Check
            id="fin-mottle"
            label="Mottling or blotchy red-purple skin marking is apparent"
            checked={input.mottling}
            onChange={(v) => set({ mottling: v })}
          />
          <Check
            id="fin-nasal"
            label="Has nasal stuffiness"
            checked={input.nasalStuffiness}
            onChange={(v) => set({ nasalStuffiness: v })}
          />
          <Check
            id="fin-sneeze"
            label="Sneezing frequently or over 3–4 times per scoring interval"
            checked={input.sneezing}
            onChange={(v) => set({ sneezing: v })}
          />
          <Check
            id="fin-flare"
            label="Nasal flaring is present despite no evidence of lung or airway disease"
            checked={input.nasalFlaring}
            onChange={(v) => set({ nasalFlaring: v })}
          />
        </div>
      </section>

      <section className={sectionClass} aria-label="GI disturbances">
        <h3 className="text-sm font-semibold text-accent">
          Gastrointestinal disturbances
        </h3>
        <div className="space-y-2">
          <p className={labelClass}>Please check all that apply</p>
          <Check
            id="fin-suck"
            label="Displays excessive sucking than an average hungry baby"
            checked={input.excessiveSucking}
            onChange={(v) => set({ excessiveSucking: v })}
          />
          <Check
            id="fin-feed"
            label="Very slow to feed or takes insufficient amounts"
            checked={input.poorFeeding}
            onChange={(v) => set({ poorFeeding: v })}
          />
          <Check
            id="fin-regurg"
            label="Regurgitates at least twice during or after feeding"
            checked={input.regurgitation}
            onChange={(v) => set({ regurgitation: v })}
          />
          <Check
            id="fin-vomit"
            label="Projectile vomiting occurs"
            checked={input.projectileVomiting}
            onChange={(v) => set({ projectileVomiting: v })}
          />
        </div>
        <RadioGroup
          name="fin-stool"
          legend="Stools"
          value={input.stools}
          onChange={(v) => set({ stools: v as StoolChoice })}
          options={[
            { value: 'normal', label: 'Normal' },
            { value: 'loose', label: 'Loose' },
            { value: 'watery', label: 'Watery' },
          ]}
        />
      </section>

      <section className={sectionClass} aria-label="Results">
        <div>
          <label className={labelClass} htmlFor="fin-total">
            Finnegan score
          </label>
          <div id="fin-total" className={resultBox} aria-live="polite">
            {result ? `${result.totalScore} points` : ''}
          </div>
        </div>
        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.interpretationNote}
          </p>
        ) : null}
      </section>
    </form>
  );
}
