'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { BloodPregnancyHcgForm } from './BloodPregnancyHcgForm';
import { BloodPregnancyHcgResults } from './BloodPregnancyHcgResults';
import {
  createEmptyInput,
  type BloodPregnancyHcgFieldErrors,
  type BloodPregnancyHcgInput,
  type BloodPregnancyHcgResult,
} from './types';
import { validateBloodPregnancyHcgInput } from './validation';

function inputsEqual(a: BloodPregnancyHcgInput, b: BloodPregnancyHcgInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function BloodPregnancyHcgCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState(initial);
  const [input, setInput] = React.useState(initial);
  const [errors, setErrors] = React.useState<BloodPregnancyHcgFieldErrors>({});
  const [result, setResult] = React.useState<BloodPregnancyHcgResult | null>(
    () => validateBloodPregnancyHcgInput(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: BloodPregnancyHcgInput) => {
    const validation = validateBloodPregnancyHcgInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateBloodPregnancyHcgInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateBloodPregnancyHcgInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;
  const shareText = [
    'Blood Pregnancy Test: What Do HCG Results Mean? — Omega Calculators',
    'Educational test-timing reference (not medical advice).',
    pageUrl,
  ].join('\n');

  const handleCopy = async () => {
    if (await copyTextToClipboard(shareText)) {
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
            Test timing · educational hCG context · no FX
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
          shareText="Educational pregnancy-test timing — Omega Calculators"
          copyText={pageUrl}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
