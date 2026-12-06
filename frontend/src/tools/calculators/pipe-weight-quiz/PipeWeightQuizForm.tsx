'use client';

import { QUIZ_QUESTIONS } from './calculation';
import type {
  PipeWeightQuizFieldErrors,
  PipeWeightQuizInput,
  PipeWeightQuizResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';

interface Props {
  input: PipeWeightQuizInput;
  errors: PipeWeightQuizFieldErrors;
  result: PipeWeightQuizResult | null;
  onChange: (input: PipeWeightQuizInput) => void;
  onSubmit: () => void;
}

export function PipeWeightQuizForm({
  input,
  errors,
  result,
  onChange,
  onSubmit,
}: Props) {
  const setAnswer = (index: number, value: string) => {
    const answers = input.answers.map((a, i) => (i === index ? value : a));
    onChange({ ...input, answers, submitted: false });
  };

  const reveal = input.showAsYouGo || input.submitted;

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Pipe weight basics — seven questions on density, wall thickness, and
        linear density.
      </p>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          checked={input.showAsYouGo}
          onChange={(e) =>
            onChange({ ...input, showAsYouGo: e.target.checked })
          }
        />
        Show answers and explanations as I go
      </label>

      {QUIZ_QUESTIONS.map((q, index) => {
        const selected = input.answers[index];
        const showFeedback = reveal && selected !== null;
        const correct = selected === q.correct;
        return (
          <fieldset
            key={q.id}
            className="space-y-2 rounded-lg border border-border bg-white p-3"
          >
            <legend className={`${labelClass} px-1`}>
              {q.id}. {q.prompt}
            </legend>
            <div className="space-y-2">
              {q.choices.map((choice) => (
                <label
                  key={choice}
                  className="flex cursor-pointer items-center gap-2 text-sm text-accent"
                >
                  <input
                    type="radio"
                    name={`pipe-quiz-${q.id}`}
                    checked={selected === choice}
                    onChange={() => setAnswer(index, choice)}
                  />
                  {choice}
                </label>
              ))}
            </div>
            {showFeedback ? (
              <p
                className={`text-xs ${
                  correct ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                {correct ? 'Correct. ' : `Incorrect — answer: ${q.correct}. `}
                {q.explanation}
              </p>
            ) : null}
          </fieldset>
        );
      })}

      <button
        type="button"
        className="h-11 w-full rounded-lg border border-accent bg-accent/5 text-sm font-medium text-accent"
        onClick={onSubmit}
      >
        Show score
      </button>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-3">
        <p className="text-sm text-muted-foreground">Your final score</p>
        <p className="text-lg font-semibold tabular-nums text-accent">
          {result?.allAnswered && (input.submitted || input.showAsYouGo)
            ? `${result.score} / ${result.total}`
            : `/ ${QUIZ_QUESTIONS.length}`}
        </p>
        {!result?.allAnswered ? (
          <p className="mt-1 text-xs text-muted-foreground">
            Please answer all the questions!
          </p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result && (input.submitted || input.showAsYouGo) ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
