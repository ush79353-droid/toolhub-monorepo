'use client';

import {
  GUIDANCE_NOTE,
  RATIO_PRESETS,
  type DriveField,
  type ImageRatioFieldErrors,
  type ImageRatioInput,
  type ImageRatioResult,
  type RatioPresetId,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: ImageRatioInput;
  errors: ImageRatioFieldErrors;
  result: ImageRatioResult | null;
  onChange: (next: ImageRatioInput) => void;
  onEdit: (patch: Partial<ImageRatioInput> & { drive?: DriveField }) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function driveHint(drive: DriveField): string {
  if (drive === 'w2') return 'Source: new width (W2)';
  if (drive === 'h2') return 'Source: new height (H2)';
  return 'Source: percentage change (A)';
}

export function ImageRatioForm({
  input,
  errors,
  result,
  onEdit,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          Image dimensions
        </h3>

        <label className={labelClass} htmlFor="ir-preset">
          Image ratio
        </label>
        <select
          id="ir-preset"
          className={selectClass}
          value={input.presetId}
          onChange={(e) =>
            onEdit({ presetId: e.target.value as RatioPresetId })
          }
        >
          {RATIO_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>

        {input.presetId === 'custom' ? (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div>
              <label className={labelClass} htmlFor="ir-rw">
                Ratio W
              </label>
              <input
                id="ir-rw"
                className={inputClass}
                value={input.customRatioW}
                onChange={(e) => onEdit({ customRatioW: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.customRatioW} />
            </div>
            <div>
              <label className={labelClass} htmlFor="ir-rh">
                Ratio H
              </label>
              <input
                id="ir-rh"
                className={inputClass}
                value={input.customRatioH}
                onChange={(e) => onEdit({ customRatioH: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.customRatioH} />
            </div>
          </div>
        ) : null}

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div>
            <label className={labelClass} htmlFor="ir-h1">
              First image height (H1)
            </label>
            <input
              id="ir-h1"
              className={inputClass}
              value={input.h1}
              onChange={(e) => onEdit({ h1: e.target.value })}
              inputMode="decimal"
              placeholder="px"
            />
            <FieldError message={errors.h1} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ir-w1">
              First image width (W1)
            </label>
            <input
              id="ir-w1"
              className={inputClass}
              value={input.w1}
              onChange={(e) => onEdit({ w1: e.target.value })}
              inputMode="decimal"
              placeholder="px"
            />
            <FieldError message={errors.w1} />
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div>
            <label className={labelClass} htmlFor="ir-h2">
              Second image height (H2)
            </label>
            <input
              id="ir-h2"
              className={inputClass}
              value={input.h2}
              onChange={(e) => onEdit({ h2: e.target.value })}
              inputMode="decimal"
              placeholder="px"
            />
            <FieldError message={errors.h2} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ir-w2">
              Second image width (W2)
            </label>
            <input
              id="ir-w2"
              className={inputClass}
              value={input.w2}
              onChange={(e) => onEdit({ w2: e.target.value })}
              inputMode="decimal"
              placeholder="px"
            />
            <FieldError message={errors.w2} />
          </div>
        </div>

        <div className="mt-3">
          <label className={labelClass} htmlFor="ir-pct">
            Percentage change (A)
          </label>
          <input
            id="ir-pct"
            className={inputClass}
            value={input.pct}
            onChange={(e) => onEdit({ pct: e.target.value })}
            inputMode="decimal"
            placeholder="e.g. -20 or 50"
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Percentage resizing scales both dimensions equally when aspect ratio
            is maintained. {driveHint(input.drive)}.
          </p>
          <FieldError message={errors.pct} />
        </div>
      </div>

      <div className={`${outClass} space-y-3`}>
        <h3 className="text-[13px] font-semibold text-accent">
          Image ratio result
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground">Original dimensions</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? `${result.w1} × ${result.h1} px`
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Original aspect ratio</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result?.originalRatioLabel ?? ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">New dimensions</p>
            <input
              className={`${resultInputClass} font-semibold`}
              readOnly
              disabled
              value={
                result
                  ? `${result.w2} × ${result.h2} px`
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">New aspect ratio</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result?.newRatioLabel ?? ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Width change</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? `${Number(result.pctWidth.toPrecision(6))}%`
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Height change</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? `${Number(result.pctHeight.toPrecision(6))}%`
                  : ''
              }
            />
          </div>
        </div>
        {result ? (
          <p
            className={`text-sm ${
              result.ratioMaintained ? 'text-accent' : 'text-amber-800'
            }`}
          >
            {result.ratioMaintained
              ? 'Aspect ratio maintained'
              : 'Aspect ratio changed'}
            {result.explanation ? ` — ${result.explanation}` : ''}
          </p>
        ) : null}
      </div>
    </div>
  );
}
