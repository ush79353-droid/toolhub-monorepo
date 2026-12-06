'use client';

import { MorseFallScaleResults } from './MorseFallScaleResults';
import type {
  AmbulatoryAid,
  GaitStatus,
  MentalStatus,
  MorseFieldErrors,
  MorseInput,
  MorseResult,
} from './types';

const legendClass = 'mb-2 block text-[13px] font-medium text-accent';
const sectionClass =
  'text-sm font-semibold text-accent border-b border-border pb-1 mb-3';
const optionClass =
  'flex items-start gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

const YES_NO_OPTIONS = [
  { value: true as const, label: 'Yes' },
  { value: false as const, label: 'No' },
];

const AMBULATORY_AID_OPTIONS = [
  { value: 'none' as const, label: 'None / bed rest / nurse assist', points: 0 },
  { value: 'crutches' as const, label: 'Crutches / cane / walker', points: 15 },
  { value: 'furniture' as const, label: 'Furniture', points: 30 },
];

const GAIT_OPTIONS = [
  { value: 'normal' as const, label: 'Normal / bed rest / wheelchair', points: 0 },
  { value: 'weak' as const, label: 'Weak', points: 10 },
  { value: 'impaired' as const, label: 'Impaired', points: 20 },
];

const MENTAL_STATUS_OPTIONS = [
  { value: 'oriented' as const, label: 'Oriented to own ability', points: 0 },
  {
    value: 'overestimates' as const,
    label: 'Overestimates / forgets limitations',
    points: 15,
  },
];

interface Props {
  input: MorseInput;
  errors: MorseFieldErrors;
  result: MorseResult | null;
  answeredCount: number;
  onChange: (input: MorseInput) => void;
}

function YesNoGroup({
  name,
  legend,
  value,
  onSelect,
}: {
  name: string;
  legend: string;
  value: boolean | null;
  onSelect: (value: boolean) => void;
}) {
  return (
    <fieldset className="mb-4 last:mb-0">
      <legend className={legendClass}>{legend}</legend>
      <div className="space-y-2">
        {YES_NO_OPTIONS.map((opt) => (
          <label key={String(opt.value)} className={optionClass}>
            <input
              type="radio"
              className="mt-1"
              name={name}
              checked={value === opt.value}
              onChange={() => onSelect(opt.value)}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function ChoiceGroup<T extends string>({
  name,
  legend,
  options,
  value,
  onSelect,
}: {
  name: string;
  legend: string;
  options: readonly { value: T; label: string; points: number }[];
  value: T | null;
  onSelect: (value: T) => void;
}) {
  return (
    <fieldset className="mb-4 last:mb-0">
      <legend className={legendClass}>{legend}</legend>
      <div className="space-y-2">
        {options.map((opt) => (
          <label key={opt.value} className={optionClass}>
            <input
              type="radio"
              className="mt-1"
              name={name}
              checked={value === opt.value}
              onChange={() => onSelect(opt.value)}
            />
            <span>
              {opt.label}{' '}
              <span className="text-muted-foreground">({opt.points})</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function MorseFallScaleForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  return (
    <div className="space-y-5">
      <details className="rounded-lg border border-border bg-muted/20 px-3 py-2.5">
        <summary className="cursor-pointer text-sm font-medium text-accent">
          About the Morse Fall Scale
        </summary>
        <div className="mt-2 space-y-2 text-xs leading-relaxed text-muted-foreground">
          <p>
            Nurses score six observed factors linked to inpatient fall risk.
            Totals range from 0 to 125. Nothing is preselected — complete every
            item before interpreting the category.
          </p>
          <p>
            Screening is for trained clinical use. Observe the patient and follow
            facility protocol. Entries stay on this device only.
          </p>
        </div>
      </details>

      <div>
        <h3 className={sectionClass}>History of falling</h3>
        <YesNoGroup
          name="morse-history"
          legend="Immediate or within about 3 months (yes = 25)"
          value={input.historyOfFalling}
          onSelect={(historyOfFalling) =>
            onChange({ ...input, historyOfFalling })
          }
        />
      </div>

      <div>
        <h3 className={sectionClass}>Secondary diagnosis</h3>
        <YesNoGroup
          name="morse-secondary"
          legend="Two or more medical diagnoses on the chart (yes = 15)"
          value={input.secondaryDiagnosis}
          onSelect={(secondaryDiagnosis) =>
            onChange({ ...input, secondaryDiagnosis })
          }
        />
      </div>

      <div>
        <h3 className={sectionClass}>Ambulatory aid</h3>
        <ChoiceGroup<AmbulatoryAid>
          name="morse-ambulatory"
          legend="How the patient walks or is assisted"
          options={AMBULATORY_AID_OPTIONS}
          value={input.ambulatoryAid}
          onSelect={(ambulatoryAid) => onChange({ ...input, ambulatoryAid })}
        />
      </div>

      <div>
        <h3 className={sectionClass}>Intravenous therapy</h3>
        <YesNoGroup
          name="morse-iv"
          legend="IV therapy or heparin lock present (yes = 20)"
          value={input.intravenousTherapy}
          onSelect={(intravenousTherapy) =>
            onChange({ ...input, intravenousTherapy })
          }
        />
      </div>

      <div>
        <h3 className={sectionClass}>Gait</h3>
        <ChoiceGroup<GaitStatus>
          name="morse-gait"
          legend="Observed walking pattern"
          options={GAIT_OPTIONS}
          value={input.gait}
          onSelect={(gait) => onChange({ ...input, gait })}
        />
      </div>

      <div>
        <h3 className={sectionClass}>Mental status</h3>
        <ChoiceGroup<MentalStatus>
          name="morse-mental"
          legend="Awareness of own mobility limits"
          options={MENTAL_STATUS_OPTIONS}
          value={input.mentalStatus}
          onSelect={(mentalStatus) => onChange({ ...input, mentalStatus })}
        />
      </div>

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div>
        <h3 className={sectionClass}>Results</h3>
        <MorseFallScaleResults result={result} answeredCount={answeredCount} />
      </div>
    </div>
  );
}
