'use client';

import type {
  DuditFieldErrors,
  DuditInput,
  DuditResult,
  Sex,
} from './types';
import {
  BINARY_OPTIONS,
  FREQ_OPTIONS,
  ITEM_LABELS,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 text-sm tabular-nums text-accent';

interface FormProps {
  input: DuditInput;
  errors: DuditFieldErrors;
  result: DuditResult | null;
  onChange: (input: DuditInput) => void;
}

const FREQ_KEYS = [
  'q1',
  'q2',
  'q3',
  'q4',
  'q5',
  'q6',
  'q7',
  'q8',
  'q9',
] as const;
const BIN_KEYS = ['q10', 'q11'] as const;

export function DuditForm({ input, errors, result, onChange }: FormProps) {
  const set = (patch: Partial<DuditInput>) => onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-rose-200 bg-rose-50/70 px-3 py-2.5 text-xs leading-relaxed text-rose-950">
        We do not endorse drug use. Educational screening only — not a
        diagnosis. If you are struggling, contact local addiction services.
      </p>

      <section className={sectionClass} aria-label="Sex">
        <fieldset>
          <legend className={labelClass}>Sex</legend>
          <div className="flex gap-4">
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="dudit-sex"
                className="h-4 w-4 accent-primary"
                checked={input.sex === 'female'}
                onChange={() => set({ sex: 'female' as Sex })}
              />
              Female
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="dudit-sex"
                className="h-4 w-4 accent-primary"
                checked={input.sex === 'male'}
                onChange={() => set({ sex: 'male' as Sex })}
              />
              Male
            </label>
          </div>
        </fieldset>
      </section>

      <section className={sectionClass} aria-label="Questionnaire">
        <p className="text-sm text-muted-foreground">
          Here are a few questions about drugs. Please answer as correctly and
          honestly as possible by indicating which answer is right for you.
        </p>
        {FREQ_KEYS.map((key, i) => (
          <div key={key}>
            <label className={labelClass} htmlFor={`dudit-${key}`}>
              {i + 1}. {ITEM_LABELS[key]}
            </label>
            <select
              id={`dudit-${key}`}
              className={inputClass}
              value={input[key] ?? ''}
              onChange={(e) =>
                set({
                  [key]:
                    e.target.value === ''
                      ? null
                      : (Number(e.target.value) as DuditInput[typeof key]),
                })
              }
            >
              <option value="">Select</option>
              {FREQ_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            {errors[key] ? (
              <p className="mt-1 text-xs text-destructive">{errors[key]}</p>
            ) : null}
          </div>
        ))}
        {BIN_KEYS.map((key, i) => (
          <div key={key}>
            <label className={labelClass} htmlFor={`dudit-${key}`}>
              {10 + i}. {ITEM_LABELS[key]}
            </label>
            <select
              id={`dudit-${key}`}
              className={inputClass}
              value={input[key] ?? ''}
              onChange={(e) =>
                set({
                  [key]:
                    e.target.value === ''
                      ? null
                      : (Number(e.target.value) as DuditInput[typeof key]),
                })
              }
            >
              <option value="">Select</option>
              {BINARY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            {errors[key] ? (
              <p className="mt-1 text-xs text-destructive">{errors[key]}</p>
            ) : null}
          </div>
        ))}
      </section>

      <section className={sectionClass} aria-label="Results">
        <p className={labelClass}>DUDIT score</p>
        {result ? (
          <div className="space-y-2">
            <div className={resultBox}>{result.total} / 44</div>
            <p className="text-sm text-accent">{result.interpretation}</p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </div>
        ) : (
          <div className={resultBox}>
            <span className="text-muted-foreground">
              Answer all 11 items to see the score
            </span>
          </div>
        )}
      </section>
    </form>
  );
}
