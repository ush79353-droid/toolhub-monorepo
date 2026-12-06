'use client';

import {
  ACTIVITY_OPTIONS,
  FRICTION_SHEAR_OPTIONS,
  MOBILITY_OPTIONS,
  MOISTURE_OPTIONS,
  NUTRITION_OPTIONS,
  SENSORY_PERCEPTION_OPTIONS,
} from './calculation';
import { BradenScoreResults } from './BradenScoreResults';
import type {
  BradenFieldErrors,
  BradenInput,
  BradenResult,
} from './types';

const legendClass = 'mb-2 block text-[13px] font-medium text-accent';
const sectionClass =
  'text-sm font-semibold text-accent border-b border-border pb-1 mb-3';
const optionClass =
  'flex items-start gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: BradenInput;
  errors: BradenFieldErrors;
  result: BradenResult | null;
  answeredCount: number;
  onChange: (input: BradenInput) => void;
}

function RadioGroup<T extends number>({
  name,
  legend,
  options,
  value,
  onSelect,
}: {
  name: string;
  legend: string;
  options: readonly { value: T; label: string }[];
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
              <span className="text-muted-foreground">({opt.value})</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function BradenScoreForm({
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
          About the Braden Scale
        </summary>
        <div className="mt-2 space-y-2 text-xs leading-relaxed text-muted-foreground">
          <p>
            Nurses score six observed factors that influence pressure-injury
            risk. Lower subscale scores reflect greater impairment or hazard;
            the total ranges from 6 to 23. Higher totals generally mean lower
            risk on this scale.
          </p>
          <p>
            Select the option that best matches your structured assessment.
            Nothing is preselected — complete every category before
            interpreting the total.
          </p>
        </div>
      </details>

      <div>
        <h3 className={sectionClass}>Sensory perception</h3>
        <RadioGroup
          name="braden-sensory"
          legend="Ability to respond meaningfully to pressure-related discomfort"
          options={SENSORY_PERCEPTION_OPTIONS}
          value={input.sensoryPerception}
          onSelect={(sensoryPerception) =>
            onChange({ ...input, sensoryPerception })
          }
        />
      </div>

      <div>
        <h3 className={sectionClass}>Moisture</h3>
        <RadioGroup
          name="braden-moisture"
          legend="Degree to which skin is exposed to moisture"
          options={MOISTURE_OPTIONS}
          value={input.moisture}
          onSelect={(moisture) => onChange({ ...input, moisture })}
        />
      </div>

      <div>
        <h3 className={sectionClass}>Activity</h3>
        <RadioGroup
          name="braden-activity"
          legend="Physical activity level"
          options={ACTIVITY_OPTIONS}
          value={input.activity}
          onSelect={(activity) => onChange({ ...input, activity })}
        />
      </div>

      <div>
        <h3 className={sectionClass}>Mobility</h3>
        <RadioGroup
          name="braden-mobility"
          legend="Ability to change and control body position"
          options={MOBILITY_OPTIONS}
          value={input.mobility}
          onSelect={(mobility) => onChange({ ...input, mobility })}
        />
      </div>

      <div>
        <h3 className={sectionClass}>Nutrition</h3>
        <RadioGroup
          name="braden-nutrition"
          legend="Usual food intake pattern"
          options={NUTRITION_OPTIONS}
          value={input.nutrition}
          onSelect={(nutrition) => onChange({ ...input, nutrition })}
        />
      </div>

      <div>
        <h3 className={sectionClass}>Friction and shear</h3>
        <RadioGroup
          name="braden-friction"
          legend="Friction and shear forces on skin"
          options={FRICTION_SHEAR_OPTIONS}
          value={input.frictionShear}
          onSelect={(frictionShear) => onChange({ ...input, frictionShear })}
        />
      </div>

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div>
        <h3 className={sectionClass}>Results</h3>
        <BradenScoreResults result={result} answeredCount={answeredCount} />
      </div>
    </div>
  );
}