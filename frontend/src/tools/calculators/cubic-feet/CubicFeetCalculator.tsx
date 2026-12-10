'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  calculateCubicFeet,
  calculateMissingDimension,
  formatResultSummary,
} from './calculation';
import {
  CubicFeetForm,
  draftToInput,
  emptyMissingDraft,
  inputToDraft,
  missingDraftToInput,
  type CubicFeetDraft,
  type MissingDraft,
} from './CubicFeetForm';
import { CubicFeetResults } from './CubicFeetResults';
import {
  DEFAULT_CUBIC_FEET_INPUT,
  EMPTY_CUBIC_FEET_INPUT,
  type CubicFeetFieldErrors,
  type CubicFeetResult,
  type MissingDimensionFieldErrors,
  type MissingDimensionResult,
} from './types';
import { validateCubicFeet, validateMissingDimension } from './validation';

export function CubicFeetCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<CubicFeetDraft>(() =>
    inputToDraft(DEFAULT_CUBIC_FEET_INPUT)
  );
  const [errors, setErrors] = React.useState<CubicFeetFieldErrors>({});
  const [result, setResult] = React.useState<CubicFeetResult | null>(() =>
    calculateCubicFeet(DEFAULT_CUBIC_FEET_INPUT)
  );
  const [missingDraft, setMissingDraft] = React.useState<MissingDraft>(() => emptyMissingDraft());
  const [missingErrors, setMissingErrors] = React.useState<MissingDimensionFieldErrors>({});
  const [missingResult, setMissingResult] = React.useState<MissingDimensionResult | null>(null);

  const evaluate = React.useCallback((next: CubicFeetDraft) => {
    const accordionOnly =
      next.length === draft.length &&
      next.width === draft.width &&
      next.height === draft.height &&
      next.lengthUnit === draft.lengthUnit &&
      next.widthUnit === draft.widthUnit &&
      next.heightUnit === draft.heightUnit &&
      (next.moreOpen !== draft.moreOpen || next.missingOpen !== draft.missingOpen);

    if (accordionOnly) {
      setDraft(next);
      return;
    }

    const parsed = draftToInput(next);
    const validation = validateCubicFeet(parsed);
    setErrors(validation.errors);
    if (!validation.isValid) {
      setResult(null);
      setDraft(next);
      return;
    }
    setResult(calculateCubicFeet(parsed));
    setDraft(next);
  }, [draft]);

  const evaluateMissing = React.useCallback((next: MissingDraft) => {
    setMissingDraft(next);
    const parsed = missingDraftToInput(next);
    const validation = validateMissingDimension(parsed);
    setMissingErrors(validation.errors);
    if (!validation.isValid) {
      setMissingResult(null);
      return;
    }
    setMissingResult(calculateMissingDimension(parsed));
  }, []);

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null
      ? formatResultSummary(metadata.title, result, pageUrl)
      : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Volume = length × width × height
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <CubicFeetForm
          draft={draft}
          errors={errors}
          volumeCubicFeet={result?.cubicFeet ?? null}
          otherUnits={result?.otherUnits ?? null}
          missingDraft={missingDraft}
          missingErrors={missingErrors}
          missingResult={missingResult}
          onDraftChange={evaluate}
          onMissingChange={evaluateMissing}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
            if (draft.missingOpen) evaluateMissing(missingDraft);
          }}
          onReset={() => {
            setDraft(inputToDraft(EMPTY_CUBIC_FEET_INPUT));
            setErrors({});
            setResult(null);
            setMissingDraft(emptyMissingDraft());
            setMissingErrors({});
            setMissingResult(null);
          }}
        />
        <CubicFeetResults
          result={result}
          invalid={Object.keys(errors).length > 0}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          onReload={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          onClear={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          clearDisabled={false}
        />
      </div>
    </section>
  );
}