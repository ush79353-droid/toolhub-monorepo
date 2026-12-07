'use client';

import {
  ASPECT_PRESETS,
  GUIDANCE_NOTE,
  MODE_OPTIONS,
  type AspectMode,
  type AspectRatioFieldErrors,
  type AspectRatioInput,
  type AspectRatioResult,
  type KnownDimension,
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
const radioRowClass =
  'flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-4 text-sm text-accent';

interface Props {
  input: AspectRatioInput;
  errors: AspectRatioFieldErrors;
  result: AspectRatioResult | null;
  onChange: (next: AspectRatioInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AspectRatioForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<AspectRatioInput>) =>
    onChange({ ...input, ...partial });

  const applyPreset = (presetId: string) => {
    const preset = ASPECT_PRESETS.find((p) => p.id === presetId);
    if (!preset) {
      patch({ presetId });
      return;
    }
    if (input.mode === 'aspect-ratio') {
      // Keep pixels; only sync ratio fields for when user switches modes.
      patch({
        presetId,
        ratioWidth: String(preset.width),
        ratioHeight: String(preset.height),
      });
      return;
    }
    patch({
      presetId,
      ratioWidth: String(preset.width),
      ratioHeight: String(preset.height),
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className={labelClass}>I want to calculate…</p>
        <div
          className={radioRowClass}
          role="radiogroup"
          aria-label="Calculation mode"
        >
          {MODE_OPTIONS.map((opt) => (
            <label key={opt.id} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="ar-mode"
                value={opt.id}
                checked={input.mode === opt.id}
                onChange={() => patch({ mode: opt.id as AspectMode })}
              />
              <span
                className={
                  input.mode === opt.id ? 'font-medium' : 'font-normal'
                }
              >
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="ar-preset">
          Common aspect ratio presets
        </label>
        <select
          id="ar-preset"
          className={selectClass}
          value={input.presetId}
          onChange={(e) => applyPreset(e.target.value)}
        >
          {ASPECT_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label} — {p.use}
            </option>
          ))}
        </select>
      </div>

      {input.mode === 'aspect-ratio' ? (
        <>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="ar-pw">
              Pixels width (W)
            </label>
            <div className="relative">
              <input
                id="ar-pw"
                className={`${inputClass} pr-12`}
                value={input.pixelWidth}
                onChange={(e) => patch({ pixelWidth: e.target.value })}
                inputMode="decimal"
                placeholder="e.g. 1920"
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                px
              </span>
            </div>
            <FieldError message={errors.pixelWidth} />
          </div>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="ar-ph">
              Pixels height (H)
            </label>
            <div className="relative">
              <input
                id="ar-ph"
                className={`${inputClass} pr-12`}
                value={input.pixelHeight}
                onChange={(e) => patch({ pixelHeight: e.target.value })}
                inputMode="decimal"
                placeholder="e.g. 1080"
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                px
              </span>
            </div>
            <FieldError message={errors.pixelHeight} />
          </div>
        </>
      ) : (
        <>
          <div className={sectionClass}>
            <p className={labelClass}>Aspect ratio</p>
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
              <div>
                <label className="text-xs text-muted-foreground" htmlFor="ar-rw">
                  AR width
                </label>
                <input
                  id="ar-rw"
                  className={inputClass}
                  value={input.ratioWidth}
                  onChange={(e) =>
                    patch({ ratioWidth: e.target.value, presetId: '' })
                  }
                  inputMode="decimal"
                />
                <FieldError message={errors.ratioWidth} />
              </div>
              <span className="pt-5 text-sm font-semibold text-accent">:</span>
              <div>
                <label className="text-xs text-muted-foreground" htmlFor="ar-rh">
                  AR height
                </label>
                <input
                  id="ar-rh"
                  className={inputClass}
                  value={input.ratioHeight}
                  onChange={(e) =>
                    patch({ ratioHeight: e.target.value, presetId: '' })
                  }
                  inputMode="decimal"
                />
                <FieldError message={errors.ratioHeight} />
              </div>
            </div>
          </div>

          <div className={sectionClass}>
            <p className={labelClass}>Known dimension</p>
            <div
              className={radioRowClass}
              role="radiogroup"
              aria-label="Known side"
            >
              {(
                [
                  { id: 'width', label: 'Known width' },
                  { id: 'height', label: 'Known height' },
                ] as const
              ).map((opt) => (
                <label key={opt.id} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="ar-known"
                    checked={input.knownSide === opt.id}
                    onChange={() =>
                      patch({ knownSide: opt.id as KnownDimension })
                    }
                  />
                  {opt.label}
                </label>
              ))}
            </div>
            <label className={`${labelClass} mt-3`} htmlFor="ar-known-val">
              {input.knownSide === 'width' ? 'Width' : 'Height'} (px)
            </label>
            <input
              id="ar-known-val"
              className={inputClass}
              value={input.knownValue}
              onChange={(e) => patch({ knownValue: e.target.value })}
              inputMode="decimal"
              placeholder={
                input.knownSide === 'width' ? 'e.g. 1920' : 'e.g. 1080'
              }
            />
            <FieldError message={errors.knownValue} />
          </div>
        </>
      )}

      <div className={outClass}>
        <p className={labelClass}>Aspect ratio (AR)</p>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div>
            <label className="text-xs text-muted-foreground" htmlFor="ar-out-w">
              AR width
            </label>
            <input
              id="ar-out-w"
              className={resultInputClass}
              readOnly
              disabled
              value={result ? String(result.arWidth) : ''}
            />
          </div>
          <span className="pt-5 text-sm font-semibold text-accent">:</span>
          <div>
            <label className="text-xs text-muted-foreground" htmlFor="ar-out-h">
              AR height
            </label>
            <input
              id="ar-out-h"
              className={resultInputClass}
              readOnly
              disabled
              value={result ? String(result.arHeight) : ''}
            />
          </div>
        </div>

        {result ? (
          <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">Ratio</dt>
              <dd className="font-semibold text-accent">{result.ratioLabel}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Decimal</dt>
              <dd className="font-medium tabular-nums">{result.decimal}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Resolution</dt>
              <dd className="font-medium tabular-nums">
                {result.width} × {result.height} px
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Orientation</dt>
              <dd className="font-medium capitalize">{result.orientation}</dd>
            </div>
            {result.closest ? (
              <div className="sm:col-span-2">
                <dt className="text-xs text-muted-foreground">
                  Closest common format
                </dt>
                <dd className="font-medium">
                  {result.closest.label}
                  <span className="font-normal text-muted-foreground">
                    {' '}
                    — {result.closest.use}
                    {result.closest.delta > 0.005
                      ? ` (Δ ${result.closest.delta.toFixed(4)})`
                      : ''}
                  </span>
                </dd>
              </div>
            ) : null}
            {result.wasRounded ? (
              <p className="sm:col-span-2 text-xs text-amber-700">
                Calculated dimension is not a whole pixel — shown with
                precision; round carefully if you need integer pixels.
              </p>
            ) : null}
          </dl>
        ) : null}
      </div>
    </div>
  );
}
