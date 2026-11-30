'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { shareUrineHomePregnancyTestText } from './calculation';
import {
  createEmptyInput,
  type UrineHomePregnancyTestFieldErrors,
  type UrineHomePregnancyTestInput,
  type UrineHomePregnancyTestResult,
} from './types';
import { validateUrineHomePregnancyTestInput } from './validation';
import { UrineHomePregnancyTestForm } from './UrineHomePregnancyTestForm';
import { UrineHomePregnancyTestResults } from './UrineHomePregnancyTestResults';

function inputsEqual(
  a: UrineHomePregnancyTestInput,
  b: UrineHomePregnancyTestInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function UrineHomePregnancyTestCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState(initial);
  const [input, setInput] = React.useState(initial);
  const [errors, setErrors] =
    React.useState<UrineHomePregnancyTestFieldErrors>({});
  const [result, setResult] =
    React.useState<UrineHomePregnancyTestResult | null>(
      () => validateUrineHomePregnancyTestInput(initial).result,
    );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: UrineHomePregnancyTestInput) => {
    const validation = validateUrineHomePregnancyTestInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateUrineHomePregnancyTestInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateUrineHomePregnancyTestInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;
  const summary = shareUrineHomePregnancyTestText(pageUrl);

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
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Educational urine home-test timing — not a result interpreter.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <UrineHomePregnancyTestForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />
        <UrineHomePregnancyTestResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Urine Home Pregnancy Test | Omega Calculators"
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
