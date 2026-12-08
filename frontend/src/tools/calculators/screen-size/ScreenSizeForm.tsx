'use client';

import { areaFromIn2, fromInches } from './calculation';
import { ScreenSizeDiagram } from './ScreenSizeDiagram';
import {
  ASPECT_PRESETS,
  CURVATURE_PRESETS,
  GUIDANCE_NOTE,
  type AreaUnit,
  type AspectPresetId,
  type CalcMode,
  type CurvaturePresetId,
  type LengthUnit,
  type ScreenSizeFieldErrors,
  type ScreenSizeInput,
  type ScreenSizeResult,
  type ScreenType,
  type SideDrive,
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
  input: ScreenSizeInput;
  errors: ScreenSizeFieldErrors;
  result: ScreenSizeResult | null;
  onEdit: (patch: Partial<ScreenSizeInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Disclosure({
  title,
  defaultOpen,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details className={sectionClass} open={defaultOpen}>
      <summary className="cursor-pointer text-sm font-semibold text-accent">
        {title}
      </summary>
      <div className="mt-3 space-y-3">{children}</div>
    </details>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

export function ScreenSizeForm({ input, errors, result, onEdit }: Props) {
  const widthEditable =
    input.mode === 'width-height' ||
    (input.mode === 'diagonal-side' && input.sideDrive === 'width');
  const heightEditable =
    input.mode === 'width-height' ||
    (input.mode === 'diagonal-side' && input.sideDrive === 'height');
  const diagonalEditable =
    input.mode === 'diagonal-ar' || input.mode === 'diagonal-side';

  const displayArea = result
    ? areaFromIn2(result.areaIn2, input.areaUnit)
    : NaN;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          Screen properties
        </h3>
        <label className={labelClass} htmlFor="ss-mode">
          Calculation mode
        </label>
        <select
          id="ss-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) => onEdit({ mode: e.target.value as CalcMode })}
        >
          <option value="diagonal-ar">Diagonal + aspect ratio</option>
          <option value="width-height">Width + height</option>
          <option value="diagonal-side">Diagonal + width or height</option>
        </select>

        <div className="mt-3">
          <label className={labelClass} htmlFor="ss-ar">
            Screen preset / aspect ratio
          </label>
          <select
            id="ss-ar"
            className={selectClass}
            value={input.aspectPreset}
            onChange={(e) =>
              onEdit({ aspectPreset: e.target.value as AspectPresetId })
            }
            disabled={input.mode === 'width-height'}
          >
            {ASPECT_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        {input.aspectPreset === 'custom' && input.mode === 'diagonal-ar' ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="ss-aa">
                Aspect a
              </label>
              <input
                id="ss-aa"
                className={inputClass}
                value={input.customAspectA}
                onChange={(e) => onEdit({ customAspectA: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.customAspectA} />
            </div>
            <div>
              <label className={labelClass} htmlFor="ss-ab">
                Aspect b
              </label>
              <input
                id="ss-ab"
                className={inputClass}
                value={input.customAspectB}
                onChange={(e) => onEdit({ customAspectB: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.customAspectB} />
            </div>
          </div>
        ) : null}

        <fieldset className="mt-3">
          <legend className={labelClass}>Screen type</legend>
          <div className="flex gap-4 text-sm text-accent">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="ss-type"
                checked={input.screenType === 'flat'}
                onChange={() => onEdit({ screenType: 'flat' as ScreenType })}
              />
              Flat
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="ss-type"
                checked={input.screenType === 'curved'}
                onChange={() => onEdit({ screenType: 'curved' as ScreenType })}
              />
              Curved
            </label>
          </div>
        </fieldset>

        <div className="mt-3">
          <label className={labelClass} htmlFor="ss-diag">
            Diagonal
          </label>
          <div className="flex gap-2">
            <input
              id="ss-diag"
              className={diagonalEditable ? inputClass : resultInputClass}
              value={input.diagonal}
              onChange={(e) => onEdit({ diagonal: e.target.value })}
              inputMode="decimal"
              readOnly={!diagonalEditable}
            />
            <select
              aria-label="Diagonal unit"
              className={`${selectClass} max-w-[5.5rem]`}
              value={input.diagonalUnit}
              onChange={(e) =>
                onEdit({ diagonalUnit: e.target.value as LengthUnit })
              }
            >
              <option value="in">in</option>
              <option value="cm">cm</option>
              <option value="mm">mm</option>
            </select>
          </div>
          <FieldError message={errors.diagonal} />
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          Screen dimensions
        </h3>
        {input.mode === 'diagonal-side' ? (
          <div className="mb-3">
            <label className={labelClass} htmlFor="ss-side">
              Known side
            </label>
            <select
              id="ss-side"
              className={selectClass}
              value={input.sideDrive}
              onChange={(e) =>
                onEdit({ sideDrive: e.target.value as SideDrive })
              }
            >
              <option value="width">Width known → solve height</option>
              <option value="height">Height known → solve width</option>
            </select>
          </div>
        ) : null}
        <div className="mb-3">
          <label className={labelClass} htmlFor="ss-su">
            Width / height unit
          </label>
          <select
            id="ss-su"
            className={selectClass}
            value={input.sizeUnit}
            onChange={(e) =>
              onEdit({ sizeUnit: e.target.value as LengthUnit })
            }
          >
            <option value="in">inches</option>
            <option value="cm">centimeters</option>
            <option value="mm">millimeters</option>
          </select>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ss-w">
              Width (W)
            </label>
            <input
              id="ss-w"
              className={widthEditable ? inputClass : resultInputClass}
              value={input.width}
              onChange={(e) => onEdit({ width: e.target.value })}
              inputMode="decimal"
              readOnly={!widthEditable}
            />
            <FieldError message={errors.width} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ss-h">
              Height (H)
            </label>
            <input
              id="ss-h"
              className={heightEditable ? inputClass : resultInputClass}
              value={input.height}
              onChange={(e) => onEdit({ height: e.target.value })}
              inputMode="decimal"
              readOnly={!heightEditable}
            />
            <FieldError message={errors.height} />
          </div>
        </div>
        <div className="mt-3">
          <label className={labelClass} htmlFor="ss-au">
            Screen area unit
          </label>
          <select
            id="ss-au"
            className={selectClass}
            value={input.areaUnit}
            onChange={(e) => onEdit({ areaUnit: e.target.value as AreaUnit })}
          >
            <option value="in2">in²</option>
            <option value="cm2">cm²</option>
            <option value="mm2">mm²</option>
          </select>
          <input
            className={`${resultInputClass} mt-2`}
            readOnly
            value={
              Number.isFinite(displayArea)
                ? displayArea.toFixed(input.areaUnit === 'mm2' ? 0 : 2)
                : ''
            }
            aria-label="Screen area"
          />
        </div>
      </div>

      {input.screenType === 'curved' ? (
        <Disclosure title="Curved screen calculations" defaultOpen>
          <p className="text-xs text-muted-foreground">
            Curvature rating (e.g. 1800R) is the circle radius in mm. Chord uses
            the rectangular screen width; arc and sagitta describe the curve —
            not a substitute for the marketed diagonal.
          </p>
          <label className={labelClass} htmlFor="ss-cr">
            Curvature rating
          </label>
          <select
            id="ss-cr"
            className={selectClass}
            value={input.curvaturePreset}
            onChange={(e) =>
              onEdit({
                curvaturePreset: e.target.value as CurvaturePresetId,
              })
            }
          >
            {CURVATURE_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <div className="mt-3">
            <label className={labelClass} htmlFor="ss-rmm">
              Radius (mm)
            </label>
            <input
              id="ss-rmm"
              className={
                input.curvaturePreset === 'custom'
                  ? inputClass
                  : resultInputClass
              }
              value={input.curvatureRadiusMm}
              onChange={(e) => onEdit({ curvatureRadiusMm: e.target.value })}
              inputMode="decimal"
              readOnly={input.curvaturePreset !== 'custom'}
            />
            <FieldError message={errors.curvatureRadiusMm} />
          </div>
          {result?.sagittaIn != null ? (
            <div className={`${outClass} grid gap-3 sm:grid-cols-2`}>
              <Metric
                label="Chord (width)"
                value={`${result.chordIn?.toFixed(3)} in`}
              />
              <Metric
                label="Arc length"
                value={`${result.arcIn?.toFixed(3)} in`}
              />
              <Metric
                label="Sagitta (depth)"
                value={`${result.sagittaIn.toFixed(3)} in`}
              />
              <Metric
                label="Central angle"
                value={`${result.centralAngleDeg?.toFixed(2)}°`}
              />
            </div>
          ) : null}
        </Disclosure>
      ) : null}

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Results</h3>
        {result ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Metric
              label="Diagonal"
              value={`${result.diagonalIn.toFixed(2)} in · ${result.diagonalCm.toFixed(1)} cm`}
            />
            <Metric
              label="Width × height"
              value={`${result.widthIn.toFixed(2)} × ${result.heightIn.toFixed(2)} in`}
            />
            <Metric
              label="Area"
              value={`${result.areaIn2.toFixed(1)} in² · ${result.areaCm2.toFixed(0)} cm²`}
            />
            <Metric
              label="Aspect / type"
              value={`${result.aspectLabel} · ${result.screenType}`}
            />
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter valid inputs to see dimensions.
          </p>
        )}
      </div>

      <ScreenSizeDiagram result={result} />

      {result ? (
        <div className="rounded-xl border border-border bg-muted/10 px-3 py-2 text-xs text-muted-foreground">
          Also:{' '}
          {fromInches(result.widthIn, 'mm').toFixed(0)} ×{' '}
          {fromInches(result.heightIn, 'mm').toFixed(0)} mm ·{' '}
          {result.aspectUse}
        </div>
      ) : null}
    </div>
  );
}
