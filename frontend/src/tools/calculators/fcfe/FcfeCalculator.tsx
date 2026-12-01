'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { FcfeForm } from './FcfeForm';
import { FcfeResults } from './FcfeResults';
import {
  FCFE_METHOD_OPTIONS,
  createDefaultInput,
  type FcfeFieldErrors,
  type FcfeInput,
  type FcfeResult,
} from './types';
import { validateFcfeInput } from './validation';

function inputsEqual(a: FcfeInput, b: FcfeInput): boolean {
  return (
    a.method === b.method &&
    a.netIncome === b.netIncome &&
    a.ebitda === b.ebitda &&
    a.ebit === b.ebit &&
    a.operatingCashFlow === b.operatingCashFlow &&
    a.freeCashFlowToFirm === b.freeCashFlowToFirm &&
    a.interestExpense === b.interestExpense &&
    a.effectiveTaxRate === b.effectiveTaxRate &&
    a.beginningTotalDebt === b.beginningTotalDebt &&
    a.endingTotalDebt === b.endingTotalDebt &&
    a.netBorrowingSource === b.netBorrowingSource &&
    a.directNetBorrowing === b.directNetBorrowing &&
    a.depreciationAmortization === b.depreciationAmortization &&
    a.fixedCapitalInvestment === b.fixedCapitalInvestment &&
    a.workingCapitalInvestment === b.workingCapitalInvestment &&
    a.currency === b.currency
  );
}

export function FcfeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<FcfeInput>(() => defaults);
  const [input, setInput] = React.useState<FcfeInput>(() => defaults);
  const [errors, setErrors] = React.useState<FcfeFieldErrors>({});
  const [result, setResult] = React.useState<FcfeResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: FcfeInput) => {
    const validation = validateFcfeInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateFcfeInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const methodLabel =
    FCFE_METHOD_OPTIONS.find((m) => m.value === input.method)?.label ??
    input.method;
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Method: ${methodLabel}`,
        `Net borrowing: ${symbol}${result.formattedNetBorrowing}`,
        result.formattedCalculatedNetIncome
          ? `NI: ${symbol}${result.formattedCalculatedNetIncome}`
          : null,
        `FCFE: ${symbol}${result.formattedFreeCashFlowToEquity}`,
      ]
        .filter(Boolean)
        .join('\n')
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
            Free cash flow to equity from net income, EBIT, EBITDA, CFO, or FCFF.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FcfeForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <FcfeResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
