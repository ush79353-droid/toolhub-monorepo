'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatMoney } from './calculation';
import { GroceryForm } from './GroceryForm';
import { GroceryResults } from './GroceryResults';
import {
  createBlankInput,
  createEmptyInput,
  type GroceryFieldErrors,
  type GroceryInput,
  type GroceryResult,
} from './types';
import { evaluateGrocery } from './validation';

function inputsEqual(a: GroceryInput, b: GroceryInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function GroceryCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateGrocery(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<GroceryFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<GroceryResult | null>(
    () => initialEval.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: GroceryInput) => {
    const evaluation = evaluateGrocery(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateGrocery(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank = createBlankInput();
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
        'Grocery Calculator | Omega Calculators',
        '',
        result!.mode === 'budget' && result!.budget
          ? [
              `Household: ${result!.budget.householdSize}`,
              result!.budget.monthlyBudgetTarget != null
                ? `Target: ${formatMoney(result!.budget.monthlyBudgetTarget, result!.currency)}/mo`
                : '',
              result!.budget.monthlySpending != null
                ? `Spending: ${formatMoney(result!.budget.monthlySpending, result!.currency)}/mo`
                : '',
            ]
              .filter(Boolean)
              .join('\n')
          : result!.shopping
            ? `Cart total: ${formatMoney(result!.shopping.grandTotal, result!.currency)} (${result!.shopping.itemCount} items)`
            : '',
        result!.explanation,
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
            Grocery Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Food budget planner · shopping list costs
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GroceryForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <GroceryResults result={result} />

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
