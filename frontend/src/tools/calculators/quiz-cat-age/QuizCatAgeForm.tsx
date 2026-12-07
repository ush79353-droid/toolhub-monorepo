'use client';

import { isCorrectAnswer } from './calculation';
import { QUIZ_MAX_SCORE, QUIZ_QUESTIONS } from './questions';
import type {
  QuizAnswerId,
  QuizCatAgeInput,
  QuizCatAgeResult,
  QuizQuestionId,
} from './types';

interface Props {
  input: QuizCatAgeInput;
  result: QuizCatAgeResult;
  onChange: (input: QuizCatAgeInput) => void;
}

export function QuizCatAgeForm({ input, result, onChange }: Props) {
  const setAnswer = (questionId: QuizQuestionId, answer: QuizAnswerId) => {
    onChange({
      ...input,
      answers: { ...input.answers, [questionId]: answer },
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Do you know your cat&apos;s age and needs well? Score appears only after
        every question is answered. Educational quiz — not veterinary advice.
      </p>

      {QUIZ_QUESTIONS.map((question) => {
        const selected = input.answers[question.id];
        return (
          <div key={question.id} className="space-y-2.5">
            <p
              id={`quiz-cat-age-${question.id}-label`}
              className="text-[13px] font-medium text-accent"
            >
              <span className="text-muted-foreground">
                {question.number}/{QUIZ_MAX_SCORE}.
              </span>{' '}
              {question.prompt}
            </p>
            <div
              className="flex flex-col gap-2"
              role="radiogroup"
              aria-labelledby={`quiz-cat-age-${question.id}-label`}
            >
              {question.options.map((option) => {
                const optionId = `quiz-cat-age-${question.id}-${option.id}`;
                const showMark =
                  input.showExplanations && result.complete && selected != null;
                const isCorrectOpt = option.id === question.correctAnswer;
                const isWrongPick =
                  showMark && selected === option.id && !isCorrectOpt;
                return (
                  <label
                    key={option.id}
                    htmlFor={optionId}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-sm text-accent ${
                      isWrongPick
                        ? 'border-rose-300 bg-rose-50'
                        : showMark && isCorrectOpt
                          ? 'border-emerald-300 bg-emerald-50'
                          : 'border-border bg-white has-[:checked]:border-primary has-[:checked]:bg-brand-softTeal/30'
                    }`}
                  >
                    <input
                      id={optionId}
                      type="radio"
                      name={`quiz-cat-age-${question.id}`}
                      value={option.id}
                      checked={selected === option.id}
                      className="h-4 w-4 accent-primary"
                      onChange={() => setAnswer(question.id, option.id)}
                    />
                    <span>{option.label}</span>
                  </label>
                );
              })}
            </div>
            {input.showExplanations && result.complete ? (
              <p className="text-xs leading-relaxed text-muted-foreground">
                {isCorrectAnswer(question.id, selected)
                  ? 'Correct. '
                  : `Correct answer: ${
                      question.options.find(
                        (o) => o.id === question.correctAnswer,
                      )?.label
                    }. `}
                {question.explanation}
              </p>
            ) : null}
          </div>
        );
      })}

      <label className="flex items-center gap-2 text-[13px] text-accent">
        <input
          type="checkbox"
          checked={input.showExplanations}
          onChange={(e) =>
            onChange({ ...input, showExplanations: e.target.checked })
          }
        />
        Show explanations and correct answers
      </label>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-3">
        <p className="text-[13px] font-medium text-accent">Your score</p>
        <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
          {result.formattedScore}
        </p>
        {!result.complete ? (
          <p className="mt-1 text-xs text-muted-foreground">
            Please answer all questions to see your score!
          </p>
        ) : null}
      </div>
    </div>
  );
}
