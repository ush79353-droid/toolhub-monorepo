'use client';

import {
  MAX_QUESTION_CHARS,
  QUESTION_EXAMPLES,
  type YesNoFieldErrors,
  type YesNoGeneratorInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';
const btnClass =
  'rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20';

interface Props {
  input: YesNoGeneratorInput;
  errors: YesNoFieldErrors;
  onChange: (next: YesNoGeneratorInput) => void;
  onClearQuestion: () => void;
}

export function YesOrNoForm({
  input,
  errors,
  onChange,
  onClearQuestion,
}: Props) {
  const set = (patch: Partial<YesNoGeneratorInput>) =>
    onChange({ ...input, ...patch });
  const codePoints = [...input.question].length;

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Ask an optional yes/no question, then generate a random 50/50 answer.
        The wording never influences the result—for entertainment and low-stakes
        choices only.
      </p>

      <div className="flex flex-wrap gap-2">
        {QUESTION_EXAMPLES.map((ex) => (
          <button
            key={ex.id}
            type="button"
            className={btnClass}
            onClick={() => set({ question: ex.text })}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="yes-no-question">
          Ask a question (optional)
        </label>
        <textarea
          id="yes-no-question"
          rows={3}
          className={inputClass}
          placeholder="Type your yes or no question..."
          value={input.question}
          onChange={(e) => set({ question: e.target.value })}
          spellCheck
        />
        {errors.question ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.question}
          </p>
        ) : (
          <p className={hintClass}>
            {codePoints.toLocaleString()} / {MAX_QUESTION_CHARS.toLocaleString()}{' '}
            characters · empty questions are fine
          </p>
        )}
        <button
          type="button"
          className={`${btnClass} mt-2`}
          disabled={!input.question}
          onClick={onClearQuestion}
        >
          Clear question
        </button>
      </div>
    </div>
  );
}
