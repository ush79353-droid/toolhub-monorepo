'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { AmortizationTable } from './AmortizationTable';
import {
  AutoLoanForm,
  draftToInput,
  inputToDraft,
  type AutoLoanDraft,
} from './AutoLoanForm';
import { AutoLoanResults } from './AutoLoanResults';
import { buildResultsSummaryText, calculateAutoLoan } from './calculation';
import {
  createDefaultAutoLoanInput,
  getTodayIsoDate,
  type AutoLoanFieldErrors,
  type AutoLoanResult,
} from './types';
import { validateAutoLoanInput } from './validation';

const INITIAL_START_DATE = '2026-11-11';

export function AutoLoanCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<AutoLoanDraft>(() =>
    inputToDraft(createDefaultAutoLoanInput(INITIAL_START_DATE))
  );
  const [errors, setErrors] = React.useState<AutoLoanFieldErrors>({});
  const [result, setResult] = React.useState<AutoLoanResult | null>(() =>
    calculateAutoLoan(createDefaultAutoLoanInput(INITIAL_START_DATE))
  );
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    const today = getTodayIsoDate();
    if (today === INITIAL_START_DATE) return;
    setDraft((current) => {
      if (current.startDate !== INITIAL_START_DATE) return current;
      const next = { ...current, startDate: today };
      const parsed = draftToInput(next);
      if (validateAutoLoanInput(parsed).isValid) {
        setResult(calculateAutoLoan(parsed));
      }
      return next;
    });
  }, []);

  const evaluateDraft = React.useCallback((nextDraft: AutoLoanDraft) => {
    const parsed = draftToInput(nextDraft);
    const validation = validateAutoLoanInput(parsed);
    setErrors(validation.errors);
    if (validation.isValid) {
      setResult(calculateAutoLoan(parsed));
    }
  }, []);

  const handleDraftChange = (nextDraft: AutoLoanDraft) => {
    setDraft(nextDraft);
    evaluateDraft(nextDraft);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    evaluateDraft(draft);
  };

  const handleReset = () => {
    const fresh = createDefaultAutoLoanInput(getTodayIsoDate());
    const freshDraft = inputToDraft(fresh);
    setDraft(freshDraft);
    setErrors({});
    setResult(calculateAutoLoan(fresh));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!result) return;
    const summary = buildResultsSummaryText(draftToInput(draft), result);
    const ok = await copyTextToClipboard(summary);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      {/* Compact Calculator Header + Currency Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">Formatting currency only</p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          {headerActions}
          <div className="w-[148px] shrink-0 sm:w-[160px]">
            <label htmlFor="auto-loan-currency" className="sr-only">
              Display Currency
            </label>
            <CurrencySelect
              id="auto-loan-currency"
              aria-label="Display currency"
              value={draft.currency}
              onChange={(currency) => handleDraftChange({ ...draft, currency })}
            />
          </div>
        </div>
      </div>

      {/* Compact Vertical Flow: Inputs -> Results -> Chart & Breakdown -> Amortization Access */}
      <div className="space-y-4 p-4 sm:p-5">
        <AutoLoanForm
          draft={draft}
          errors={errors}
          onDraftChange={handleDraftChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />

        <AutoLoanResults
          result={result}
          hasErrors={hasErrors}
          onCopy={handleCopy}
          copied={copied}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={
            typeof window !== 'undefined'
              ? window.location.href
              : '/tools/' + metadata.slug
          }
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={
            result
              ? buildResultsSummaryText(draftToInput(draft), result)
              : typeof window !== 'undefined'
                ? window.location.href
                : '/tools/' + metadata.slug
          }
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />

        {result && !hasErrors && <AmortizationTable result={result} />}
      </div>
    </section>
  );
}
