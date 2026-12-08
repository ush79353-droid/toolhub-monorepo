'use client';

import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  SCORE_TOOLTIP,
  type PteScoreFieldErrors,
  type PteScoreInput,
  type PteScoreResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const headingClass = 'mb-3 text-sm font-semibold text-accent';

interface Props {
  input: PteScoreInput;
  errors: PteScoreFieldErrors;
  result: PteScoreResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<PteScoreInput>) => void;
}

function FieldError({
  message,
  id,
}: {
  message?: string;
  id?: string;
}) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function PteScoreForm({
  input,
  errors,
  result,
  incomplete,
  onEdit,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="pte-score">
            PTE score
            <InfoTooltip content={SCORE_TOOLTIP} />
          </label>
          <input
            id="pte-score"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.score}
            placeholder="e.g. 65"
            aria-invalid={Boolean(errors.score)}
            aria-describedby={errors.score ? 'pte-score-error' : undefined}
            onChange={(e) => onEdit({ score: e.target.value })}
          />
          <FieldError id="pte-score-error" message={errors.score} />
        </div>
      </div>

      <div className={outClass}>
        <h3 className={headingClass}>Your PTE Score</h3>
        {result ? (
          <div className="space-y-3 text-sm text-accent">
            <p className="text-3xl font-semibold tabular-nums">
              {result.scoreDisplay}
              <span className="text-lg font-medium text-muted-foreground">
                {' '}
                / 90
              </span>
            </p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>Proficiency: {result.proficiencyLabel}</li>
              <li>CEFR level: {result.cefrLevel}</li>
              <li>IELTS Academic: {result.ieltsDisplay}</li>
              <li>TOEFL iBT: {result.toeflDisplay}</li>
              <li>Score range: {result.bandRangeLabel}</li>
            </ul>
            <p className="text-xs text-muted-foreground">
              {result.interpretation}
            </p>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
            <pre className="whitespace-pre-wrap rounded-lg border border-border/60 bg-white/70 px-3 py-2 font-mono text-[11px] leading-5 text-muted-foreground">
              {result.breakdownText}
            </pre>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            {incomplete
              ? EMPTY_RESULT_MESSAGE
              : 'Unable to interpret this PTE score.'}
          </p>
        )}
      </div>
    </div>
  );
}
