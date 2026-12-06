'use client';

import {
  EPDS_QUESTIONS,
  EPDS_TIMEFRAME_NOTE,
  ITEM10_SAFETY_NOTE,
  item10SelfHarmConcern,
} from './calculation';
import type {
  EpdsFieldErrors,
  EpdsInput,
  EpdsItemScore,
  EpdsResult,
} from './types';

const legendClass = 'mb-2 block text-[13px] font-medium text-accent';
const optionClass =
  'flex items-start gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: EpdsInput;
  errors: EpdsFieldErrors;
  result: EpdsResult | null;
  answeredCount: number;
  onChange: (input: EpdsInput) => void;
}

function ItemGroup({
  name,
  legend,
  options,
  value,
  onSelect,
}: {
  name: string;
  legend: string;
  options: readonly {
    value: EpdsItemScore;
    label: string;
    points: number;
  }[];
  value: EpdsItemScore | null;
  onSelect: (value: EpdsItemScore) => void;
}) {
  return (
    <fieldset className="mb-5 last:mb-0">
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

export function EpdsForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  const set = (patch: Partial<EpdsInput>) => onChange({ ...input, ...patch });
  const item10Alert =
    input.item10 !== null && item10SelfHarmConcern(input);

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Edinburgh Postnatal Depression Scale (EPDS). {EPDS_TIMEFRAME_NOTE}{' '}
        Educational perinatal mental health screening only — not a diagnosis.
        Nothing you enter here is stored or sent with share links.
      </p>

      <div>
        <p className="mb-3 text-sm font-semibold text-accent">
          Edinburgh Postnatal Depression Scale (EPDS)
        </p>
        <p className="mb-4 text-xs leading-relaxed text-muted-foreground">
          Please choose the answer which comes closest to how you have felt{' '}
          <strong className="font-semibold text-accent">in the past 7 days</strong>,
          not just how you feel today.
        </p>

        {EPDS_QUESTIONS.map((q) => (
          <ItemGroup
            key={q.field}
            name={`epds-${q.field}`}
            legend={`${q.number}. ${q.text}`}
            options={q.options}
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
        {item10Alert ? (
          <div
            className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm leading-relaxed text-rose-900"
            role="alert"
          >
            <p className="font-semibold">Item 10 — get support now</p>
            <p className="mt-2 text-xs leading-relaxed">
              {result?.selfHarmNote ?? ITEM10_SAFETY_NOTE}
            </p>
          </div>
        ) : null}

        <div className="rounded-xl border border-border bg-[#fce8ef] px-4 py-4">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            EPDS score
          </p>
          <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
            {result ? result.formattedTotal : '—'}
          </p>
          {result ? (
            <>
              <p className="mt-1 text-center text-xs text-muted-foreground">
                of {30} (range 0–30)
              </p>
              <p className="mt-3 text-center text-sm text-accent">
                {result.riskLabel}
              </p>
            </>
          ) : (
            <p className="mt-3 text-center text-xs text-muted-foreground">
              {answeredCount === 0
                ? 'Select one option per item. No defaults.'
                : `Answered ${answeredCount} of 10 — complete all items for the total.`}
            </p>
          )}
        </div>

        {result ? (
          <>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.riskNote}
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