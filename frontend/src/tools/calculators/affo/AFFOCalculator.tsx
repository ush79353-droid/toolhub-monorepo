'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import { AFFOForm, draftToInput, inputToDraft, type AffoDraft } from './AFFOForm';
import { AFFOResults } from './AFFOResults';
import { calculateAffo, formatResultSummary } from './calculation';
import { DEFAULT_AFFO_INPUT, type AffoFieldErrors, type AffoResult } from './types';
import { validateAffo } from './validation';

export function AFFOCalculator({ metadata, className = '', presentation = 'default', headerActions }: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<AffoDraft>(() => inputToDraft(DEFAULT_AFFO_INPUT));
  const [errors, setErrors] = React.useState<AffoFieldErrors>({});
  const [result, setResult] = React.useState<AffoResult | null>(() => calculateAffo(DEFAULT_AFFO_INPUT));

  const evaluate = React.useCallback((next: AffoDraft) => {
    const parsed = draftToInput(next);
    const validation = validateAffo(parsed);
    setErrors(validation.errors);
    setResult(validation.isValid ? calculateAffo(parsed) : null);
  }, []);

  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : `/tools/${metadata.slug}`;
  const summary = result
    ? formatResultSummary(metadata.title, draftToInput(draft), result, pageUrl)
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
          <p className="text-xs font-normal text-muted-foreground">Simplified FFO and AFFO</p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {headerActions}
          <div className="w-[148px] shrink-0 sm:w-[160px]">
            <label htmlFor="affo-currency" className="sr-only">
              Display currency
            </label>
            <CurrencySelect
              id="affo-currency"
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
        <AFFOForm
          draft={draft}
          errors={errors}
          result={result}
          onDraftChange={(next) => {
            setDraft(next);
            evaluate(next);
          }}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={() => {
            const fresh = inputToDraft(DEFAULT_AFFO_INPUT);
            setDraft(fresh);
            setErrors({});
            setResult(calculateAffo(DEFAULT_AFFO_INPUT));
          }}
        />
        <AFFOResults result={result} invalid={Object.keys(errors).length > 0} />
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