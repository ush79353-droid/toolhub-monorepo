'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { fmt } from './calculation';
import { MilesToDollarsForm } from './MilesToDollarsForm';
import { MilesToDollarsResults } from './MilesToDollarsResults';
import {
  createEmptyInput,
  type MilesToDollarsFieldErrors,
  type MilesToDollarsInput,
  type MilesToDollarsResult,
} from './types';
import { validateMilesToDollarsInputs } from './validation';

function inputsEqual(a: MilesToDollarsInput, b: MilesToDollarsInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function MilesToDollarsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateMilesToDollarsInputs(initial);
  const [baseline, setBaseline] = React.useState<MilesToDollarsInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<MilesToDollarsInput>(() => initial);
  const [errors, setErrors] = React.useState<MilesToDollarsFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<MilesToDollarsResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: MilesToDollarsInput) => {
    const validation = validateMilesToDollarsInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateMilesToDollarsInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: MilesToDollarsInput = {
      ...createEmptyInput(),
      valuePerMile: '',
      milesRequired: '',
      additionalFees: '',
      cashTicketPrice: '',
      convertMiles: '',
      optionBMiles: '',
      optionBFees: '',
      optionBCash: '',
      targetDollars: '',
      showConvert: false,
      showCompare: false,
      showTarget: false,
    };
    setInput(blank);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        'Miles to Dollars Calculator | Omega Calculators',
        '',
        `My estimated award-equivalent cost is ${formatCurrencyValue(result!.awardEquivalentCost, 'USD')} for ${result!.airlineLabel}, based on ${fmt(result!.valuePerMileCents)}¢ per mile, calculated using Omega Calculators.`,
        `Estimated economic savings: ${formatCurrencyValue(result!.priceDifference, 'USD')}${
          result!.savingsPercentage != null
            ? ` (${fmt(result!.savingsPercentage)}%)`
            : ''
        }.`,
        result!.actualRedemptionCentsPerMile != null
          ? `Actual redemption value: ${fmt(result!.actualRedemptionCentsPerMile)}¢/mi.`
          : '',
        '',
        ...result!.formulaSteps,
        '',
        result!.interpretation,
        '',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  const handleCopy = async () => {
    if (!summary) return;
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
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
          <h2 className="text-[15px] font-semibold text-accent">
            Miles to Dollars
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Airline miles · award vs cash · ¢/mi
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MilesToDollarsForm input={input} errors={errors} onChange={commit} />
        <MilesToDollarsResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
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
