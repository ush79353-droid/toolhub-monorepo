'use client';

import * as React from 'react';
import { Share2, ThumbsDown, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatArea, formatMeasurement } from './calculation';
import { TableclothForm } from './TableclothForm';
import { TableclothResults } from './TableclothResults';
import {
  DROP_STYLE_LABELS,
  SHAPE_LABELS,
  createBlankInput,
  createEmptyInput,
  type TableclothFieldErrors,
  type TableclothInput,
  type TableclothResult,
} from './types';
import { validateTableclothInputs } from './validation';

function inputsEqual(a: TableclothInput, b: TableclothInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function sizeHeadline(result: TableclothResult, unit: TableclothInput['unit']): string {
  if (result.finishedDiameterMm != null) {
    return `${formatMeasurement(result.finishedDiameterMm, unit)} diameter`;
  }
  if (result.finishedLengthMm != null && result.finishedWidthMm != null) {
    const a = formatMeasurement(result.finishedLengthMm, unit);
    const b = formatMeasurement(result.finishedWidthMm, unit);
    return result.shape === 'oval' ? `${a} × ${b} oval` : `${a} × ${b}`;
  }
  return '—';
}

export function TableclothSizeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateTableclothInputs(initial);
  const [baseline, setBaseline] = React.useState<TableclothInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<TableclothInput>(() => initial);
  const [errors, setErrors] = React.useState<TableclothFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<TableclothResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);
  const [feedback, setFeedback] = React.useState<'yes' | 'no' | null>(null);
  const [sectionOpen, setSectionOpen] = React.useState({
    measures: true,
    fabric: false,
    chart: false,
  });

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const commit = (next: TableclothInput) => {
    const validation = validateTableclothInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateTableclothInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
    setFeedback(null);
    setSectionOpen({
      measures: true,
      fabric: false,
      chart: false,
    });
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
  const u = input.unit;

  const summary = shareable
    ? [
        'Tablecloth Size Calculator | Omega Calculators',
        '',
        `Shape: ${SHAPE_LABELS[result!.shape]}`,
        `Drop: ${DROP_STYLE_LABELS[result!.dropStyle]} (${formatMeasurement(result!.dropMm, u)})`,
        `Recommended: ${sizeHeadline(result!, u)}`,
        `Finished area: ${formatArea(result!.finishedAreaMm2, u)}`,
        result!.cutLengthMm != null && result!.cutWidthMm != null
          ? `Cut: ${formatMeasurement(result!.cutLengthMm, u)} × ${formatMeasurement(result!.cutWidthMm, u)}`
          : '',
        result!.fabricLengthRequiredMm != null
          ? `Fabric along bolt ≈ ${formatMeasurement(result!.fabricLengthRequiredMm, u)}`
          : '',
        '',
        result!.explanation,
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
            Tablecloth Size Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Shape · drop · finished size
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TableclothForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
          sectionOpen={sectionOpen}
          onSectionToggle={(key) =>
            setSectionOpen((s) => ({ ...s, [key]: !s[key] }))
          }
        />
        <TableclothResults result={result} displayUnit={input.unit} />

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
