'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { convertMmToLength, fmt } from './calculation';
import { SockSizeForm } from './SockSizeForm';
import { SockSizeResults } from './SockSizeResults';
import {
  CATEGORY_LABELS,
  GENDER_LABELS,
  SHOE_SYSTEM_LABELS,
  createBlankInput,
  createEmptyInput,
  type SockSizeFieldErrors,
  type SockSizeInput,
  type SockSizeResult,
} from './types';
import { validateSockSizeInputs } from './validation';

function inputsEqual(a: SockSizeInput, b: SockSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function SockSizeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateSockSizeInputs(initial);
  const [baseline, setBaseline] = React.useState<SockSizeInput>(() => initial);
  const [input, setInput] = React.useState<SockSizeInput>(() => initial);
  const [errors, setErrors] = React.useState<SockSizeFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<SockSizeResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [sectionOpen, setSectionOpen] = React.useState({
    shoe: true,
    foot: true,
    charts: false,
  });

  const commit = (next: SockSizeInput) => {
    const validation = validateSockSizeInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateSockSizeInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
    setSectionOpen({ shoe: true, foot: true, charts: false });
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
        'Sock Size Calculator | Omega Calculators',
        '',
        `Category: ${CATEGORY_LABELS[result!.category]}${
          result!.adultGender
            ? ` · ${GENDER_LABELS[result!.adultGender]}`
            : ''
        }`,
        `Source: ${SHOE_SYSTEM_LABELS[result!.sourceSystem]} ${result!.sourceValue}`,
        `Recommended sock: ${result!.recommendedSock} (${result!.generalSize})`,
        `Foot: ${fmt(result!.footLengthMm, 1)} mm (${fmt(convertMmToLength(result!.footLengthMm, 'cm'), 2)} cm)`,
        `US shoe window: ${result!.usShoeRange} · UK ${result!.ukShoeRange} · EU ${result!.euShoeRange}`,
        '',
        'Approximate — check the manufacturer’s sock size chart.',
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
            Sock Size Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Shoe size · foot length · sock range
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SockSizeForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
          sectionOpen={sectionOpen}
          onSectionToggle={(key) =>
            setSectionOpen((s) => ({ ...s, [key]: !s[key] }))
          }
        />
        <SockSizeResults result={result} sourceSystem={input.sourceSystem} />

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
