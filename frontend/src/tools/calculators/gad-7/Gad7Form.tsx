'use client';

import {
  GAD7_FREQUENCY_OPTIONS,
  GAD7_ITEM_COUNT,
  GAD7_MAX_TOTAL,
  GAD7_QUESTIONS,
} from './calculation';
import type {
  Gad7FieldErrors,
  Gad7Input,
  Gad7ItemScore,
  Gad7Result,
} from './types';

const legendClass = 'mb-2 block text-[13px] font-medium text-accent';
const optionClass =
  'flex items-start gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: Gad7Input;
  errors: Gad7FieldErrors;
  result: Gad7Result | null;
  answeredCount: number;
  onChange: (input: Gad7Input) => void;
}

function FrequencyGroup({
  name,
  legend,
  value,
  onSelect,
}: {
  name: string;
  legend: string;
  value: Gad7ItemScore | null;
  onSelect: (value: Gad7ItemScore) => void;
}) {
  return (
    <fieldset className="mb-5 last:mb-0">
      <legend className={legendClass}>{legend}</legend>
      <div className="space-y-2">
        {GAD7_FREQUENCY_OPTIONS.map((opt) => (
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
              <span className="text-muted-foreground">(Points: {opt.value})</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Gad7Form({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  const set = (patch: Partial<Gad7Input>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Generalized Anxiety Disorder 7-item scale (GAD-7). Over the last 2 weeks,
        how often have you been bothered by each problem? Educational screening
        only — not a diagnosis. Nothing you enter here is stored or sent with
        share links.
      </p>

      <div>
        <p className="mb-3 text-sm font-semibold text-accent">
          GAD-7 (Generalized Anxiety Disorder 7-item scale)
        </p>
        <p className="mb-4 text-xs leading-relaxed text-muted-foreground">
          Over the last{' '}
          <strong className="font-semibold text-accent">2 weeks</strong>, how
          often have you been bothered by the following problems?
        </p>

        {GAD7_QUESTIONS.map((q) => (
          <FrequencyGroup
            key={q.field}
            name={`gad7-${q.field}`}
            legend={`${q.number}. ${q.text}`}
            value={input[q.field]}
            onSelect={(value) => set({ [q.field]: value })}
          />
        ))}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className="space-y-3 rounded-xl border border-border bg-muted/25 p-4">
        <div className="rounded-xl border border-border bg-[#fce8ef] px-4 py-4">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            GAD-7 score
          </p>
          <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
            {result ? result.formattedTotal : '—'}
          </p>
          {result ? (
            <>
              <p className="mt-1 text-center text-xs text-muted-foreground">
                of {GAD7_MAX_TOTAL} (range 0–{GAD7_MAX_TOTAL})
              </p>
              <p className="mt-3 text-center text-sm text-accent">
                {result.severityLabel}
              </p>
              <p className="mt-2 text-center text-sm text-accent">
                {result.screenLabel}
              </p>
            </>
          ) : (
            <p className="mt-3 text-center text-xs text-muted-foreground">
              {answeredCount === 0
                ? 'Select a frequency for each item. No defaults.'
                : `Answered ${answeredCount} of ${GAD7_ITEM_COUNT} — complete all items for the total (0–${GAD7_MAX_TOTAL}).`}
            </p>
          )}
        </div>

        {result ? (
          <>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.severityNote}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.screenNote}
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