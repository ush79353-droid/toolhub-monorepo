'use client';

import { CATCULATOR_QUESTIONS } from './questions';
import type { CatculatorInput, CatculatorResult } from './types';
import type { QuestionId } from './questions';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: CatculatorInput;
  result: CatculatorResult;
  onChange: (input: CatculatorInput) => void;
}

export function CatculatorForm({ input, result, onChange }: Props) {
  const setAnswer = (questionId: QuestionId, optionId: string) => {
    onChange({
      answers: {
        ...input.answers,
        [questionId]: optionId === '' ? null : optionId,
      },
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        A playful cat-personality quiz — not a psychological assessment. Answer
        all five questions to see your result.
      </p>

      <div className={sectionClass}>
        {CATCULATOR_QUESTIONS.map((q) => (
          <div key={q.id}>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {q.section}
            </p>
            <label className={labelClass} htmlFor={`catc-${q.id}`}>
              {q.prompt}
            </label>
            <select
              id={`catc-${q.id}`}
              className={selectClass}
              value={input.answers[q.id] ?? ''}
              onChange={(e) => setAnswer(q.id, e.target.value)}
            >
              <option value="">Select</option>
              {q.options.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {result.complete ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4">
          <p className="text-[15px] font-semibold text-accent">
            {result.headline}
          </p>
          <div>
            <p className="text-[13px] font-medium text-accent">
              Cat types [in %]
            </p>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              {result.scores.map((s) => (
                <li key={s.traitId}>
                  {s.label}: {s.percent.toFixed(0)}%
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[13px] font-medium text-accent">
              What traits do you have?
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {result.traitBullets.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Select an answer for every category to see your cat type.
        </p>
      )}
    </div>
  );
}
