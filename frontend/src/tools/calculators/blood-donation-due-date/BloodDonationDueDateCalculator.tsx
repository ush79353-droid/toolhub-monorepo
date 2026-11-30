'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { BloodDonationDueDateForm } from './BloodDonationDueDateForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type BloodDonationDueDateFieldErrors,
  type BloodDonationDueDateInput,
  type BloodDonationDueDateResult,
} from './types';
import { validateBloodDonationDueDateInput } from './validation';

export function BloodDonationDueDateCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<BloodDonationDueDateInput>(
    () => initial
  );
  const [input, setInput] = React.useState<BloodDonationDueDateInput>(
    () => initial
  );
  const [errors, setErrors] = React.useState<BloodDonationDueDateFieldErrors>(
    {}
  );
  const [result, setResult] =
    React.useState<BloodDonationDueDateResult | null>(() =>
      validateBloodDonationDueDateInput(initial).result
    );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: BloodDonationDueDateInput) => {
    const validation = validateBloodDonationDueDateInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateBloodDonationDueDateInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : '/tools/' + metadata.slug;

  // Privacy: share public page URL only — do not include entered donation dates.
  const summary = result
    ? [
        metadata.title,
        '',
        'Earliest next whole-blood donation date (educational estimate).',
        'Entered donation dates are not included in this share.',
        result.scopeNote,
        '',
        'Omega Calculators',
        pageUrl,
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
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Estimate the earliest next whole-blood donation date.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BloodDonationDueDateForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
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
