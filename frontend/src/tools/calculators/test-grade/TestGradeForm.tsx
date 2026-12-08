'use client';

import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { gradeScaleRangeLabel } from './calculation';
import {
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  type LetterGrade,
  type TestGradeFieldErrors,
  type TestGradeInput,
  type TestGradeResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const headingClass = 'mb-3 text-sm font-semibold text-accent';
const suffixWrap = 'relative';
const suffixClass =
  'pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground';

interface Props {
  input: TestGradeInput;
  errors: TestGradeFieldErrors;
  result: TestGradeResult | null;
  incomplete: boolean;
  correctDisplay: string;
  percentageDisplay: string;
  onEdit: (patch: Partial<TestGradeInput>) => void;
  onBandChange: (letter: LetterGrade, minPercent: string) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function TestGradeForm({
  input,
  errors,
  result,
  incomplete,
  correctDisplay,
  percentageDisplay,
  onEdit,
  onBandChange,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="tg-total">
            Number of points / questions
            <InfoTooltip content="Total points or questions on the test. Must be greater than zero." />
          </label>
          <input
            id="tg-total"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.total}
            placeholder="e.g. 40"
            onChange={(e) => onEdit({ total: e.target.value })}
          />
          <FieldError message={errors.total} />
        </div>

        <div>
          <label className={labelClass} htmlFor="tg-wrong">
            Number wrong
            <InfoTooltip content="How many points or questions were incorrect. Cannot exceed the total." />
          </label>
          <input
            id="tg-wrong"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.wrong}
            placeholder="e.g. 7"
            onChange={(e) => onEdit({ wrong: e.target.value })}
          />
          <FieldError message={errors.wrong} />
        </div>

        <div>
          <label className={labelClass} htmlFor="tg-correct">
            Number correct
            <InfoTooltip content="Calculated as total − wrong. Updates automatically." />
          </label>
          <input
            id="tg-correct"
            className={resultInputClass}
            readOnly
            value={correctDisplay}
            placeholder="—"
            aria-live="polite"
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="tg-percent">
            Percentage
            <InfoTooltip content="(Correct ÷ total) × 100." />
          </label>
          <div className={suffixWrap}>
            <input
              id="tg-percent"
              className={`${resultInputClass} pr-8`}
              readOnly
              value={percentageDisplay}
              placeholder="—"
              aria-live="polite"
            />
            <span className={suffixClass}>%</span>
          </div>
        </div>
      </div>

      <div className={`${sectionClass} space-y-2`}>
        <details>
          <summary className="cursor-pointer text-sm font-semibold text-accent">
            Grade scale
          </summary>
          <p className="mt-2 text-xs text-muted-foreground">
            Illustrative defaults — edit minimum percentages to match your
            school. Thresholds must not overlap.
          </p>
          <FieldError message={errors.letterBands} />
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[16rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="py-1.5 pr-2 font-semibold">Letter</th>
                  <th className="py-1.5 pr-2 font-semibold">Min %</th>
                  <th className="py-1.5 font-semibold">Range</th>
                </tr>
              </thead>
              <tbody>
                {input.letterBands.map((band) => (
                  <tr
                    key={band.letter}
                    className="border-b border-border/70 last:border-0"
                  >
                    <td className="py-1.5 pr-2 font-medium">{band.letter}</td>
                    <td className="py-1.5 pr-2">
                      <input
                        type="text"
                        inputMode="decimal"
                        className="h-9 w-20 rounded-lg border border-border bg-white px-2 text-sm tabular-nums"
                        value={band.minPercent}
                        aria-label={`${band.letter} minimum percent`}
                        onChange={(e) =>
                          onBandChange(band.letter, e.target.value)
                        }
                      />
                    </td>
                    <td className="py-1.5 text-xs text-muted-foreground">
                      {gradeScaleRangeLabel(band.letter, input.letterBands)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>

      <div className={outClass}>
        <h3 className={headingClass}>Your Test Score</h3>
        {result ? (
          <div className="space-y-3 text-sm text-accent">
            <p className="text-3xl font-semibold tabular-nums">
              {result.percentageDisplay}
              <span className="text-lg font-medium text-muted-foreground">
                %
              </span>
            </p>
            <p className="text-lg font-semibold">
              Letter grade: {result.letterGrade}
            </p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>Total: {result.total}</li>
              <li>Correct: {result.correct}</li>
              <li>Wrong: {result.wrong}</li>
              <li>Percentage: {result.percentageDisplay}%</li>
              <li>{result.scaleNote}</li>
            </ul>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
            <pre className="whitespace-pre-wrap rounded-lg border border-border/60 bg-white/70 px-3 py-2 font-mono text-[11px] leading-5 text-muted-foreground">
              {result.breakdownText}
            </pre>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            {incomplete
              ? EMPTY_RESULT_MESSAGE
              : 'Unable to calculate test grade.'}
          </p>
        )}
      </div>
    </div>
  );
}
