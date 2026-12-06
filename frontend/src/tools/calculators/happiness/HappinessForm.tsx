'use client';

import { Select } from '@/components/ui/select';
import {
  SHS_INSTRUCTION,
  SHS_QUESTIONS,
  type ShsOption,
} from './calculation';
import type {
  ShsField,
  ShsFieldErrors,
  ShsInput,
  ShsItemScore,
  ShsResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass = 'h-11 text-sm';

interface Props {
  input: ShsInput;
  errors: ShsFieldErrors;
  result: ShsResult | null;
  answeredCount: number;
  onChange: (input: ShsInput) => void;
}

function ItemSelect({
  id,
  legend,
  anchorLow,
  anchorHigh,
  options,
  value,
  onSelect,
}: {
  id: string;
  legend: string;
  anchorLow: string;
  anchorHigh: string;
  options: readonly ShsOption[];
  value: ShsItemScore | null;
  onSelect: (value: ShsItemScore | null) => void;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className={labelClass}>
        {legend}
      </label>
      <p className="text-xs leading-relaxed text-muted-foreground">
        <span className="font-medium text-accent">1</span> = {anchorLow};{' '}
        <span className="font-medium text-accent">7</span> = {anchorHigh}
      </p>
      <Select
        id={id}
        className={selectClass}
        value={value === null ? '' : String(value)}
        onChange={(event) => {
          const raw = event.target.value;
          if (raw === '') {
            onSelect(null);
            return;
          }
          const parsed = Number(raw);
          if (parsed >= 1 && parsed <= 7) {
            onSelect(parsed as ShsItemScore);
          }
        }}
      >
        <option value="">Select</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>
    </div>
  );
}

export function HappinessForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  const setField = (field: ShsField, value: ShsItemScore | null) =>
    onChange({ ...input, [field]: value });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Subjective Happiness Scale (SHS). {SHS_INSTRUCTION} Educational
        comparative self-report only — not a diagnosis. Nothing you enter here is
        stored or sent with share links.
      </p>

      <div className="space-y-5">
        {SHS_QUESTIONS.map((q) => (
          <ItemSelect
            key={q.field}
            id={`shs-${q.field}`}
            legend={q.text}
            anchorLow={q.anchorLow}
            anchorHigh={q.anchorHigh}
            options={q.options}
            value={input[q.field]}
            onSelect={(value) => setField(q.field, value)}
          />
        ))}
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        Item 4 is <strong className="font-semibold text-accent">reverse-scored</strong>{' '}
        when calculating your mean (higher endorsement of the unhappy description lowers the
        total).
      </p>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className="space-y-3 rounded-xl border border-border bg-muted/25 p-4">
        <div className="rounded-xl border border-border bg-[#fce8ef] px-4 py-4">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Subjective Happiness Scale mean
          </p>
          <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
            {result ? result.formattedMean : '—'}
          </p>
          {result ? (
            <p className="mt-3 text-center text-sm text-accent">
              {result.interpretationSummary} (1.0–7.0 scale)
            </p>
          ) : (
            <p className="mt-3 text-center text-xs text-muted-foreground">
              {answeredCount === 0
                ? 'Choose a value for each item (1–7). All four start on Select.'
                : `Answered ${answeredCount} of 4 — complete every item for the mean.`}
            </p>
          )}
        </div>

        {result ? (
          <>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.interpretationNote}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              <strong className="font-semibold text-accent">Scoring:</strong>{' '}
              Reverse item 4, then average all four item scores. Your item 4
              contributed {result.item4Adjusted} after reverse scoring.
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.sourceCitation}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.disclaimer}
            </p>
          </>
        ) : null}
      </div>
    </div>
  );
}