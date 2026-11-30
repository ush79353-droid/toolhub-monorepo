'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatMeasurement, fmt } from './calculation';
import { QuiltBindingForm } from './QuiltBindingForm';
import { QuiltBindingResults } from './QuiltBindingResults';
import {
  BINDING_TYPE_LABELS,
  createBlankInput,
  createEmptyInput,
  type QuiltBindingFieldErrors,
  type QuiltBindingInput,
  type QuiltBindingResult,
} from './types';
import { validateBindingInputs } from './validation';

function inputsEqual(a: QuiltBindingInput, b: QuiltBindingInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function QuiltBindingCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateBindingInputs(initial);
  const [baseline, setBaseline] = React.useState<QuiltBindingInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<QuiltBindingInput>(() => initial);
  const [errors, setErrors] = React.useState<QuiltBindingFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<QuiltBindingResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [sectionOpen, setSectionOpen] = React.useState({
    dims: true,
    binding: true,
    advanced: false,
  });

  const commit = (next: QuiltBindingInput) => {
    const validation = validateBindingInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateBindingInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
    setSectionOpen({ dims: true, binding: true, advanced: false });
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
  const u = input.unit;

  const summary = shareable
    ? [
        'Quilt Binding Calculator | Omega Calculators',
        '',
        `Quilt: ${input.quiltWidth} × ${input.quiltLength} ${u}`,
        `Type: ${BINDING_TYPE_LABELS[result!.bindingType]}`,
        `Strip: ${formatMeasurement(result!.stripWidthIn, u)}`,
        `Fabric width: ${formatMeasurement(result!.fabricWidthIn, u)}`,
        `Binding length: ${formatMeasurement(result!.requiredBindingLengthIn, u)}`,
        result!.numberOfStrips != null
          ? `Strips: ${result!.numberOfStrips}`
          : '',
        `Yardage: ${fmt(result!.fabricYardageYd, 2)} yd`,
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
            Quilt Binding Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Straight · bias · yardage
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <QuiltBindingForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
          sectionOpen={sectionOpen}
          onSectionToggle={(key) =>
            setSectionOpen((s) => ({ ...s, [key]: !s[key] }))
          }
        />
        <QuiltBindingResults result={result} displayUnit={input.unit} />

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
