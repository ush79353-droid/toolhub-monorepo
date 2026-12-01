'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { ARTICLE_THESIS } from './content';
import {
  createEmptyInput,
  type PositivePregnancyTestAt3WeeksFieldErrors,
  type PositivePregnancyTestAt3WeeksInput,
  type PositivePregnancyTestAt3WeeksResult,
} from './types';
import { validatePositivePregnancyTestAt3WeeksInput } from './validation';
import { PositivePregnancyTestAt3WeeksForm } from './PositivePregnancyTestAt3WeeksForm';
import { PositivePregnancyTestAt3WeeksResults } from './PositivePregnancyTestAt3WeeksResults';

function sharePositivePregnancyTestAt3WeeksText(pageUrl: string): string {
  return [
    'Positive Pregnancy Test at 3 Weeks Pregnant: Possible or Not? | Omega Calculators',
    '',
    'Educational pregnancy-test timing (natural or IVF). Not a diagnosis.',
    pageUrl,
  ].join('\n');
}

function inputsEqual(
  a: PositivePregnancyTestAt3WeeksInput,
  b: PositivePregnancyTestAt3WeeksInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function PositivePregnancyTestAt3WeeksCalculator({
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
    React.useState<PositivePregnancyTestAt3WeeksFieldErrors>({});
  const [result, setResult] =
    React.useState<PositivePregnancyTestAt3WeeksResult | null>(
      () => validatePositivePregnancyTestAt3WeeksInput(initial).result,
    );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: PositivePregnancyTestAt3WeeksInput) => {
    const validation = validatePositivePregnancyTestAt3WeeksInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validatePositivePregnancyTestAt3WeeksInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validatePositivePregnancyTestAt3WeeksInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;
  const summary = sharePositivePregnancyTestAt3WeeksText(pageUrl);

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
            Educational timing — not a yes/no pregnancy verdict.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-accent">
          {ARTICLE_THESIS}
        </p>
        <PositivePregnancyTestAt3WeeksForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />
        <PositivePregnancyTestAt3WeeksResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Positive Pregnancy Test at 3 Weeks | Omega Calculators"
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

export default PositivePregnancyTestAt3WeeksCalculator;
