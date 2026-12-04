'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { UkToUsShoeForm } from './UkToUsShoeForm';
import {
  createBlankInput,
  createEmptyInput,
  type FootLengthUnit,
  type ShoeSizeFieldErrors,
  type ShoeSizeInput,
  type ShoeSizeResult,
} from './types';
import { evaluateUkToUs } from './validation';

function inputsEqual(a: ShoeSizeInput, b: ShoeSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function UkToUsShoeSizeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateUkToUs(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<ShoeSizeFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<ShoeSizeResult | null>(
    () => initialEval.result
  );
  const [footUnit, setFootUnit] = React.useState<FootLengthUnit>('cm');
  const [sectionOpen, setSectionOpen] = React.useState({
    age: true,
    sizes: true,
    foot: true,
    more: true,
  });

  const commit = (next: ShoeSizeInput) => {
    const evaluation = evaluateUkToUs(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setFootUnit('cm');
    setSectionOpen({ age: true, sizes: true, foot: true, more: true });
    const evaluation = evaluateUkToUs(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    setFootUnit('cm');
    const evaluation = evaluateUkToUs(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : '';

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
            UK to US Shoe Size Converter
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Adult &amp; kids · UK ↔ US men/women · foot length
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <UkToUsShoeForm
          input={input}
          errors={errors}
          result={result}
          footUnit={footUnit}
          sectionOpen={sectionOpen}
          onChange={commit}
          onFootUnitChange={setFootUnit}
          onSectionToggle={(key) =>
            setSectionOpen((s) => ({ ...s, [key]: !s[key] }))
          }
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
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
