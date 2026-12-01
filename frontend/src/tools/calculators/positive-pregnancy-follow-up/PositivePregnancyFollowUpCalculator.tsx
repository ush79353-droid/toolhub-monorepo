'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { BloodPregnancyHcgForm } from '../blood-pregnancy-hcg/BloodPregnancyHcgForm';
import { BloodPregnancyHcgResults } from '../blood-pregnancy-hcg/BloodPregnancyHcgResults';
import {
  createEmptyInput,
  inputsEqual,
  type PositivePregnancyFollowUpFieldErrors,
  type PositivePregnancyFollowUpInput,
  type PositivePregnancyFollowUpResult,
} from './types';
import { validatePositivePregnancyFollowUpInput } from './validation';

export function PositivePregnancyFollowUpCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState(initial);
  const [input, setInput] =
    React.useState<PositivePregnancyFollowUpInput>(initial);
  const [errors, setErrors] =
    React.useState<PositivePregnancyFollowUpFieldErrors>({});
  const [result, setResult] =
    React.useState<PositivePregnancyFollowUpResult | null>(
      () => validatePositivePregnancyFollowUpInput(initial).result,
    );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: PositivePregnancyFollowUpInput) => {
    const validation = validatePositivePregnancyFollowUpInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setBaseline(fresh);
    apply(fresh);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    apply(createEmptyInput());
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    metadata.title,
    '',
    'Educational follow-up after a positive pregnancy test on Omega Calculators.',
    'Dates are not included in this share for privacy.',
    '',
    pageUrl,
  ].join('\n');

  const handleCopy = async () => {
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Testing timetable
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Same educational natural/IVF timing widget as related pregnancy-test
            tools — does not confirm pregnancy.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BloodPregnancyHcgForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />
        <BloodPregnancyHcgResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Educational positive pregnancy test follow-up"
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
