'use client';

import {
  DAILY_ACTIVITY_ITEMS,
  HYGIENE_ITEMS,
  ITEM_LABELS,
  ITEM_OPTIONS,
  MOBILITY_ITEMS,
} from './calculation';
import { BarthelIndexResults } from './BarthelIndexResults';
import type {
  BarthelFieldErrors,
  BarthelInput,
  BarthelItem,
  BarthelResult,
} from './types';

const legendClass = 'mb-2 block text-[13px] font-medium text-accent';
const sectionClass =
  'text-sm font-semibold text-accent border-b border-border pb-1 mb-3';
const optionClass =
  'flex items-start gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: BarthelInput;
  errors: BarthelFieldErrors;
  result: BarthelResult | null;
  answeredCount: number;
  onChange: (input: BarthelInput) => void;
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

function ItemGroups({
  items,
  input,
  onChange,
}: {
  items: readonly BarthelItem[];
  input: BarthelInput;
  onChange: (input: BarthelInput) => void;
}) {
  return (
    <>
      {items.map((key) => (
        <RadioGroup
          key={key}
          name={`barthel-${key}`}
          legend={ITEM_LABELS[key]}
          options={ITEM_OPTIONS[key]}
          value={input[key]}
          onSelect={(points) => onChange({ ...input, [key]: points })}
        />
      ))}
    </>
  );
}

export function BarthelIndexForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  return (
    <div className="space-y-5">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Ten observed ADL items (Mahoney &amp; Barthel). No item is preselected.
        Total and interpretation appear only when all ten are scored.
      </p>

      <div>
        <h3 className={sectionClass}>Daily activities</h3>
        <ItemGroups items={DAILY_ACTIVITY_ITEMS} input={input} onChange={onChange} />
      </div>

      <div>
        <h3 className={sectionClass}>Hygiene</h3>
        <ItemGroups items={HYGIENE_ITEMS} input={input} onChange={onChange} />
      </div>

      <div>
        <h3 className={sectionClass}>Mobility</h3>
        <ItemGroups items={MOBILITY_ITEMS} input={input} onChange={onChange} />
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <BarthelIndexResults result={result} answeredCount={answeredCount} />
    </div>
  );
}