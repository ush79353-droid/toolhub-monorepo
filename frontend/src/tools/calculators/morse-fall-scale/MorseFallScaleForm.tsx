'use client';

import {
  AMBULATORY_AID_OPTIONS,
  GAIT_OPTIONS,
  MENTAL_STATUS_OPTIONS,
} from './calculation';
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

interface Props {
  input: MorseInput;
  errors: MorseFieldErrors;
  result: MorseResult | null;
  answeredCount: number;
  onChange: (input: MorseInput) => void;
}

function TickCheckbox({
  label,
  pointsYes,
  value,
  onSelect,
}: {
  label: string;
  pointsYes: number;
  value: boolean | null;
  onSelect: (value: boolean) => void;
}) {
  return (
    <label className={optionClass}>
      <input
        type="checkbox"
        className="mt-1 accent-[var(--accent)]"
        checked={value === true}
        onChange={(e) => onSelect(e.target.checked)}
      />
      <span>
        {label}{' '}
        <span className="text-muted-foreground">
          (if yes: {pointsYes} pts; if no: 0)
        </span>
      </span>
    </label>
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
              className="mt-1 accent-[var(--accent)]"
              name={name}
              checked={value === opt.value}
              onChange={() => onSelect(opt.value)}
            />
            <span>
              {opt.label}{' '}
              <span className="text-muted-foreground">
                (Points: {opt.points})
              </span>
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
  const set = (patch: Partial<MorseInput>) => onChange({ ...input, ...patch });

  const setBinary = (
    key: 'historyOfFalling' | 'secondaryDiagnosis' | 'intravenousTherapy',
    checked: boolean,
  ) => {
    set({ [key]: checked });
  };

  return (
    <div className="space-y-5">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Morse Fall Scale (MFS) — educational inpatient fall-risk scoring for
        trained clinicians. Observe the patient and follow facility protocol.
        No item is preselected; share links contain only this page URL.
      </p>

      <div>
        <h3 className={sectionClass}>Please tick all that apply…</h3>
        <p className="mb-3 text-xs text-muted-foreground">
          Check a line when the factor applies. Leave unchecked when it does not
          (0 points).
        </p>
        <div className="space-y-2">
          <TickCheckbox
            label="History of falling (immediate or previous)"
            pointsYes={25}
            value={input.historyOfFalling}
            onSelect={(historyOfFalling) => setBinary('historyOfFalling', historyOfFalling)}
          />
          <TickCheckbox
            label="Secondary diagnosis (2 or more medical diagnoses on chart)"
            pointsYes={15}
            value={input.secondaryDiagnosis}
            onSelect={(secondaryDiagnosis) =>
              setBinary('secondaryDiagnosis', secondaryDiagnosis)
            }
          />
          <TickCheckbox
            label="Intravenous therapy / heparin lock"
            pointsYes={20}
            value={input.intravenousTherapy}
            onSelect={(intravenousTherapy) =>
              setBinary('intravenousTherapy', intravenousTherapy)
            }
          />
        </div>
      </div>

      <ChoiceGroup<AmbulatoryAid>
        name="morse-ambulatory"
        legend="Ambulatory aid"
        options={AMBULATORY_AID_OPTIONS}
        value={input.ambulatoryAid}
        onSelect={(ambulatoryAid) => set({ ambulatoryAid })}
      />

      <ChoiceGroup<GaitStatus>
        name="morse-gait"
        legend="Gait"
        options={GAIT_OPTIONS}
        value={input.gait}
        onSelect={(gait) => set({ gait })}
      />

      <ChoiceGroup<MentalStatus>
        name="morse-mental"
        legend="Mental status"
        options={MENTAL_STATUS_OPTIONS}
        value={input.mentalStatus}
        onSelect={(mentalStatus) => set({ mentalStatus })}
      />

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div>
        <h3 className={sectionClass}>Morse scale score</h3>
        <MorseFallScaleResults result={result} answeredCount={answeredCount} />
      </div>
    </div>
  );
}