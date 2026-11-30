'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { FourTScoreForm } from './FourTScoreForm';
import {
  createEmptyInput,
  createExampleInput,
  inputsEqual,
  type FourTScoreFieldErrors,
  type FourTScoreInput,
  type FourTScoreResult,
} from './types';
import { validateFourTScoreInput } from './validation';

/** Canonical public slug (registration handled elsewhere). */
const EXPECTED_SLUG = '4t-score-calculator-hit';

export function FourTScoreCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<FourTScoreInput>(() => initial);
  const [input, setInput] = React.useState<FourTScoreInput>(() => initial);
  const [errors, setErrors] = React.useState<FourTScoreFieldErrors>({});
  const [result, setResult] = React.useState<FourTScoreResult | null>(() =>
    validateFourTScoreInput(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: FourTScoreInput) => {
    const validation = validateFourTScoreInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateFourTScoreInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const cleared = createEmptyInput();
    setInput(cleared);
    setErrors({});
    setResult(validateFourTScoreInput(cleared).result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  const slug = metadata.slug || EXPECTED_SLUG;
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${slug}`
      : `/tools/${slug}`;

  const summary = [
    '4T Score Calculator | HIT',
    '',
    'Educational 4Ts pretest probability for heparin-induced thrombocytopenia.',
    'Not a diagnosis or treatment order. Not medical advice.',
    '',
    pageUrl,
    '',
    'Omega Calculators',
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
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            4Ts pretest probability score for HIT (educational).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FourTScoreForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="4T Score Calculator on Omega Calculators"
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