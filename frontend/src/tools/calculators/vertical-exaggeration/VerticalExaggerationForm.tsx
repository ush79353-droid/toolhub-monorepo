'use client';

import { formatScaleFraction } from './calculation';
import {
  GUIDANCE_NOTE,
  type VerticalExaggerationFieldErrors,
  type VerticalExaggerationInput,
  type VerticalExaggerationResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: VerticalExaggerationInput;
  errors: VerticalExaggerationFieldErrors;
  result: VerticalExaggerationResult | null;
  onEdit: (patch: Partial<VerticalExaggerationInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function kindBadgeClass(kind: VerticalExaggerationResult['kind']): string {
  if (kind === 'exaggeration') return 'bg-amber-100 text-amber-950';
  if (kind === 'compression') return 'bg-sky-100 text-sky-950';
  return 'bg-emerald-100 text-emerald-950';
}

export function VerticalExaggerationForm({
  input,
  errors,
  result,
  onEdit,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Input scales as a fraction
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="ve-vs">
          Vertical scale
        </label>
        <input
          id="ve-vs"
          className={inputClass}
          value={input.verticalScale}
          onChange={(e) => onEdit({ verticalScale: e.target.value })}
          placeholder="1/200"
          spellCheck={false}
        />
        <FieldError message={errors.verticalScale} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="ve-hs">
          Horizontal scale
        </label>
        <input
          id="ve-hs"
          className={inputClass}
          value={input.horizontalScale}
          onChange={(e) => onEdit({ horizontalScale: e.target.value })}
          placeholder="1/4000"
          spellCheck={false}
        />
        <FieldError message={errors.horizontalScale} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="ve-out">
          Vertical exaggeration
        </label>
        <input
          id="ve-out"
          className={resultInputClass}
          readOnly
          value={result ? result.veLabel : ''}
        />
      </div>

      <label className="flex items-start gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="mt-1"
          checked={input.showScaleDetails}
          onChange={(e) => onEdit({ showScaleDetails: e.target.checked })}
        />
        <span>I want to see the vertical and horizontal scale</span>
      </label>

      {input.showScaleDetails && result ? (
        <div className="space-y-3 rounded-xl border border-border bg-white px-3 py-3 text-sm text-accent">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Vertical scale
            </p>
            <p className="mt-1">
              Entered: <span className="tabular-nums">{result.vertical.raw}</span>
            </p>
            <p>
              Normalized:{' '}
              <span className="tabular-nums">{result.vertical.value}</span> (
              {formatScaleFraction(result.vertical)})
            </p>
            <p className="text-xs text-muted-foreground">
              {result.vertical.numerator} / {result.vertical.denominator} ·{' '}
              {result.vertical.form}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Horizontal scale
            </p>
            <p className="mt-1">
              Entered:{' '}
              <span className="tabular-nums">{result.horizontal.raw}</span>
            </p>
            <p>
              Normalized:{' '}
              <span className="tabular-nums">{result.horizontal.value}</span> (
              {formatScaleFraction(result.horizontal)})
            </p>
            <p className="text-xs text-muted-foreground">
              {result.horizontal.numerator} / {result.horizontal.denominator} ·{' '}
              {result.horizontal.form}
            </p>
          </div>
        </div>
      ) : null}

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Result</h3>
        {result ? (
          <div className="mt-3 space-y-2 text-sm text-accent">
            <p className="text-2xl font-semibold tabular-nums">{result.veLabel}</p>
            <span
              className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${kindBadgeClass(result.kind)}`}
            >
              {result.kindLabel}
            </span>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.interpretation}
            </p>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter valid vertical and horizontal scales to compute VE.
          </p>
        )}
      </div>
    </div>
  );
}
