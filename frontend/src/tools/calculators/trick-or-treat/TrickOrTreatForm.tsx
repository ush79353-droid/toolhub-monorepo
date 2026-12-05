'use client';

import {
  CANDY_SIZE_PRESETS,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  VOLUME_UNITS,
  type CalcMode,
  type CandySizePreset,
  type CandyType,
  type ContainerShape,
  type ContainerType,
  type Decoration,
  type TotFieldErrors,
  type TrickOrTreatInput,
  type TrickOrTreatResult,
  type WeatherStyle,
} from './types';
import { formatMoney } from './calculation';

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
  input: TrickOrTreatInput;
  errors: TotFieldErrors;
  result: TrickOrTreatResult | null;
  onChange: (next: TrickOrTreatInput) => void;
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

export function TrickOrTreatForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<TrickOrTreatInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2 text-xs text-amber-950">
        Plan Halloween candy by expected visitors or estimate pieces already in a
        bowl. Friendly planning tool—attendance still depends on your
        neighborhood.
      </div>
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          What do you want to know?
        </h3>
        <div className="mt-2 space-y-2 text-sm">
          <label className="flex items-start gap-2">
            <input
              type="radio"
              className="mt-1"
              checked={input.mode === 'need'}
              onChange={() => patch({ mode: 'need' as CalcMode })}
            />
            <span>
              <span className="font-medium">How much candy I need</span>
              <span className="block text-xs text-muted-foreground">
                Purchase plan from expected visitors.
              </span>
            </span>
          </label>
          <label className="flex items-start gap-2">
            <input
              type="radio"
              className="mt-1"
              checked={input.mode === 'container'}
              onChange={() => patch({ mode: 'container' as CalcMode })}
            />
            <span>
              <span className="font-medium">How much candy is in my container</span>
              <span className="block text-xs text-muted-foreground">
                Approximate pieces from bowl dimensions.
              </span>
            </span>
          </label>
        </div>
      </div>

      {input.mode === 'need' ? (
        <div className="space-y-4">
          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Find out how much candy you need
            </h3>
            <div className="mt-3 space-y-3">
              <div>
                <label className={labelClass} htmlFor="tot-visitors">
                  Expected trick-or-treaters
                </label>
                <input
                  id="tot-visitors"
                  className={inputClass}
                  value={input.visitors}
                  onChange={(e) => patch({ visitors: e.target.value })}
                  inputMode="numeric"
                />
                <FieldError message={errors.visitors} />
              </div>
              <div>
                <label className={labelClass}>Decoration type</label>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      checked={input.decoration === 'generally'}
                      onChange={() =>
                        patch({ decoration: 'generally' as Decoration })
                      }
                    />
                    Generally decorated
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      checked={input.decoration === 'minimally'}
                      onChange={() =>
                        patch({ decoration: 'minimally' as Decoration })
                      }
                    />
                    Minimally decorated
                  </label>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Context only—does not auto-change visitor count. Adjust
                  visitors yourself if kids may skip a quiet house.
                </p>
              </div>
              <div>
                <label className={labelClass}>Weather style</label>
                <div className="space-y-1 text-sm">
                  {(
                    [
                      ['pleasant', 'Very pleasant'],
                      ['unpredictable', 'Unpredictable'],
                      ['inhospitable', 'Inhospitable'],
                    ] as const
                  ).map(([id, label]) => (
                    <label key={id} className="flex items-center gap-2">
                      <input
                        type="radio"
                        checked={input.weather === id}
                        onChange={() =>
                          patch({ weather: id as WeatherStyle })
                        }
                      />
                      {label}
                    </label>
                  ))}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Optional context—no automatic weather multiplier is applied.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="tot-ppc">
                    Candy pieces per child
                  </label>
                  <input
                    id="tot-ppc"
                    className={inputClass}
                    value={input.piecesPerChild}
                    onChange={(e) =>
                      patch({ piecesPerChild: e.target.value })
                    }
                    inputMode="numeric"
                  />
                  <FieldError message={errors.piecesPerChild} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="tot-type">
                    Candy type
                  </label>
                  <select
                    id="tot-type"
                    className={selectClass}
                    value={input.candyType}
                    onChange={(e) =>
                      patch({ candyType: e.target.value as CandyType })
                    }
                  >
                    <option value="wrapped">Individually wrapped</option>
                    <option value="chocolate">Chocolate</option>
                    <option value="gummies">Gummies</option>
                    <option value="hard">Hard candy</option>
                    <option value="mixed">Mixed candy</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass} htmlFor="tot-reserve">
                    Extra candy buffer (%)
                  </label>
                  <input
                    id="tot-reserve"
                    className={inputClass}
                    value={input.reservePercent}
                    onChange={(e) =>
                      patch({ reservePercent: e.target.value })
                    }
                    inputMode="decimal"
                  />
                  <FieldError message={errors.reservePercent} />
                </div>
              </div>
            </div>
          </div>

          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">Budget & packs</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="tot-bpc">
                  Budget per child
                </label>
                <input
                  id="tot-bpc"
                  className={inputClass}
                  value={input.budgetPerChild}
                  onChange={(e) => patch({ budgetPerChild: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.budgetPerChild} />
              </div>
              <div>
                <label className={labelClass} htmlFor="tot-cur">
                  Currency label
                </label>
                <input
                  id="tot-cur"
                  className={inputClass}
                  value={input.currency}
                  onChange={(e) => patch({ currency: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="tot-price">
                  Pack price
                </label>
                <input
                  id="tot-price"
                  className={inputClass}
                  value={input.packPrice}
                  onChange={(e) => patch({ packPrice: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.packPrice} />
              </div>
              <div>
                <label className={labelClass} htmlFor="tot-ppp">
                  Pieces per pack
                </label>
                <input
                  id="tot-ppp"
                  className={inputClass}
                  value={input.piecesPerPack}
                  onChange={(e) => patch({ piecesPerPack: e.target.value })}
                  inputMode="numeric"
                />
                <FieldError message={errors.piecesPerPack} />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Estimate candy in your container
          </h3>
          <div className="mt-3 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="tot-ctype">
                  Container type
                </label>
                <select
                  id="tot-ctype"
                  className={selectClass}
                  value={input.containerType}
                  onChange={(e) =>
                    patch({
                      containerType: e.target.value as ContainerType,
                    })
                  }
                >
                  <option value="bowl">Bowl</option>
                  <option value="bucket">Bucket</option>
                  <option value="jar">Jar</option>
                  <option value="box">Box</option>
                  <option value="bag">Bag</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="tot-shape">
                  Shape / volume
                </label>
                <select
                  id="tot-shape"
                  className={selectClass}
                  value={input.containerShape}
                  onChange={(e) =>
                    patch({
                      containerShape: e.target.value as ContainerShape,
                    })
                  }
                >
                  <option value="cylinder">Cylinder (diameter × height)</option>
                  <option value="rect">Box (L × W × H)</option>
                  <option value="direct">I know the volume</option>
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass}>Length unit</label>
              <select
                className={selectClass}
                value={input.lengthUnit}
                onChange={(e) =>
                  patch({
                    lengthUnit: e.target
                      .value as TrickOrTreatInput['lengthUnit'],
                  })
                }
              >
                {LENGTH_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>

            {input.containerShape === 'direct' ? (
              <div className="grid grid-cols-[1fr_5.5rem] gap-2">
                <input
                  className={inputClass}
                  placeholder="Volume"
                  value={input.directVolume}
                  onChange={(e) => patch({ directVolume: e.target.value })}
                />
                <select
                  className={selectClass}
                  value={input.volumeUnit}
                  onChange={(e) =>
                    patch({
                      volumeUnit: e.target
                        .value as TrickOrTreatInput['volumeUnit'],
                    })
                  }
                >
                  {VOLUME_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
                <div className="col-span-2">
                  <FieldError message={errors.directVolume} />
                </div>
              </div>
            ) : input.containerShape === 'rect' ? (
              <div className="grid grid-cols-3 gap-2">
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
                <div>
                  <input
                    className={inputClass}
                    placeholder="Height"
                    value={input.height}
                    onChange={(e) => patch({ height: e.target.value })}
                  />
                  <FieldError message={errors.height} />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <input
                    className={inputClass}
                    placeholder="Diameter"
                    value={input.diameter}
                    onChange={(e) => patch({ diameter: e.target.value })}
                  />
                  <FieldError message={errors.diameter} />
                </div>
                <div>
                  <input
                    className={inputClass}
                    placeholder="Height"
                    value={input.height}
                    onChange={(e) => patch({ height: e.target.value })}
                  />
                  <FieldError message={errors.height} />
                </div>
              </div>
            )}

            <div>
              <label className={labelClass} htmlFor="tot-csize">
                Candy size
              </label>
              <select
                id="tot-csize"
                className={selectClass}
                value={input.candySize}
                onChange={(e) =>
                  patch({ candySize: e.target.value as CandySizePreset })
                }
              >
                {CANDY_SIZE_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
              {input.candySize === 'custom' ? (
                <div className="mt-2 grid grid-cols-3 gap-2">
                  <input
                    className={inputClass}
                    placeholder="L"
                    value={input.candyL}
                    onChange={(e) => patch({ candyL: e.target.value })}
                  />
                  <input
                    className={inputClass}
                    placeholder="W"
                    value={input.candyW}
                    onChange={(e) => patch({ candyW: e.target.value })}
                  />
                  <input
                    className={inputClass}
                    placeholder="H"
                    value={input.candyH}
                    onChange={(e) => patch({ candyH: e.target.value })}
                  />
                </div>
              ) : null}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="tot-pack">
                  Packing efficiency (%)
                </label>
                <input
                  id="tot-pack"
                  className={inputClass}
                  value={input.packingPercent}
                  onChange={(e) =>
                    patch({ packingPercent: e.target.value })
                  }
                  inputMode="decimal"
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  Air gaps between pieces—typically well below 100%.
                </p>
                <FieldError message={errors.packingPercent} />
              </div>
              <div>
                <label className={labelClass} htmlFor="tot-meas">
                  Measured count (optional)
                </label>
                <input
                  id="tot-meas"
                  className={inputClass}
                  value={input.measuredCount}
                  onChange={(e) => patch({ measuredCount: e.target.value })}
                  inputMode="numeric"
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  Overrides the volume estimate when set.
                </p>
                <FieldError message={errors.measuredCount} />
              </div>
              <div>
                <label className={labelClass} htmlFor="tot-serve">
                  Pieces per child (serving)
                </label>
                <input
                  id="tot-serve"
                  className={inputClass}
                  value={input.servePiecesPerChild}
                  onChange={(e) =>
                    patch({ servePiecesPerChild: e.target.value })
                  }
                  inputMode="numeric"
                />
                <FieldError message={errors.servePiecesPerChild} />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={outClass} aria-live="polite">
        {result?.need ? (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{result.summaryText}</p>
            <Stat label="Visitors" value={String(result.need.visitors)} />
            <Stat
              label="Base pieces"
              value={String(result.need.basePieces)}
            />
            <Stat
              label="Reserve"
              value={`${result.need.reservePieces.toFixed(1)} (${result.need.reservePercent}%)`}
            />
            <Stat
              label="Final requirement"
              value={String(result.need.finalPieces)}
            />
            <Stat
              label="Packs to buy"
              value={String(result.need.requiredPacks)}
            />
            <Stat
              label="Purchased pieces"
              value={String(result.need.purchasedPieces)}
            />
            <Stat
              label="Leftover pieces"
              value={String(result.need.remainingPieces)}
            />
            <Stat
              label="Budget by child plan"
              value={formatMoney(
                result.need.estimatedBudgetByChild,
                result.need.currency
              )}
            />
            <Stat
              label="Pack purchase cost"
              value={formatMoney(
                result.need.totalPurchaseCost,
                result.need.currency
              )}
            />
            <Stat
              label="Cost per visitor (packs)"
              value={
                result.need.costPerVisitor != null
                  ? formatMoney(
                      result.need.costPerVisitor,
                      result.need.currency
                    )
                  : '—'
              }
            />
          </div>
        ) : result?.container ? (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{result.summaryText}</p>
            <Stat
              label="Container volume"
              value={`${result.container.volumeCm3.toFixed(0)} cm³`}
            />
            <Stat
              label="Candy piece volume"
              value={`${result.container.candyVolumeCm3.toFixed(2)} cm³`}
            />
            <Stat
              label="Estimated pieces"
              value={String(result.container.estimatedCount)}
            />
            <Stat
              label="Count used"
              value={`${result.container.usedCount}${result.container.measuredOverride ? ' (measured)' : ''}`}
            />
            <Stat
              label="Children served"
              value={String(result.container.childrenServed)}
            />
            <Stat
              label="Leftover pieces"
              value={String(result.container.leftoverPieces)}
            />
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter valid inputs to see your Halloween candy plan.
          </p>
        )}
      </div>
    </div>
  );
}
