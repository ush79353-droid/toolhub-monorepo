'use client';

import { PpiDensityDiagram } from './PpiDensityDiagram';
import { formatMeasure } from './calculation';
import {
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  PPI_PRESETS,
  type CalcMode,
  type LengthUnit,
  type PpiFieldErrors,
  type PpiInput,
  type PpiPresetId,
  type PpiResult,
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
  input: PpiInput;
  errors: PpiFieldErrors;
  result: PpiResult | null;
  onEdit: (patch: Partial<PpiInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function PpiForm({ input, errors, result, onEdit }: Props) {
  const showPhysical =
    input.mode === 'ppi-from-dims' || input.mode === 'pixels-from-ppi';
  const showPpiTarget =
    input.mode === 'dims-from-ppi' || input.mode === 'pixels-from-ppi';
  const showDiagonal = input.mode === 'screen-ppi';
  const pixelsEditable = input.mode !== 'pixels-from-ppi';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="ppi-mode">
          Calculation mode
        </label>
        <select
          id="ppi-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) => onEdit({ mode: e.target.value as CalcMode })}
        >
          <option value="ppi-from-dims">Pixels + physical size → PPI</option>
          <option value="dims-from-ppi">Pixels + PPI → physical size</option>
          <option value="pixels-from-ppi">Physical size + PPI → pixels</option>
          <option value="screen-ppi">Screen resolution + diagonal → PPI</option>
        </select>
      </div>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          {input.mode === 'screen-ppi' ? 'Screen resolution' : 'Image resolution'}
        </h3>
        <label className={labelClass} htmlFor="ppi-w">
          {input.mode === 'screen-ppi' ? 'Horizontal resolution (px)' : 'Image width (px)'}
        </label>
        <input
          id="ppi-w"
          className={inputClass}
          value={input.widthPx}
          onChange={(e) => onEdit({ widthPx: e.target.value })}
          inputMode="numeric"
          disabled={!pixelsEditable}
        />
        <FieldError message={errors.widthPx} />
        <div className="mt-3">
          <label className={labelClass} htmlFor="ppi-h">
            {input.mode === 'screen-ppi' ? 'Vertical resolution (px)' : 'Image height (px)'}
          </label>
          <input
            id="ppi-h"
            className={inputClass}
            value={input.heightPx}
            onChange={(e) => onEdit({ heightPx: e.target.value })}
            inputMode="numeric"
            disabled={!pixelsEditable}
          />
          <FieldError message={errors.heightPx} />
        </div>
      </div>

      {showPhysical ? (
        <div className={sectionClass}>
          <h3 className="mb-3 text-sm font-semibold text-accent">
            Physical dimensions
          </h3>
          <label className={labelClass} htmlFor="ppi-unit">
            Unit
          </label>
          <select
            id="ppi-unit"
            className={selectClass}
            value={input.physicalUnit}
            onChange={(e) =>
              onEdit({ physicalUnit: e.target.value as LengthUnit })
            }
          >
            {LENGTH_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
          <FieldError message={errors.physicalUnit} />
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div>
              <label className={labelClass} htmlFor="ppi-pw">
                Physical width
              </label>
              <input
                id="ppi-pw"
                className={inputClass}
                value={input.physicalWidth}
                onChange={(e) => onEdit({ physicalWidth: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.physicalWidth} />
            </div>
            <div>
              <label className={labelClass} htmlFor="ppi-ph">
                Physical height
              </label>
              <input
                id="ppi-ph"
                className={inputClass}
                value={input.physicalHeight}
                onChange={(e) => onEdit({ physicalHeight: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.physicalHeight} />
            </div>
          </div>
        </div>
      ) : null}

      {showPpiTarget ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="ppi-preset">
            Target PPI
          </label>
          <select
            id="ppi-preset"
            className={selectClass}
            value={input.ppiPreset}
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
              className={inputClass}
              value={input.ppi}
              onChange={(e) => onEdit({ ppi: e.target.value })}
              inputMode="decimal"
              aria-label="Custom PPI"
            />
          </div>
          <FieldError message={errors.ppi} />
        </div>
      ) : null}

      {showDiagonal ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="ppi-diag">
            Screen diagonal
          </label>
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <input
              id="ppi-diag"
              className={inputClass}
              value={input.diagonal}
              onChange={(e) => onEdit({ diagonal: e.target.value })}
              inputMode="decimal"
            />
            <select
              className={selectClass}
              value={input.diagonalUnit}
              onChange={(e) =>
                onEdit({ diagonalUnit: e.target.value as LengthUnit })
              }
              aria-label="Diagonal unit"
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.diagonal} />
          <FieldError message={errors.diagonalUnit} />
        </div>
      ) : null}

      {input.mode === 'dims-from-ppi' ? (
        <div className={sectionClass}>
          <h3 className="mb-2 text-sm font-semibold text-accent">
            Calculated physical size
          </h3>
          <label className={labelClass} htmlFor="ppi-out-unit">
            Output unit
          </label>
          <select
            id="ppi-out-unit"
            className={selectClass}
            value={input.physicalUnit}
            onChange={(e) =>
              onEdit({ physicalUnit: e.target.value as LengthUnit })
            }
          >
            {LENGTH_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={input.physicalWidth}
              aria-label="Physical width result"
            />
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={input.physicalHeight}
              aria-label="Physical height result"
            />
          </div>
        </div>
      ) : null}

      <div className={`${outClass} space-y-3`}>
        <h3 className="text-[13px] font-semibold text-accent">PPI results</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground">Horizontal PPI</p>
            <input
              className={`${resultInputClass} font-semibold`}
              readOnly
              disabled
              value={result ? formatMeasure(result.ppiX) : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Vertical PPI</p>
            <input
              className={`${resultInputClass} font-semibold`}
              readOnly
              disabled
              value={result ? formatMeasure(result.ppiY) : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">
              {result?.screenPpi != null ? 'Screen PPI' : 'Effective PPI'}
            </p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? result.screenPpi != null
                    ? formatMeasure(result.screenPpi)
                    : result.effectivePpi != null
                      ? formatMeasure(result.effectivePpi)
                      : 'n/a (axes differ)'
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Pixels / cm</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result?.pixelsPerCm != null
                  ? formatMeasure(result.pixelsPerCm)
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total pixels</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result ? result.totalPixels.toLocaleString('en-US') : ''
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
            <p className="text-xs text-muted-foreground">Density band</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result?.densityLabel ?? ''}
            />
          </div>
        </div>
        {result?.explanation ? (
          <p className="text-sm text-accent">{result.explanation}</p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          PPI describes digital pixel density. DPI describes printer ink dots —
          they are not interchangeable.
        </p>
      </div>

      <PpiDensityDiagram />
    </div>
  );
}
