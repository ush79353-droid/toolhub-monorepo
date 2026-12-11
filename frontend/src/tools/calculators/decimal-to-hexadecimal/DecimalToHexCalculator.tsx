'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { calculateDecimalHex } from './calculation';
import {
  DecimalToHexForm,
  defaultDraft,
  emptyDraft,
  type DecimalToHexDraft,
} from './DecimalToHexForm';
import { DecimalToHexResults } from './DecimalToHexResults';
import type { DecimalHexFieldErrors, DecimalHexResult } from './types';
import { parseDecimalHexInput } from './validation';

function summaryText(result: DecimalHexResult): string {
  const isDecimalMode = result.direction === 'decimal-to-hex';
  const lines = [
    'Decimal to Hexadecimal Converter',
    'Omega Calculators',
    '',
    `Conversion: ${isDecimalMode ? 'Decimal to Hexadecimal' : 'Hexadecimal to Decimal'}`,
  ];
  if (isDecimalMode) {
    lines.push(`Decimal: ${result.input}`);
    lines.push(`Hexadecimal: ${result.output}`);
  } else {
    lines.push(`Hexadecimal: ${result.input}`);
    lines.push(`Decimal: ${result.output}`);
    lines.push(
      `Representation: ${
        result.representation === 'signed-16' ? 'Signed 16-bit' : 'Unsigned'
      }`
    );
  }
  lines.push('', result.formula);
  if (typeof window !== 'undefined') {
    lines.push('', `Explore: ${window.location.href}`);
  }
  return lines.join('\n');
}

export function DecimalToHexConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<DecimalToHexDraft>(defaultDraft);
  const [errors, setErrors] = React.useState<DecimalHexFieldErrors>({});
  const [result, setResult] = React.useState<DecimalHexResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const evaluate = React.useCallback((next: DecimalToHexDraft) => {
    const parsed = parseDecimalHexInput(next.input, next.direction, next.representation);
    if (parsed.blank) {
      setDraft(next);
      setErrors({});
      setResult(null);
      return;
    }
    if (parsed.error || parsed.value === null) {
      setDraft(next);
      setErrors({ input: parsed.error ?? 'Invalid input.' });
      setResult(null);
      return;
    }
    try {
      const nextResult = calculateDecimalHex(
        parsed.value,
        next.direction,
        next.representation,
        next.fixedWidth
      );
      setDraft(next);
      setErrors({});
      setResult(nextResult);
    } catch (err) {
      setDraft(next);
      setErrors({
        input: err instanceof Error ? err.message : 'Unable to convert this value.',
      });
      setResult(null);
    }
  }, []);

  const applyExample = React.useCallback(
    (id: 1 | 2 | 3 | 4 | 5) => {
      const examples: Record<1 | 2 | 3 | 4 | 5, DecimalToHexDraft> = {
        1: {
          direction: 'decimal-to-hex',
          representation: 'unsigned',
          fixedWidth: false,
          input: '255',
          stepsOpen: true,
        },
        2: {
          direction: 'decimal-to-hex',
          representation: 'unsigned',
          fixedWidth: false,
          input: '-10',
          stepsOpen: true,
        },
        3: {
          direction: 'hex-to-decimal',
          representation: 'unsigned',
          fixedWidth: false,
          input: 'FF',
          stepsOpen: true,
        },
        4: {
          direction: 'hex-to-decimal',
          representation: 'signed-16',
          fixedWidth: false,
          input: 'FFFF',
          stepsOpen: true,
        },
        5: {
          direction: 'decimal-to-hex',
          representation: 'unsigned',
          fixedWidth: false,
          input: '123',
          stepsOpen: true,
        },
      };
      evaluate(examples[id]);
    },
    [evaluate]
  );

  const clearAll = () => {
    setDraft(emptyDraft());
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const sharePayload = result ? summaryText(result) : '';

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
            Decimal ↔ hexadecimal · signed 16-bit
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <DecimalToHexForm
          draft={draft}
          errors={errors}
          result={result}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReload={clearAll}
          onReset={clearAll}
          onApplyExample={applyExample}
        >
          <DecimalToHexResults
            result={result}
            copied={copied}
            shared={shared}
            canShare={canShare && Boolean(result)}
            onCopy={() => {
              if (!result) return;
              void copyTextToClipboard(summaryText(result)).then((ok) => {
                if (!ok) return;
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
              });
            }}
            onShare={() => {
              if (!result || typeof navigator.share !== 'function') return;
              const payload = summaryText(result);
              void navigator
                .share({
                  title: metadata.title,
                  text: payload,
                  url: typeof window !== 'undefined' ? window.location.href : undefined,
                })
                .then(() => {
                  setShared(true);
                  window.setTimeout(() => setShared(false), 2000);
                })
                .catch(() => {
                  void copyTextToClipboard(
                    `${payload}\n${typeof window !== 'undefined' ? window.location.href : ''}`
                  ).then((ok) => {
                    if (!ok) return;
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 2000);
                  });
                });
            }}
          />
        </DecimalToHexForm>
            <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={sharePayload}
          copyText={sharePayload}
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
