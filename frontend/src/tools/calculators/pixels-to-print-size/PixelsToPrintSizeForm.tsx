'use client';

import { PrintSizeDiagram } from './PrintSizeDiagram';
import { formatMeasure } from './calculation';
import {
  GUIDANCE_NOTE,
  PPI_PRESETS,
  PRINT_UNITS,
  type CalcMode,
  type PixelsToPrintSizeFieldErrors,
  type PixelsToPrintSizeInput,
  type PixelsToPrintSizeResult,
  type PpiPresetId,
  type PrintUnit,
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
  input: PixelsToPrintSizeInput;
  errors: PixelsToPrintSizeFieldErrors;
  result: PixelsToPrintSizeResult | null;
  onEdit: (patch: Partial<PixelsToPrintSizeInput>) => void;
  onUnitChange: (unit: PrintUnit) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function PixelsToPrintSizeForm({
  input,
  errors,
  result,
  onEdit,
  onUnitChange,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="pps-mode">
          Calculation mode
        </label>
        <select
          id="pps-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) => onEdit({ mode: e.target.value as CalcMode })}
        >
          <option value="pixels-to-print">Pixels + PPI → print size</option>
          <option value="print-to-ppi">Pixels + print size → required PPI</option>
          <option value="print-to-pixels">Print size + PPI → required pixels</option>
        </select>
      </div>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">Image details</h3>

        <label className={labelClass} htmlFor="pps-w">
          Image width (px)
        </label>
        <input
          id="pps-w"
          className={inputClass}
          value={input.widthPx}
          onChange={(e) => onEdit({ widthPx: e.target.value })}
          inputMode="numeric"
          disabled={input.mode === 'print-to-pixels'}
          placeholder="e.g. 3000"
        />
        <FieldError message={errors.widthPx} />

        <div className="mt-3">
          <label className={labelClass} htmlFor="pps-h">
            Image height (px)
          </label>
          <input
            id="pps-h"
            className={inputClass}
            value={input.heightPx}
            onChange={(e) => onEdit({ heightPx: e.target.value })}
            inputMode="numeric"
            disabled={input.mode === 'print-to-pixels'}
            placeholder="e.g. 2000"
          />
          <FieldError message={errors.heightPx} />
        </div>

        <div className="mt-3">
          <label className={labelClass} htmlFor="pps-ppi-preset">
            Print resolution (PPI)
          </label>
          <select
            id="pps-ppi-preset"
            className={selectClass}
            value={input.ppiPreset}
            disabled={input.mode === 'print-to-ppi'}
            onChange={(e) =>
              onEdit({ ppiPreset: e.target.value as PpiPresetId })
            }
          >
            {PPI_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <div className="mt-2">
            <input
              id="pps-ppi"
              className={inputClass}
              value={input.ppi}
              onChange={(e) => onEdit({ ppi: e.target.value })}
              inputMode="decimal"
              disabled={input.mode === 'print-to-ppi'}
              aria-label="Custom PPI"
            />
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            PPI = pixels per inch (image density for print). Not the same as
            printer DPI.
          </p>
          <FieldError message={errors.ppi} />
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          Print dimensions
        </h3>

        <label className={labelClass} htmlFor="pps-unit">
          Output unit
        </label>
        <select
          id="pps-unit"
          className={selectClass}
          value={input.printUnit}
          onChange={(e) => onUnitChange(e.target.value as PrintUnit)}
        >
          {PRINT_UNITS.map((u) => (
            <option key={u.id} value={u.id}>
              {u.label}
            </option>
          ))}
        </select>
        <FieldError message={errors.printUnit} />

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div>
            <label className={labelClass} htmlFor="pps-pw">
              Print width
            </label>
            <input
              id="pps-pw"
              className={inputClass}
              value={input.printWidth}
              onChange={(e) => onEdit({ printWidth: e.target.value })}
              inputMode="decimal"
              disabled={input.mode === 'pixels-to-print'}
            />
            <FieldError message={errors.printWidth} />
          </div>
          <div>
            <label className={labelClass} htmlFor="pps-ph">
              Print height
            </label>
            <input
              id="pps-ph"
              className={inputClass}
              value={input.printHeight}
              onChange={(e) => onEdit({ printHeight: e.target.value })}
              inputMode="decimal"
              disabled={input.mode === 'pixels-to-print'}
            />
            <FieldError message={errors.printHeight} />
          </div>
        </div>
      </div>

      <div className={`${outClass} space-y-3`}>
        <h3 className="text-[13px] font-semibold text-accent">
          Print size result
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground">Print width</p>
            <input
              className={`${resultInputClass} font-semibold`}
              readOnly
              disabled
              value={
                result
                  ? `${formatMeasure(result.displayWidth)} ${result.printUnit}`
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Print height</p>
            <input
              className={`${resultInputClass} font-semibold`}
              readOnly
              disabled
              value={
                result
                  ? `${formatMeasure(result.displayHeight)} ${result.printUnit}`
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Inches</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? `${formatMeasure(result.printWidthIn)} × ${formatMeasure(result.printHeightIn)} in`
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Centimeters</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? `${formatMeasure(result.printWidthCm)} × ${formatMeasure(result.printHeightCm)} cm`
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Millimeters</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? `${formatMeasure(result.printWidthMm)} × ${formatMeasure(result.printHeightMm)} mm`
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">PPI</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? String(result.ppi) : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total pixels</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? result.totalPixels.toLocaleString('en-US')
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Megapixels</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? `${formatMeasure(result.megapixels)} MP` : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Aspect ratio</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result?.aspectRatioLabel ?? ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Print quality band</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result?.qualityLabel ?? ''}
            />
          </div>
        </div>
        {result?.explanation ? (
          <p className="text-sm text-accent">{result.explanation}</p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          Perceived quality also depends on viewing distance, paper, printer,
          and processing — PPI bands are indicative only.
        </p>
      </div>

      <PrintSizeDiagram />
    </div>
  );
}
