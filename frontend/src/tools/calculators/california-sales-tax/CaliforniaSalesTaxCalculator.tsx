'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CaliforniaSalesTaxForm } from './CaliforniaSalesTaxForm';
import { CaliforniaSalesTaxResults } from './CaliforniaSalesTaxResults';
import {
  createDefaultInput,
  inputsEqual,
  type CaliforniaSalesTaxFieldErrors,
  type CaliforniaSalesTaxInput,
  type CaliforniaSalesTaxResult,
} from './types';
import { validateCaliforniaSalesTaxFields } from './validation';

export function CaliforniaSalesTaxCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CaliforniaSalesTaxInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CaliforniaSalesTaxInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<CaliforniaSalesTaxFieldErrors>({});
  const [result, setResult] = React.useState<CaliforniaSalesTaxResult | null>(
    null
  );
  const [lookingUp, setLookingUp] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const lookupSeq = React.useRef(0);

  const runLookup = React.useCallback(async (next: CaliforniaSalesTaxInput) => {
    const validation = validateCaliforniaSalesTaxFields(next);
    setErrors(validation.errors);
    if (!validation.isValid || !validation.parsed) {
      setResult(null);
      setLookingUp(false);
      return;
    }

    const seq = ++lookupSeq.current;
    setLookingUp(true);
    try {
      const response = await fetch('/api/tax/california-rate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          purchaseAmount: validation.parsed.purchaseAmount,
          streetAddress: validation.parsed.streetAddress,
          city: validation.parsed.city,
          zipCode: validation.parsed.zipCode,
        }),
      });
      const payload = (await response.json()) as {
        ok: boolean;
        result?: CaliforniaSalesTaxResult;
        error?: string;
      };
      if (seq !== lookupSeq.current) return;
      if (!payload.ok || !payload.result) {
        setErrors((prev) => ({
          ...prev,
          form:
            payload.error ??
            'Unable to look up a California sales tax rate for this address.',
        }));
        setResult(null);
        return;
      }
      setResult(payload.result);
    } catch {
      if (seq !== lookupSeq.current) return;
      setErrors((prev) => ({
        ...prev,
        form: 'Network error while contacting the California tax rate service.',
      }));
      setResult(null);
    } finally {
      if (seq === lookupSeq.current) setLookingUp(false);
    }
  }, []);

  React.useEffect(() => {
    const handle = window.setTimeout(() => {
      void runLookup(input);
    }, 450);
    return () => window.clearTimeout(handle);
  }, [input, runLookup]);

  const handleChange = (next: CaliforniaSalesTaxInput) => {
    setInput(next);
  };

  const handleReset = () => {
    lookupSeq.current += 1;
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setLookingUp(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result ? result.summaryText : '';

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
            California · CDTFA address lookup · fixed USD
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-muted/15 p-3.5 sm:p-4">
            <CaliforniaSalesTaxForm
              input={input}
              errors={errors}
              onChange={handleChange}
              disabled={false}
            />
          </div>
          <CaliforniaSalesTaxResults result={result} lookingUp={lookingUp} />
        </div>

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
