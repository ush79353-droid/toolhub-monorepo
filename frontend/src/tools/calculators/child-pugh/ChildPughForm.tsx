'use client';

import { ChildPughResults } from './ChildPughResults';
import type {
  ChildPughFieldErrors,
  ChildPughInput,
  ChildPughResult,
  ScorePoint,
} from './types';

const labelClass = 'mb-2 block text-[13px] font-medium text-accent';
const optionClass =
  'flex items-start gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Option {
  value: ScorePoint;
  label: string;
}

interface Props {
  input: ChildPughInput;
  errors: ChildPughFieldErrors;
  result: ChildPughResult | null;
  onChange: (input: ChildPughInput) => void;
}

function RadioGroup({
  name,
  legend,
  options,
  value,
  onSelect,
}: {
  name: string;
  legend: string;
  options: readonly Option[];
  value: ScorePoint | null;
  onSelect: (value: ScorePoint) => void;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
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
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const BILI: readonly Option[] = [
  { value: 1, label: '<2 mg/dL (<34.2 µmol/L)' },
  { value: 2, label: '2–3 mg/dL (34.2–51.3 µmol/L)' },
  { value: 3, label: '>3 mg/dL (>51.3 µmol/L)' },
];
const ALB: readonly Option[] = [
  { value: 1, label: '>3.5 g/dL' },
  { value: 2, label: '2.8–3.5 g/dL' },
  { value: 3, label: '<2.8 g/dL' },
];
const INR: readonly Option[] = [
  { value: 1, label: '<1.7' },
  { value: 2, label: '1.7–2.3' },
  { value: 3, label: '>2.3' },
];
const ASC: readonly Option[] = [
  { value: 1, label: 'None' },
  { value: 2, label: 'Mild (or suppressed with medication)' },
  { value: 3, label: 'Severe (or refractory to treatment)' },
];
const ENC: readonly Option[] = [
  { value: 1, label: 'None' },
  { value: 2, label: 'Grade I or II' },
  { value: 3, label: 'Grade III or IV' },
];

export function ChildPughForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-5">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Modified Child–Pugh: five domains scored 1–3 (INR replaces original PT).
        No option is preselected.
      </p>

      <RadioGroup
        name="cp-bili"
        legend="Total bilirubin"
        options={BILI}
        value={input.bilirubin}
        onSelect={(bilirubin) => onChange({ ...input, bilirubin })}
      />
      <RadioGroup
        name="cp-alb"
        legend="Serum albumin"
        options={ALB}
        value={input.albumin}
        onSelect={(albumin) => onChange({ ...input, albumin })}
      />
      <RadioGroup
        name="cp-inr"
        legend="INR"
        options={INR}
        value={input.inr}
        onSelect={(inr) => onChange({ ...input, inr })}
      />
      <RadioGroup
        name="cp-asc"
        legend="Ascites"
        options={ASC}
        value={input.ascites}
        onSelect={(ascites) => onChange({ ...input, ascites })}
      />
      <RadioGroup
        name="cp-enc"
        legend="Encephalopathy"
        options={ENC}
        value={input.encephalopathy}
        onSelect={(encephalopathy) => onChange({ ...input, encephalopathy })}
      />

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <ChildPughResults result={result} />
    </div>
  );
}
