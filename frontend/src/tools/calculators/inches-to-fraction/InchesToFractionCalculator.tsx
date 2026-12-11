'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { calculateInchesToFraction, formatResultSummary } from './calculation';
import {
  InchesToFractionForm,
  defaultDraft,
  type InchesToFractionDraft,
} from './InchesToFractionForm';
import { InchesToFractionResults } from './InchesToFractionResults';
import {
  DEFAULT_INCHES_TO_FRACTION_INPUT,
  type InchesToFractionFieldErrors,
  type InchesToFractionResult,
} from './types';
import { validateInchesToFraction } from './validation';

export function InchesToFractionCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<InchesToFractionDraft>(() => defaultDraft('1.375'));
  const [errors, setErrors] = React.useState<InchesToFractionFieldErrors>({});
  const [result, setResult] = React.useState<InchesToFractionResult | null>(() =>
    calculateInchesToFraction(DEFAULT_INCHES_TO_FRACTION_INPUT)
  );

  const evaluate = React.useCallback((next: InchesToFractionDraft) => {
    const validation = validateInchesToFraction(next.distance);
    setErrors(validation.errors);
    setDraft(next);
    if (!validation.isValid || validation.parsedInches === null) {
      setResult(null);
      return;
    }
    setResult(
      calculateInchesToFraction({
        inches: validation.parsedInches,
        precision: next.precision,
      })
    );
  }, []);

  const invalid = Object.keys(errors).length > 0;
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    invalid || !result ? '' : formatResultSummary(metadata.title, result, pageUrl);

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
            Decimal ↔ fraction · default 1/16&quot;
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <InchesToFractionForm
          draft={draft}
          errors={errors}
          otherUnits={result?.otherUnits ?? null}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={() => {
            setDraft(defaultDraft(''));
            setErrors({});
            setResult(null);
          }}
        />
        <InchesToFractionResults result={result} invalid={invalid} />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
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