'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { buildBinaryConversion, buildHexToBinary, formatResultSummary } from './calculation';
import {
  BinaryToHexForm,
  defaultDraft,
  emptyDraft,
  type BinaryToHexDraft,
} from './BinaryToHexForm';
import { BinaryToHexResults } from './BinaryToHexResults';
import type {
  BinaryConversionResult,
  BinaryHexFieldErrors,
  HexToBinaryResult,
} from './types';
import { parseBinaryInput, parseHexInput } from './validation';

export function BinaryToHexConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<BinaryToHexDraft>(() => defaultDraft());
  const [errors, setErrors] = React.useState<BinaryHexFieldErrors>({});
  const [forward, setForward] = React.useState<BinaryConversionResult | null>(null);
  const [reverse, setReverse] = React.useState<HexToBinaryResult | null>(null);

  const evaluate = React.useCallback((next: BinaryToHexDraft) => {
    const nextErrors: BinaryHexFieldErrors = {};
    let nextForward: BinaryConversionResult | null = null;
    let nextReverse: HexToBinaryResult | null = null;

    const binaryParsed = parseBinaryInput(next.binary);
    if (binaryParsed.blank) {
      // empty forward
    } else if (binaryParsed.error || !binaryParsed.value) {
      nextErrors.binary =
        binaryParsed.error ??
        'Please enter a valid binary number containing only 0 and 1.';
    } else {
      try {
        nextForward = buildBinaryConversion(binaryParsed.value);
      } catch (err) {
        nextErrors.binary =
          err instanceof Error
            ? err.message
            : 'Please enter a valid binary number containing only 0 and 1.';
      }
    }

    if (next.reverseOpen) {
      const hexParsed = parseHexInput(next.hex);
      if (hexParsed.blank) {
        // empty reverse
      } else if (hexParsed.error || !hexParsed.value) {
        nextErrors.hex =
          hexParsed.error ?? 'Please enter a valid hexadecimal number (0–9, A–F).';
      } else {
        try {
          nextReverse = buildHexToBinary(hexParsed.value);
        } catch (err) {
          nextErrors.hex =
            err instanceof Error
              ? err.message
              : 'Please enter a valid hexadecimal number (0–9, A–F).';
        }
      }
    }

    setDraft(next);
    setErrors(nextErrors);
    setForward(nextForward);
    setReverse(nextReverse);
  }, []);

  const applyExample = React.useCallback(
    (id: 1 | 2 | 3 | 4 | 5) => {
      if (id === 5) {
        evaluate({
          ...draft,
          hex: '2AF',
          reverseOpen: true,
          stepsOpen: false,
        });
        return;
      }
      const binaries: Record<1 | 2 | 3 | 4, string> = {
        1: '10110110',
        2: '110101',
        3: '11111111',
        4: '110101101',
      };
      evaluate({
        ...draft,
        binary: binaries[id],
        stepsOpen: true,
      });
    },
    [draft, evaluate]
  );

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, forward, reverse, pageUrl);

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
            Base 2 → base 16 · 4-bit groups
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <BinaryToHexForm
          draft={draft}
          errors={errors}
          forward={forward}
          reverse={reverse}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReload={() => {
            setDraft(defaultDraft());
            setErrors({});
            setForward(null);
            setReverse(null);
          }}
          onReset={() => {
            setDraft(emptyDraft());
            setErrors({});
            setForward(null);
            setReverse(null);
          }}
          onApplyExample={applyExample}
        >
          <BinaryToHexResults forward={forward} reverse={reverse} />
        </BinaryToHexForm>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          onReload={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          onClear={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          clearDisabled={false}
        />
      </div>
    </section>
  );
}