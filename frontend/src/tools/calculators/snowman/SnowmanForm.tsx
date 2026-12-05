'use client';

import {
  AREA_UNITS,
  DENSITY_PRESETS,
  DEPTH_UNITS,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  type AreaMode,
  type AreaShape,
  type BallCount,
  type CalcMode,
  type DensityPreset,
  type DriveDim,
  type RatioPreset,
  type SnowmanFieldErrors,
  type SnowmanInput,
  type SnowmanResult,
  type SunExposure,
  type WindLevel,
} from './types';
import { formatMass, formatMeters, formatVolume } from './calculation';
import { SnowmanPreview } from './SnowmanPreview';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: SnowmanInput;
  errors: SnowmanFieldErrors;
  result: SnowmanResult | null;
  onChange: (next: SnowmanInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/50 py-1.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums font-medium text-accent">{value}</span>
    </div>
  );
}

export function SnowmanForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<SnowmanInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Calculator mode</h3>
        <div className="mt-2 space-y-2 text-sm text-accent">
          <label className="flex items-start gap-2">
            <input
              type="radio"
              className="mt-1"
              checked={input.mode === 'build'}
              onChange={() => patch({ mode: 'build' as CalcMode })}
            />
            <span>
              <span className="font-medium">Build a snowman</span>
              <span className="block text-xs text-muted-foreground">
                Size first—see snow volume/mass required.
              </span>
            </span>
          </label>
          <label className="flex items-start gap-2">
            <input
              type="radio"
              className="mt-1"
              checked={input.mode === 'estimate'}
              onChange={() => patch({ mode: 'estimate' as CalcMode })}
            />
            <span>
              <span className="font-medium">Estimate from available snow</span>
              <span className="block text-xs text-muted-foreground">
                Scale the ratio to use all available snow volume.
              </span>
            </span>
          </label>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Available snow data</h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass}>Snow type (density)</label>
            <div className="space-y-1.5 text-sm">
              {DENSITY_PRESETS.map((d) => (
                <label key={d.id} className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={input.densityPreset === d.id}
                    onChange={() =>
                      patch({ densityPreset: d.id as DensityPreset })
                    }
                  />
                  {d.label}
                </label>
              ))}
            </div>
            {input.densityPreset === 'custom' ? (
              <div className="mt-2">
                <input
                  className={inputClass}
                  value={input.customDensity}
                  onChange={(e) => patch({ customDensity: e.target.value })}
                  placeholder="kg/m³"
                  inputMode="decimal"
                />
                <FieldError message={errors.customDensity} />
              </div>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">
                Preset densities are illustrative approximations.
              </p>
            )}
          </div>

          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <div>
              <label className={labelClass} htmlFor="sm-depth">
                Snow depth
              </label>
              <input
                id="sm-depth"
                className={inputClass}
                value={input.depth}
                onChange={(e) => patch({ depth: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.depth} />
            </div>
            <div>
              <label className={labelClass} htmlFor="sm-depth-u">
                Unit
              </label>
              <select
                id="sm-depth-u"
                className={selectClass}
                value={input.depthUnit}
                onChange={(e) =>
                  patch({ depthUnit: e.target.value as SnowmanInput['depthUnit'] })
                }
              >
                {DEPTH_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className={labelClass}>Snow-covered area</label>
            <div className="space-y-1.5 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={input.areaMode === 'known'}
                  onChange={() => patch({ areaMode: 'known' as AreaMode })}
                />
                I know it
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={input.areaMode === 'help'}
                  onChange={() => patch({ areaMode: 'help' as AreaMode })}
                />
                Help me calculate
              </label>
            </div>
            {input.areaMode === 'known' ? (
              <div className="mt-2 grid grid-cols-[1fr_5.5rem] gap-2">
                <input
                  className={inputClass}
                  value={input.areaKnown}
                  onChange={(e) => patch({ areaKnown: e.target.value })}
                  inputMode="decimal"
                />
                <select
                  className={selectClass}
                  value={input.areaUnit}
                  onChange={(e) =>
                    patch({ areaUnit: e.target.value as SnowmanInput['areaUnit'] })
                  }
                >
                  {AREA_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
                <div className="col-span-2">
                  <FieldError message={errors.areaKnown} />
                </div>
              </div>
            ) : (
              <div className="mt-2 space-y-2">
                <select
                  className={selectClass}
                  value={input.areaShape}
                  onChange={(e) =>
                    patch({ areaShape: e.target.value as AreaShape })
                  }
                >
                  <option value="rect">Rectangle (L × W)</option>
                  <option value="circle">Circle (πr²)</option>
                </select>
                <select
                  className={selectClass}
                  value={input.lengthUnit}
                  onChange={(e) =>
                    patch({
                      lengthUnit: e.target.value as SnowmanInput['lengthUnit'],
                    })
                  }
                >
                  {LENGTH_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
                {input.areaShape === 'rect' ? (
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <input
                        className={inputClass}
                        placeholder="Length"
                        value={input.length}
                        onChange={(e) => patch({ length: e.target.value })}
                      />
                      <FieldError message={errors.length} />
                    </div>
                    <div>
                      <input
                        className={inputClass}
                        placeholder="Width"
                        value={input.width}
                        onChange={(e) => patch({ width: e.target.value })}
                      />
                      <FieldError message={errors.width} />
                    </div>
                  </div>
                ) : (
                  <div>
                    <input
                      className={inputClass}
                      placeholder="Radius"
                      value={input.radius}
                      onChange={(e) => patch({ radius: e.target.value })}
                    />
                    <FieldError message={errors.radius} />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Snowman info</h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass}>Number of balls</label>
            <div className="flex gap-4 text-sm">
              {[2, 3].map((n) => (
                <label key={n} className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={input.ballCount === n}
                    onChange={() => patch({ ballCount: n as BallCount })}
                  />
                  {n === 2 ? 'Two' : 'Three'}
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className={labelClass}>Diameter ratio (small→large)</label>
            <select
              className={selectClass}
              value={input.ratioPreset}
              onChange={(e) =>
                patch({ ratioPreset: e.target.value as RatioPreset })
              }
            >
              <option value="1-2-3">1 : 2 : 3</option>
              <option value="3-5-8">3 : 5 : 8</option>
              <option value="custom">Custom</option>
            </select>
            {input.ratioPreset === 'custom' ? (
              <div className="mt-2 grid grid-cols-3 gap-2">
                <input
                  className={inputClass}
                  placeholder="A"
                  value={input.customRatioA}
                  onChange={(e) => patch({ customRatioA: e.target.value })}
                />
                <input
                  className={inputClass}
                  placeholder="B"
                  value={input.customRatioB}
                  onChange={(e) => patch({ customRatioB: e.target.value })}
                />
                {input.ballCount === 3 ? (
                  <input
                    className={inputClass}
                    placeholder="C"
                    value={input.customRatioC}
                    onChange={(e) => patch({ customRatioC: e.target.value })}
                  />
                ) : (
                  <span className="self-center text-xs text-muted-foreground">
                    A:B
                  </span>
                )}
              </div>
            ) : null}
          </div>
          <div className="grid grid-cols-[1fr_1fr_5.5rem] gap-2">
            <div>
              <label className={labelClass} htmlFor="sm-drive">
                Drive by
              </label>
              <select
                id="sm-drive"
                className={selectClass}
                value={input.driveDim}
                onChange={(e) =>
                  patch({ driveDim: e.target.value as DriveDim })
                }
              >
                <option value="height">Total height</option>
                <option value="small">Small Ø</option>
                {input.ballCount === 3 ? (
                  <option value="medium">Medium Ø</option>
                ) : null}
                <option value="large">Large Ø</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="sm-drive-v">
                Value
              </label>
              <input
                id="sm-drive-v"
                className={inputClass}
                value={input.driveValue}
                onChange={(e) => patch({ driveValue: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.driveValue} />
            </div>
            <div>
              <label className={labelClass} htmlFor="sm-dim-u">
                Unit
              </label>
              <select
                id="sm-dim-u"
                className={selectClass}
                value={input.dimUnit}
                onChange={(e) =>
                  patch({ dimUnit: e.target.value as SnowmanInput['dimUnit'] })
                }
              >
                {LENGTH_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Are you strong enough?
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Compare largest ball mass to a personal handling threshold—not a
          medical limit.
        </p>
        <div className="mt-2">
          <label className={labelClass} htmlFor="sm-lift">
            Handling threshold (kg)
          </label>
          <input
            id="sm-lift"
            className={inputClass}
            value={input.liftThresholdKg}
            onChange={(e) => patch({ liftThresholdKg: e.target.value })}
            inputMode="decimal"
          />
          <FieldError message={errors.liftThresholdKg} />
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Snowman&apos;s survival time
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Qualitative melt-risk band only—no guaranteed hours.
        </p>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="sm-temp">
              Ambient °C
            </label>
            <input
              id="sm-temp"
              className={inputClass}
              value={input.ambientC}
              onChange={(e) => patch({ ambientC: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.ambientC} />
          </div>
          <div>
            <label className={labelClass} htmlFor="sm-sun">
              Sun
            </label>
            <select
              id="sm-sun"
              className={selectClass}
              value={input.sun}
              onChange={(e) => patch({ sun: e.target.value as SunExposure })}
            >
              <option value="low">Low</option>
              <option value="moderate">Moderate</option>
              <option value="high">High</option>
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="sm-wind">
              Wind
            </label>
            <select
              id="sm-wind"
              className={selectClass}
              value={input.wind}
              onChange={(e) => patch({ wind: e.target.value as WindLevel })}
            >
              <option value="calm">Calm</option>
              <option value="breezy">Breezy</option>
              <option value="windy">Windy</option>
            </select>
          </div>
        </div>
      </div>

      <SnowmanPreview result={result} />

      <div className={outClass} aria-live="polite">
        {result ? (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">{result.summaryText}</p>
            <div className="space-y-0">
              <Stat
                label="Height"
                value={formatMeters(result.heightM, input.dimUnit)}
              />
              {result.balls.map((b) => (
                <Stat
                  key={b.label}
                  label={b.label}
                  value={`${formatMeters(b.diameterM, input.dimUnit)} · ${formatVolume(b.volumeM3)} · ${formatMass(b.massKg)}`}
                />
              ))}
              <Stat label="Total volume" value={formatVolume(result.totalVolumeM3)} />
              <Stat label="Total mass" value={formatMass(result.totalMassKg)} />
              <Stat
                label="Available snow"
                value={formatVolume(result.availableVolumeM3)}
              />
              <Stat
                label="Required snow"
                value={formatVolume(result.requiredVolumeM3)}
              />
              <Stat
                label="Sufficiency"
                value={
                  result.snowEnough
                    ? `${result.sufficiency.toFixed(2)}× (leftover ${formatVolume(result.leftoverVolumeM3)})`
                    : `short ${formatVolume(result.shortfallVolumeM3)}`
                }
              />
              <Stat label="Strength note" value={result.liftNote} />
              <Stat label="Survival band" value={result.survivalText} />
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter valid snow and snowman inputs to see results.
          </p>
        )}
      </div>
    </div>
  );
}
