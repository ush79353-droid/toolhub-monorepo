'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { DiscretionaryIncomeForm } from './DiscretionaryIncomeForm';
import { DiscretionaryIncomeResults } from './DiscretionaryIncomeResults';
import {
  createDefaultInput,
  createEmptyInput,
  type DiscretionaryIncomeFieldErrors,
  type DiscretionaryIncomeInput,
  type DiscretionaryIncomeResult,
} from './types';
import { validateDiscretionaryIncomeInput } from './validation';

function inputsEqual(
  a: DiscretionaryIncomeInput,
  b: DiscretionaryIncomeInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function DiscretionaryIncomeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<DiscretionaryIncomeInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<DiscretionaryIncomeInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<DiscretionaryIncomeFieldErrors>(
    {}
  );
  const [result, setResult] = React.useState<DiscretionaryIncomeResult | null>(
    () => validateDiscretionaryIncomeInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: DiscretionaryIncomeInput) => {
    const validation = validateDiscretionaryIncomeInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateDiscretionaryIncomeInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        `Mode: ${result!.purpose}`,
        result!.formattedAnnualDi
          ? `Annual DI: ${result!.formattedAnnualDi}`
          : null,
        result!.formattedMonthlyDi
          ? `Monthly DI: ${result!.formattedMonthlyDi}`
          : null,
        result!.formattedBudgetingDi
          ? `Budgeting DI: ${result!.formattedBudgetingDi}`
          : null,
        result!.formattedEstimatedPayment
          ? `Est. payment: ${result!.formattedEstimatedPayment}`
          : null,
        '',
        result!.formulaBreakdown,
        '',
        result!.disclaimer,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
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
 Student-loan thresholds or personal budgeting; labeled separately.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DiscretionaryIncomeForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

        <DiscretionaryIncomeResults result={result} />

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
