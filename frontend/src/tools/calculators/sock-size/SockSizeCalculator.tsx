'use client';

import * as React from 'react';
import { Share2, ThumbsDown, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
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
  const [canShare, setCanShare] = React.useState(false);
  const [feedback, setFeedback] = React.useState<'yes' | 'no' | null>(null);
  const [sectionOpen, setSectionOpen] = React.useState({
    shoe: true,
    foot: true,
    charts: false,
  });

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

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
    setFeedback(null);
    setSectionOpen({ shoe: true, foot: true, charts: false });
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
    setFeedback(null);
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
          : `/tools/${metadata.slug}`,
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

  const handleShare = async () => {
    if (!summary) return;
    if (canShare) {
      try {
        await navigator.share({ title: metadata.title, text: summary });
        setShared(true);
        window.setTimeout(() => setShared(false), 2000);
        return;
      } catch {
        // fall through
      }
    }
    await handleCopy();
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

        <div className="grid grid-cols-[auto_auto_1fr] gap-3 border-t border-border pt-4">
          <button
            type="button"
            onClick={() => void handleCopy()}
            disabled={!summary}
            className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-3.5 text-center transition-colors hover:bg-muted/20 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-white shadow-xs text-xs font-bold">
              {copied ? '✓' : '⧉'}
            </div>
            <span className="text-xs font-semibold text-accent">
              {copied ? 'Copied!' : 'Copy result'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => void handleShare()}
            disabled={!summary}
            className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-3.5 text-center transition-colors hover:bg-muted/20 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-500 text-white shadow-xs">
              <Share2 className="h-4 w-4" />
            </div>
            <span className="text-xs font-semibold text-accent">
              {shared ? 'Shared' : 'Share result'}
            </span>
          </button>
          <div className="flex flex-col gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-10 w-full justify-center text-sm"
              onClick={handleReload}
            >
              Reload calculator
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-10 w-full justify-center text-sm"
              onClick={handleClear}
              disabled={!dirty && !result}
            >
              Clear all changes
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
          <p className="text-xs text-muted-foreground">
            Was this calculator helpful?
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              aria-pressed={feedback === 'yes'}
              onClick={() => setFeedback('yes')}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs ${
                feedback === 'yes'
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border text-muted-foreground'
              }`}
            >
              <ThumbsUp className="h-3.5 w-3.5" /> Yes
            </button>
            <button
              type="button"
              aria-pressed={feedback === 'no'}
              onClick={() => setFeedback('no')}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs ${
                feedback === 'no'
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border text-muted-foreground'
              }`}
            >
              <ThumbsDown className="h-3.5 w-3.5" /> No
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
