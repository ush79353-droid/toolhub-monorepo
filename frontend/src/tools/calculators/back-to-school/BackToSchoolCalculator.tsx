'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { CATEGORY_LABELS } from './types';
import { formatMoney, fmt } from './calculation';
import { BackToSchoolForm } from './BackToSchoolForm';
import { BackToSchoolResults } from './BackToSchoolResults';
import {
  createBlankInput,
  createEmptyInput,
  type BackToSchoolFieldErrors,
  type BackToSchoolInput,
  type BackToSchoolResult,
} from './types';
import { validateBackToSchoolInputs } from './validation';

function inputsEqual(a: BackToSchoolInput, b: BackToSchoolInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function BackToSchoolCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateBackToSchoolInputs(initial);
  const [baseline, setBaseline] = React.useState<BackToSchoolInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<BackToSchoolInput>(() => initial);
  const [errors, setErrors] = React.useState<BackToSchoolFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<BackToSchoolResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: BackToSchoolInput) => {
    const validation = validateBackToSchoolInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateBackToSchoolInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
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
        'Back to School Calculator | Omega Calculators',
        '',
        `Planned budget: ${formatMoney(result!.plannedBudget, result!.currency)}`,
        `Total estimated cost: ${formatMoney(result!.totalCost, result!.currency)}`,
        `Remaining: ${formatMoney(result!.remainingBudget, result!.currency)}`,
        `Utilization: ${
          result!.utilizationPercent == null
            ? 'n/a'
            : `${fmt(result!.utilizationPercent, 1)}%`
        }`,
        `Students: ${result!.numberOfStudents} · per student ${formatMoney(result!.costPerStudent, result!.currency)}`,
        `Discount savings: ${formatMoney(result!.discountSavings, result!.currency)}`,
        '',
        ...Object.entries(result!.categoryTotals).map(
          ([k, v]) =>
            `${CATEGORY_LABELS[k as keyof typeof CATEGORY_LABELS]}: ${formatMoney(v, result!.currency)}`,
        ),
        '',
        result!.statusMessage,
        '',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ].join('\n')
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
            Back to School Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Budget · categories · savings
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BackToSchoolForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <BackToSchoolResults result={result} />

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
