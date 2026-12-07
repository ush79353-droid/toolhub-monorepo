'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { ElevationGradeForm } from './ElevationGradeForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type ElevationGradeFieldErrors,
  type ElevationGradeInput,
  type ElevationGradeResult,
} from './types';
import {
  validateElevationGradeInput,
  type ElevationGradeEditedField,
} from './validation';

function syncFromResult(result: ElevationGradeResult): ElevationGradeInput {
  return {
    riseM: String(result.riseM),
    runM: String(result.runM),
    grade: String(result.grade),
    gradePercent: String(result.gradePercent),
    angleDeg: String(result.angleDeg),
  };
}

export function ElevationGradeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateElevationGradeInput(defaults, 'riseM');
  const [baseline, setBaseline] = React.useState(() => defaults);
  const [input, setInput] = React.useState(() =>
    initial.result ? syncFromResult(initial.result) : defaults,
  );
  const [errors, setErrors] = React.useState<ElevationGradeFieldErrors>(
    () => initial.errors,
  );
  const [result, setResult] = React.useState<ElevationGradeResult | null>(
    () => initial.result,
  );

  const apply = (
    next: ElevationGradeInput,
    edited: ElevationGradeEditedField,
  ) => {
    const validation = validateElevationGradeInput(next, edited);
    setErrors(validation.errors);
    setResult(validation.result);
    if (validation.result) {
      setInput(syncFromResult(validation.result));
    } else {
      setInput(next);
    }
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setBaseline(fresh);
    apply(fresh, 'riseM');
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        result.interpretation,
        result.disclaimer,
        pageUrl,
      ].join('\n')
    : [`${metadata.title} | Omega Calculators`, pageUrl].join('\n');

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Elevation grade, percent, angle, and 1-in-N ratio.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ElevationGradeForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
