'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { PregnancyWeightGainForm } from '../pregnancy-weight-gain/PregnancyWeightGainForm';
import {
  ARTICLE_THESIS,
  shareIsBmiPregnancyWeightIndicatorText,
} from './calculation';
import {
  createEmptyInput,
  inputsEqual,
  type PregnancyWeightGainFieldErrors,
  type PregnancyWeightGainInput,
  type PregnancyWeightGainResult,
} from './types';
import { validatePregnancyWeightGainInput } from './validation';

export function IsBmiPregnancyWeightIndicatorCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<PregnancyWeightGainInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<PregnancyWeightGainInput>(
    () => initial,
  );
  const [errors, setErrors] = React.useState<PregnancyWeightGainFieldErrors>(
    {},
  );
  const [result, setResult] =
    React.useState<PregnancyWeightGainResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: PregnancyWeightGainInput) => {
    const validation = validatePregnancyWeightGainInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = shareIsBmiPregnancyWeightIndicatorText(pageUrl);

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
            Pre-pregnancy BMI selects IOM gain bands — it does not measure
            gestational gain.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-accent">
          {ARTICLE_THESIS}{' '}
          <span className="text-muted-foreground">
            Ranges match the Pregnancy Weight Gain Calculator (IOM / CDC).
          </span>
        </p>

        <PregnancyWeightGainForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

        {result?.unavailableMessage ? (
          <p
            className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950"
            role="status"
          >
            {result.unavailableMessage}
          </p>
        ) : null}

        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.sourceLabel} {result.disclaimer}
          </p>
        ) : null}

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Is BMI a Weight Gain Indicator in Pregnancy? | Omega Calculators"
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
