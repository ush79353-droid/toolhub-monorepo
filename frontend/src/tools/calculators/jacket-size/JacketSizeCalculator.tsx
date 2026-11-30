'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatCircumference, formatHeight, fmt } from './calculation';
import { JacketSizeForm } from './JacketSizeForm';
import { JacketSizeResults } from './JacketSizeResults';
import {
  CATEGORY_LABELS,
  LENGTH_LABELS,
  createBlankInput,
  createEmptyInput,
  type JacketSizeFieldErrors,
  type JacketSizeInput,
  type JacketSizeResult,
} from './types';
import { validateJacketInputs } from './validation';

function inputsEqual(a: JacketSizeInput, b: JacketSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function JacketSizeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateJacketInputs(initial);
  const [baseline, setBaseline] = React.useState<JacketSizeInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<JacketSizeInput>(() => initial);
  const [errors, setErrors] = React.useState<JacketSizeFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<JacketSizeResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: JacketSizeInput) => {
    const validation = validateJacketInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateJacketInputs(fresh);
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
        'Jacket Size Calculator | Omega Calculators',
        '',
        `Sizing chart: ${CATEGORY_LABELS[result!.category]}`,
        `Chest: ${formatCircumference(result!.chestCm, input.chestUnit)} (${fmt(result!.chestCm, 1)} cm)`,
        result!.heightCm != null
          ? `Height: ${formatHeight(result!.heightCm, input.heightUnit)}`
          : 'Height: not entered',
        result!.recommendedSize
          ? `Recommended: US/UK ${result!.usSize} · EU ${result!.euSize} · Int ${result!.internationalSize}`
          : 'Recommended: outside chart',
        result!.jacketLength
          ? `Length: ${LENGTH_LABELS[result!.jacketLength]}`
          : '',
        '',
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
            Jacket Size Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Chest · height · US/UK/EU
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <JacketSizeForm input={input} errors={errors} onChange={commit} />
        <JacketSizeResults
          result={result}
          chestUnit={input.chestUnit}
          heightUnit={input.heightUnit}
          showChart={input.showChart}
          onToggleChart={() =>
            commit({ ...input, showChart: !input.showChart })
          }
        />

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
