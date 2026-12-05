'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { PokerOddsForm } from './PokerOddsForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createBlankInput,
  createEmptyInput,
  type PokerOddsFieldErrors,
  type PokerOddsInput,
  type PokerOddsResult,
} from './types';
import { evaluatePokerOdds, validateSelectedCards } from './validation';

function inputsEqual(a: PokerOddsInput, b: PokerOddsInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function PokerOddsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<PokerOddsFieldErrors>({
    hero: 'Select your own cards to calculate poker odds.',
  });
  const [result, setResult] = React.useState<PokerOddsResult | null>(null);
  const [calculating, setCalculating] = React.useState(false);
  const [reloadToken, setReloadToken] = React.useState(0);
  const genRef = React.useRef(0);

  React.useEffect(() => {
    const validated = validateSelectedCards(input);
    setErrors(validated.errors);
    if (!validated.ok || !validated.hero) {
      setResult(null);
      setCalculating(false);
      return;
    }

    const gen = ++genRef.current;
    setCalculating(true);
    const handle = window.setTimeout(() => {
      const evaluation = evaluatePokerOdds(input);
      if (gen !== genRef.current) return;
      setErrors(evaluation.errors);
      setResult(evaluation.result);
      setCalculating(false);
    }, 0);

    return () => {
      window.clearTimeout(handle);
    };
  }, [input, reloadToken]);

  const commit = (next: PokerOddsInput) => {
    setInput(next);
  };

  const handleReload = () => {
    setReloadToken((t) => t + 1);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setBaseline(blank);
    setInput(blank);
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
            Poker Odds Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Equity · win · tie · lose
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PokerOddsForm
          input={input}
          errors={errors}
          result={result}
          calculating={calculating}
          onChange={commit}
        />
        {result ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs leading-relaxed text-rose-950">
          {DISCLAIMER}
        </p>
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
