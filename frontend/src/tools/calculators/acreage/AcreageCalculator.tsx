'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import { AcreageForm, draftToInput, inputToDraft, type AcreageDraft } from './AcreageForm';
import { AcreageResults } from './AcreageResults';
import { calculateAcreage, formatResultSummary } from './calculation';
import {
  DEFAULT_ACREAGE_INPUT,
  type AcreageFieldErrors,
  type AcreageResult,
} from './types';
import { validateAcreage } from './validation';

export function AcreageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<AcreageDraft>(() => inputToDraft(DEFAULT_ACREAGE_INPUT));
  const [errors, setErrors] = React.useState<AcreageFieldErrors>({});
  const [result, setResult] = React.useState<AcreageResult | null>(() =>
    calculateAcreage(DEFAULT_ACREAGE_INPUT)
  );

  const evaluate = React.useCallback((next: AcreageDraft) => {
    const parsed = draftToInput(next);
    const validation = validateAcreage(parsed);
    setErrors(validation.errors);
    setResult(validation.isValid ? calculateAcreage(parsed) : null);
  }, []);

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result ? formatResultSummary(metadata.title, result, pageUrl) : '';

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
          <p className="text-xs font-normal text-muted-foreground">Rectangular land area</p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {headerActions}
          <div className="w-[148px] shrink-0 sm:w-[160px]">
            <label htmlFor="acreage-currency" className="sr-only">
              Display currency
            </label>
            <CurrencySelect
              id="acreage-currency"
              aria-label="Display currency"
              value={draft.currency}
              onChange={(currency) => {
                const next = { ...draft, currency };
                setDraft(next);
                evaluate(next);
              }}
            />
          </div>
        </div>
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <AcreageForm
          draft={draft}
          errors={errors}
          onDraftChange={(next) => {
            setDraft(next);
            evaluate(next);
          }}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={() => {
            const fresh = inputToDraft(DEFAULT_ACREAGE_INPUT);
            setDraft(fresh);
            setErrors({});
            setResult(calculateAcreage(DEFAULT_ACREAGE_INPUT));
          }}
        />
        <AcreageResults result={result} invalid={Object.keys(errors).length > 0} />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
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