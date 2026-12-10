'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { shareAverageText, shareCashFlowText } from './calculation';
import {
  createAverageExampleInput,
  createCashFlowExampleInput,
  createDefaultAverageInput,
  createDefaultCashFlowInput,
  type AverageFieldErrors,
  type AverageSectionInput,
  type AverageSectionResult,
  type CashFlowFieldErrors,
  type CashFlowSectionInput,
  type CashFlowSectionResult,
} from './types';
import { validateAverageSection, validateCashFlowSection } from './validation';
import { AverageReturnForm } from './AverageReturnForm';

export function AverageReturnCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [cashFlow, setCashFlow] = React.useState<CashFlowSectionInput>(() =>
    createDefaultCashFlowInput(),
  );
  const [cashFlowErrors, setCashFlowErrors] = React.useState<CashFlowFieldErrors>({});
  const [cashFlowResult, setCashFlowResult] =
    React.useState<CashFlowSectionResult | null>(null);

  const [average, setAverage] = React.useState<AverageSectionInput>(() =>
    createDefaultAverageInput(),
  );
  const [averageErrors, setAverageErrors] = React.useState<AverageFieldErrors>({});
  const [averageResult, setAverageResult] =
    React.useState<AverageSectionResult | null>(null);

  const [shareSource, setShareSource] = React.useState<'cash' | 'average'>('cash');

  const handleCalculateCashFlow = () => {
    const validation = validateCashFlowSection(cashFlow);
    setCashFlowErrors(validation.errors);
    setCashFlowResult(validation.isValid ? validation.result : null);
    if (validation.isValid) setShareSource('cash');
  };

  const handleClearCashFlow = () => {
    setCashFlow({
      ...createDefaultCashFlowInput(),
      currency: cashFlow.currency,
    });
    setCashFlowErrors({});
    setCashFlowResult(null);
  };

  const handleCalculateAverage = () => {
    const validation = validateAverageSection(average);
    setAverageErrors(validation.errors);
    setAverageResult(validation.isValid ? validation.result : null);
    if (validation.isValid) setShareSource('average');
  };

  const handleClearAverage = () => {
    setAverage(createDefaultAverageInput());
    setAverageErrors({});
    setAverageResult(null);
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    setCashFlow({ ...cashFlow, currency });
    if (cashFlowResult) {
      const validation = validateCashFlowSection({ ...cashFlow, currency });
      setCashFlowResult(validation.isValid ? validation.result : cashFlowResult);
    }
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;

  const summary =
    shareSource === 'cash' && cashFlowResult
      ? shareCashFlowText(cashFlowResult, pageUrl, cashFlow)
      : shareSource === 'average' && averageResult
        ? shareAverageText(averageResult, average, pageUrl)
        : cashFlowResult
          ? shareCashFlowText(cashFlowResult, pageUrl, cashFlow)
          : averageResult
            ? shareAverageText(averageResult, average, pageUrl)
            : '';

  const handleReload = () => {
    const currency = cashFlow.currency;
    setCashFlow({ ...createDefaultCashFlowInput(), currency });
    setCashFlowErrors({});
    setCashFlowResult(null);
    setAverage(createDefaultAverageInput());
    setAverageErrors({});
    setAverageResult(null);
    setShareSource('cash');
  };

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
            Cash-flow XIRR · average & cumulative period returns
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <AverageReturnForm
          cashFlow={cashFlow}
          cashFlowErrors={cashFlowErrors}
          cashFlowResult={cashFlowResult}
          average={average}
          averageErrors={averageErrors}
          averageResult={averageResult}
          onCashFlowChange={(next) => {
            setCashFlow(next);
            setCashFlowResult(null);
          }}
          onAverageChange={(next) => {
            setAverage(next);
            setAverageResult(null);
          }}
          onCurrencyChange={handleCurrencyChange}
          onCalculateCashFlow={handleCalculateCashFlow}
          onClearCashFlow={handleClearCashFlow}
          onCalculateAverage={handleCalculateAverage}
          onClearAverage={handleClearAverage}
          onLoadCashFlowExample={() => {
            const next = createCashFlowExampleInput();
            setCashFlow(next);
            const validation = validateCashFlowSection(next);
            setCashFlowErrors(validation.errors);
            setCashFlowResult(validation.isValid ? validation.result : null);
            setShareSource('cash');
          }}
          onLoadAverageExample={() => {
            const next = createAverageExampleInput();
            setAverage(next);
            const validation = validateAverageSection(next);
            setAverageErrors(validation.errors);
            setAverageResult(validation.isValid ? validation.result : null);
            setShareSource('average');
          }}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={handleReload}
          onClear={handleReload}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
