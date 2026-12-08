'use client';

import { formatDualLength } from './calculation';
import {
  GUIDANCE_NOTE,
  type DiagonalUnit,
  type DistanceMode,
  type LengthUnit,
  type TvMountingHeightFieldErrors,
  type TvMountingHeightInput,
  type TvMountingHeightResult,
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
  input: TvMountingHeightInput;
  errors: TvMountingHeightFieldErrors;
  result: TvMountingHeightResult | null;
  onEdit: (patch: Partial<TvMountingHeightInput>) => void;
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

export function TvMountingHeightForm({
  input,
  errors,
  result,
  onEdit,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <Disclosure title="Watching parameters" defaultOpen>
        <div>
          <label className={labelClass} htmlFor="tvh-screen">
            Screen size
          </label>
          <div className="flex gap-2">
            <input
              id="tvh-screen"
              className={inputClass}
              value={input.screenSize}
              onChange={(e) => onEdit({ screenSize: e.target.value })}
              inputMode="decimal"
            />
            <select
              aria-label="Screen size unit"
              className={`${selectClass} max-w-[5.5rem]`}
              value={input.screenUnit}
              onChange={(e) =>
                onEdit({ screenUnit: e.target.value as DiagonalUnit })
              }
            >
              <option value="in">in</option>
              <option value="cm">cm</option>
            </select>
          </div>
          <FieldError message={errors.screenSize} />
        </div>

        <div>
          <label className={labelClass} htmlFor="tvh-wh">
            Watching height (WH)
          </label>
          <div className="flex gap-2">
            <input
              id="tvh-wh"
              className={inputClass}
              value={input.watchingHeight}
              onChange={(e) => onEdit({ watchingHeight: e.target.value })}
              inputMode="decimal"
            />
            <select
              aria-label="Watching height unit"
              className={`${selectClass} max-w-[5.5rem]`}
              value={input.watchingUnit}
              onChange={(e) =>
                onEdit({ watchingUnit: e.target.value as LengthUnit })
              }
            >
              <option value="cm">cm</option>
              <option value="in">in</option>
              <option value="m">m</option>
            </select>
          </div>
          <FieldError message={errors.watchingHeight} />
        </div>

        <div>
          <label className={labelClass} htmlFor="tvh-angle">
            Viewing angle
          </label>
          <div className="flex gap-2">
            <input
              id="tvh-angle"
              className={inputClass}
              value={input.viewingAngleDeg}
              onChange={(e) => onEdit({ viewingAngleDeg: e.target.value })}
              inputMode="decimal"
            />
            <span className="flex h-11 items-center text-sm text-muted-foreground">
              °
            </span>
          </div>
          <FieldError message={errors.viewingAngleDeg} />
        </div>

        <div>
          <label className={labelClass} htmlFor="tvh-tilt">
            Tilt angle (β)
          </label>
          <div className="flex gap-2">
            <input
              id="tvh-tilt"
              className={inputClass}
              value={input.tiltAngleDeg}
              onChange={(e) => onEdit({ tiltAngleDeg: e.target.value })}
              inputMode="decimal"
            />
            <span className="flex h-11 items-center text-sm text-muted-foreground">
              °
            </span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Physical screen tilt; positive tilts the face down toward the viewer.
          </p>
          <FieldError message={errors.tiltAngleDeg} />
        </div>

        <fieldset>
          <legend className={labelClass}>Watching distance options</legend>
          <div className="space-y-2">
            <label className="flex items-start gap-2 text-sm text-accent">
              <input
                type="radio"
                className="mt-1"
                checked={input.distanceMode === 'optimal'}
                onChange={() => onEdit({ distanceMode: 'optimal' as DistanceMode })}
              />
              <span>Use optimal watching distance</span>
            </label>
            <label className="flex items-start gap-2 text-sm text-accent">
              <input
                type="radio"
                className="mt-1"
                checked={input.distanceMode === 'custom'}
                onChange={() => onEdit({ distanceMode: 'custom' as DistanceMode })}
              />
              <span>Input your own distance</span>
            </label>
          </div>
          {input.distanceMode === 'optimal' && result ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Optimal D ≈ {formatDualLength(result.optimalDistanceM)}
            </p>
          ) : null}
          {input.distanceMode === 'custom' ? (
            <div className="mt-3">
              <label className={labelClass} htmlFor="tvh-dist">
                Custom watching distance
              </label>
              <div className="flex gap-2">
                <input
                  id="tvh-dist"
                  className={inputClass}
                  value={input.customDistance}
                  onChange={(e) => onEdit({ customDistance: e.target.value })}
                  inputMode="decimal"
                />
                <select
                  aria-label="Custom distance unit"
                  className={`${selectClass} max-w-[5.5rem]`}
                  value={input.customDistanceUnit}
                  onChange={(e) =>
                    onEdit({
                      customDistanceUnit: e.target.value as LengthUnit,
                    })
                  }
                >
                  <option value="cm">cm</option>
                  <option value="in">in</option>
                  <option value="m">m</option>
                </select>
              </div>
              <FieldError message={errors.customDistance} />
            </div>
          ) : null}
        </fieldset>
      </Disclosure>

      <Disclosure title="Mounting details" defaultOpen>
        <div>
          <label className={labelClass} htmlFor="tvh-center">
            TV height (TVH) — center
          </label>
          <input
            id="tvh-center"
            className={resultInputClass}
            readOnly
            value={result ? formatDualLength(result.tvCenterM) : ''}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="tvh-bottom">
            TV bottom-edge height
          </label>
          <input
            id="tvh-bottom"
            className={resultInputClass}
            readOnly
            value={result ? formatDualLength(result.tvBottomM) : ''}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="tvh-top">
            TV top-edge height
          </label>
          <input
            id="tvh-top"
            className={resultInputClass}
            readOnly
            value={result ? formatDualLength(result.tvTopM) : ''}
          />
        </div>
      </Disclosure>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Plan summary</h3>
        {result ? (
          <div className="mt-3 space-y-1.5 text-sm text-accent">
            <p>
              Distance:{' '}
              <span className="font-semibold tabular-nums">
                {formatDualLength(result.distanceM)}
              </span>{' '}
              <span className="text-xs text-muted-foreground">
                ({result.distanceMode})
              </span>
            </p>
            <p>
              Screen W×H:{' '}
              <span className="font-semibold tabular-nums">
                {formatDualLength(result.widthM)} ×{' '}
                {formatDualLength(result.heightM)}
              </span>
            </p>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter valid watching parameters to see mounting heights.
          </p>
        )}
      </div>
    </div>
  );
}
