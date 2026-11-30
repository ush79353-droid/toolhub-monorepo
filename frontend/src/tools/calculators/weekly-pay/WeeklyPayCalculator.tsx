'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { moneyAmountToInputString } from '@/tools/shared/money-value';
import { shareResultText } from './calculation';
import {
  createDefaultInput,
  createHourlyExampleInput,
  createMonthlyExampleInput,
  type WeeklyPayFieldErrors,
  type WeeklyPayInput,
  type WeeklyPayResult,
} from './types';
import { validateWeeklyPayInput } from './validation';
import { WeeklyPayForm } from './WeeklyPayForm';

function syncDerivedFields(input: WeeklyPayInput, result: WeeklyPayResult): WeeklyPayInput {
  const next: WeeklyPayInput = {
    ...input,
    hoursPerDay: moneyAmountToInputString(result.hoursPerDay),
    daysPerWeek: moneyAmountToInputString(result.daysPerWeek),
    hoursPerWeek: moneyAmountToInputString(result.hoursPerWeek),
    paidWeeksPerYear: moneyAmountToInputString(result.paidWeeksPerYear),
    unpaidWeeksOff: moneyAmountToInputString(result.unpaidWeeksOff),
  };
  if (input.source !== 'hourly') next.hourly = moneyAmountToInputString(result.hourly);
  if (input.source !== 'daily') next.daily = moneyAmountToInputString(result.daily);
  if (input.source !== 'weekly') next.weekly = moneyAmountToInputString(result.weekly);
  if (input.source !== 'monthly') next.monthly = moneyAmountToInputString(result.monthly);
  if (input.source !== 'annual') next.annual = moneyAmountToInputString(result.annual);
  return next;
}

export function WeeklyPayCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [input, setInput] = React.useState<WeeklyPayInput>(() => defaults);
  const [errors, setErrors] = React.useState<WeeklyPayFieldErrors>({});
  const [result, setResult] = React.useState<WeeklyPayResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: WeeklyPayInput) => {
    const validation = validateWeeklyPayInput(next);
    setErrors(validation.errors);
    if (validation.isValid && validation.result) {
      setInput(syncDerivedFields(next, validation.result));
      setResult(validation.result);
    } else {
      setInput(next);
      setResult(null);
    }
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === input.currency) return;
    apply({ ...input, currency });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleClear = () => {
    setInput({
      ...input,
      hourly: '',
      daily: '',
      weekly: '',
      monthly: '',
      annual: '',
      source: 'hourly',
    });
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const summary = result ? shareResultText(result) : '';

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
            Gross weekly pay · {CURRENCY_DENOMINATION_NOTE}
          </p>
        </div>
        {headerActions ? <div className="flex items-center gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <WeeklyPayForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
          onLoadHourlyExample={() => apply(createHourlyExampleInput())}
          onLoadMonthlyExample={() => apply(createMonthlyExampleInput())}
          onClear={handleClear}
          onReset={handleReset}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
