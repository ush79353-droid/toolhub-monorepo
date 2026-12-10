'use client';


import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatTemp, shareResultText, temperatureScales } from './calculation';
import { emptyDraft, TemperatureForm, type TemperatureDraft } from './TemperatureForm';
import { TemperatureResults } from './TemperatureResults';
import {
  PRIMARY_UNITS,
  TEMPERATURE_UNITS,
  TEMP_SYMBOLS,
  type TemperatureFieldErrors,
  type TemperatureUnit,
} from './types';
import { kelvinFromUnit, parseTempInput } from './validation';

export function TemperatureConversionCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<TemperatureDraft>(emptyDraft);
  const [errors, setErrors] = React.useState<TemperatureFieldErrors>({});
  const [hasResult, setHasResult] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);
  const amountsRef = React.useRef<Record<TemperatureUnit, number> | null>(null);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const evaluate = (next: TemperatureDraft) => {
    const field = next.activeField;
    if (!field) {
      setDraft(next);
      return;
    }

    const source = next.texts[field];
    const parsed = parseTempInput(source);
    if (parsed.blank) {
      amountsRef.current = null;
      setDraft({ ...emptyDraft(), moreOpen: next.moreOpen, activeField: field });
      setErrors({});
      setHasResult(false);
      return;
    }
    if (parsed.incomplete) {
      setDraft(next);
      setErrors({});
      return;
    }
    if (parsed.value == null) {
      setDraft(next);
      setErrors({ [field]: parsed.error ?? 'Enter a valid finite number.' });
      amountsRef.current = null;
      setHasResult(false);
      return;
    }

    const converted = kelvinFromUnit(parsed.value, field);
    if (!converted.ok) {
      setDraft(next);
      setErrors({ [field]: converted.error });
      amountsRef.current = null;
      setHasResult(false);
      return;
    }

    const amounts = {} as Record<TemperatureUnit, number>;
    for (const unit of TEMPERATURE_UNITS) {
      amounts[unit] = temperatureScales[unit].fromKelvin(converted.kelvin);
    }
    amountsRef.current = amounts;
    const texts = {} as Record<TemperatureUnit, string>;
    for (const unit of TEMPERATURE_UNITS) {
      texts[unit] = unit === field ? source : formatTemp(amounts[unit]);
    }
    setDraft({ texts, activeField: field, moreOpen: next.moreOpen });
    setErrors({});
    setHasResult(true);
  };

  const clearFields = () => {
    amountsRef.current = null;
    setDraft({ ...emptyDraft(), moreOpen: draft.moreOpen });
    setHasResult(false);
    setErrors({});
    setCopied(false);
    setShared(false);
  };

  const reload = () => {
    amountsRef.current = null;
    setDraft(emptyDraft());
    setHasResult(false);
    setErrors({});
    setCopied(false);
    setShared(false);
  };

  const amounts = amountsRef.current;
  const summaryLines =
    amounts != null && hasResult
      ? PRIMARY_UNITS.map(
          (unit) => `${formatTemp(amounts[unit])} ${TEMP_SYMBOLS[unit]}`,
        ).concat(
          draft.moreOpen
            ? (['rankine', 'reaumur', 'romer', 'delisle', 'newton'] as const).map(
                (unit) => `${formatTemp(amounts[unit])} ${TEMP_SYMBOLS[unit]}`,
              )
            : [],
        )
      : null;
  const payload = amounts != null && hasResult ? shareResultText(amounts) : '';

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
          <p className="text-xs font-normal text-muted-foreground">°C · °F · K (+ more scales)</p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <TemperatureForm
          draft={draft}
          errors={errors}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate({ ...draft, activeField: draft.activeField ?? 'celsius' });
          }}
          onReload={reload}
          onReset={clearFields}
        >
          <TemperatureResults
            summaryLines={summaryLines}
            copied={copied}
            shared={shared}
            canShare={canShare && Boolean(payload)}
            onCopy={() => {
              if (!payload) return;
              const text =
                typeof window !== 'undefined'
                  ? `${payload}\n\nExplore: ${window.location.href}`
                  : payload;
              void copyTextToClipboard(text).then((ok) => {
                if (!ok) return;
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
              });
            }}
            onShare={() => {
              if (!payload) return;
              const text =
                typeof window !== 'undefined'
                  ? `${payload}\n\nExplore: ${window.location.href}`
                  : payload;
              if (typeof navigator.share === 'function') {
                void navigator
                  .share({
                    title: metadata.title,
                    text,
                    url: typeof window !== 'undefined' ? window.location.href : undefined,
                  })
                  .then(() => {
                    setShared(true);
                    window.setTimeout(() => setShared(false), 2000);
                  })
                  .catch(() => {
                    void copyTextToClipboard(text).then((ok) => {
                      if (!ok) return;
                      setCopied(true);
                      window.setTimeout(() => setCopied(false), 2000);
                    });
                  });
                return;
              }
              void copyTextToClipboard(text).then((ok) => {
                if (!ok) return;
                setShared(true);
                window.setTimeout(() => setShared(false), 2000);
              });
            }}
          />
        </TemperatureForm>

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={payload}
          copyText={payload}
          onReload={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          onClear={() => { if (typeof window !== 'undefined') window.location.reload(); }}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
