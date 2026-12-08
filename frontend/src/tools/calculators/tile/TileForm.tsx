'use client';

import {
  CURRENCY_DENOMINATION_NOTE,
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  formatSurfaceArea,
  formatTileDimensionsMm,
  formatTileQuantity,
} from './calculation';
import { LayoutPatternIllustration } from './TileDiagrams';
import {
  AREA_UNIT_LABEL,
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  LAYOUT_LABEL,
  LENGTH_UNIT_LABEL,
  PRICE_METHOD_LABEL,
  type AreaMode,
  type AreaUnit,
  type LayoutPattern,
  type LengthUnit,
  type PriceMethod,
  type TileFieldErrors,
  type TileInput,
  type TileResult,
  type WastagePreset,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const bannerClass =
  'rounded-lg border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs leading-relaxed text-accent';
const btnPrimary =
  'inline-flex h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-white hover:opacity-95';
const btnSecondary =
  'inline-flex h-11 items-center justify-center rounded-lg border border-border bg-white px-4 text-sm font-medium text-accent hover:bg-muted/40';
const selectInline =
  'h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none';

interface Props {
  input: TileInput;
  errors: TileFieldErrors;
  result: TileResult | null;
  onChange: (next: TileInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}

function LengthField({
  id,
  label,
  value,
  unit,
  error,
  onValue,
  onUnit,
}: {
  id: string;
  label: string;
  value: string;
  unit: LengthUnit;
  error?: string;
  onValue: (v: string) => void;
  onUnit: (u: LengthUnit) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onValue(e.target.value)}
          autoComplete="off"
        />
        <select
          className={selectInline}
          aria-label={`${label} unit`}
          value={unit}
          onChange={(e) => onUnit(e.target.value as LengthUnit)}
        >
          {(Object.keys(LENGTH_UNIT_LABEL) as LengthUnit[]).map((u) => (
            <option key={u} value={u}>
              {LENGTH_UNIT_LABEL[u]}
            </option>
          ))}
        </select>
      </div>
      {error ? (
        <p className="mt-1 text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TileForm({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: Props) {
  const set = (patch: Partial<TileInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
      <div className={bannerClass} role="note">
        Gap is grout spacing. Use a negative gap for overlap. Wastage is an
        optional planning allowance—area math does not guarantee install cuts.
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Tile Size</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <LengthField
            id="tile-len"
            label="Tile length"
            value={input.tileLength}
            unit={input.tileLengthUnit}
            error={errors.tileLength}
            onValue={(tileLength) => set({ tileLength })}
            onUnit={(tileLengthUnit) => set({ tileLengthUnit })}
          />
          <LengthField
            id="tile-wid"
            label="Tile width"
            value={input.tileWidth}
            unit={input.tileWidthUnit}
            error={errors.tileWidth}
            onValue={(tileWidth) => set({ tileWidth })}
            onUnit={(tileWidthUnit) => set({ tileWidthUnit })}
          />
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Area to Cover</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {(
            [
              ['dimensions', 'Use dimensions'],
              ['total-area', 'Use total area'],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              className={`h-10 rounded-lg border px-3 text-sm font-medium ${
                input.areaMode === mode
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border bg-white text-muted-foreground'
              }`}
              onClick={() => set({ areaMode: mode as AreaMode })}
            >
              {label}
            </button>
          ))}
        </div>
        {input.areaMode === 'dimensions' ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <LengthField
              id="surf-len"
              label="Length"
              value={input.surfaceLength}
              unit={input.surfaceLengthUnit}
              error={errors.surfaceLength}
              onValue={(surfaceLength) => set({ surfaceLength })}
              onUnit={(surfaceLengthUnit) => set({ surfaceLengthUnit })}
            />
            <LengthField
              id="surf-wid"
              label="Width"
              value={input.surfaceWidth}
              unit={input.surfaceWidthUnit}
              error={errors.surfaceWidth}
              onValue={(surfaceWidth) => set({ surfaceWidth })}
              onUnit={(surfaceWidthUnit) => set({ surfaceWidthUnit })}
            />
          </div>
        ) : (
          <div className="mt-3">
            <label className={labelClass} htmlFor="total-area">
              Total area
            </label>
            <div className={shellClass}>
              <input
                id="total-area"
                className={inputClass}
                inputMode="decimal"
                value={input.totalArea}
                onChange={(e) => set({ totalArea: e.target.value })}
              />
              <select
                className={selectInline}
                aria-label="Area unit"
                value={input.totalAreaUnit}
                onChange={(e) =>
                  set({ totalAreaUnit: e.target.value as AreaUnit })
                }
              >
                {(Object.keys(AREA_UNIT_LABEL) as AreaUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {AREA_UNIT_LABEL[u]}
                  </option>
                ))}
              </select>
            </div>
            {errors.totalArea ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.totalArea}
              </p>
            ) : null}
          </div>
        )}
      </div>

      <div className={sectionClass}>
        <LengthField
          id="gap"
          label="Gap size"
          value={input.gap}
          unit={input.gapUnit}
          error={errors.gap}
          onValue={(gap) => set({ gap })}
          onUnit={(gapUnit) => set({ gapUnit })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Tile grout spacing. Use a negative value for overlaps.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="wastage">
            Wastage allowance
          </label>
          <select
            id="wastage"
            className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm"
            value={input.wastagePreset}
            onChange={(e) =>
              set({ wastagePreset: e.target.value as WastagePreset })
            }
          >
            <option value="0">0%</option>
            <option value="5">5%</option>
            <option value="10">10%</option>
            <option value="15">15%</option>
            <option value="20">20%</option>
            <option value="custom">Custom</option>
          </select>
          {input.wastagePreset === 'custom' ? (
            <div className="mt-2">
              <div className={shellClass}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.wastageCustom}
                  onChange={(e) => set({ wastageCustom: e.target.value })}
                />
                <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                  %
                </span>
              </div>
            </div>
          ) : null}
          {errors.wastage ? (
            <p className="mt-1 text-xs text-destructive" role="alert">
              {errors.wastage}
            </p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Optional planning allowance for cuts and breakage.
            </p>
          )}
        </div>

        <div className={sectionClass}>
          <label className={labelClass} htmlFor="box">
            Box size (optional)
          </label>
          <div className={shellClass}>
            <input
              id="box"
              className={inputClass}
              inputMode="numeric"
              value={input.boxSize}
              onChange={(e) => set({ boxSize: e.target.value })}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              tiles/box
            </span>
          </div>
          {errors.boxSize ? (
            <p className="mt-1 text-xs text-destructive" role="alert">
              {errors.boxSize}
            </p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">Tiles per box</p>
          )}
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Price (optional)</h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="tile-currency">
              Currency
            </label>
            <CurrencySelect
              id="tile-currency"
              value={input.currency}
              onChange={(currency: SupportedCurrency) => set({ currency })}
            />
            <p className="mt-1 text-xs text-muted-foreground">
              {CURRENCY_DENOMINATION_NOTE}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="price">
                Price
              </label>
              <input
                id="price"
                className="h-11 w-full rounded-lg border border-border px-3 text-sm"
                inputMode="decimal"
                value={input.price}
                onChange={(e) => set({ price: e.target.value })}
              />
              {errors.price ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.price}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="price-method">
                Pricing method
              </label>
              <select
                id="price-method"
                className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm"
                value={input.priceMethod}
                onChange={(e) =>
                  set({ priceMethod: e.target.value as PriceMethod })
                }
              >
                {(Object.keys(PRICE_METHOD_LABEL) as PriceMethod[]).map((m) => (
                  <option key={m} value={m}>
                    {PRICE_METHOD_LABEL[m]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="text-sm font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => set({ showAdvanced: !input.showAdvanced })}
        >
          {input.showAdvanced ? 'Hide' : 'Show'} advanced layout estimate
        </button>
        {input.showAdvanced ? (
          <div className="mt-3 space-y-3">
            <p className="text-xs text-muted-foreground">
              Optional rectangular-edge estimate. Complex patterns still need
              extra cutting allowance—not an exact install count.
            </p>
            <label className={labelClass} htmlFor="layout">
              Layout pattern
            </label>
            <select
              id="layout"
              className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm"
              value={input.layoutPattern}
              onChange={(e) =>
                set({ layoutPattern: e.target.value as LayoutPattern })
              }
            >
              {(Object.keys(LAYOUT_LABEL) as LayoutPattern[]).map((p) => (
                <option key={p} value={p}>
                  {LAYOUT_LABEL[p]}
                </option>
              ))}
            </select>
            <LayoutPatternIllustration pattern={input.layoutPattern} />
          </div>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <button type="button" className={btnPrimary} onClick={onCalculate}>
          Calculate
        </button>
        <button type="button" className={btnSecondary} onClick={onClear}>
          Clear
        </button>
      </div>

      {result ? (
        <div className="space-y-3">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-emerald-900/70">
              Total tiles required
            </p>
            <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
              {formatTileQuantity(result.finalTiles)}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Base {formatTileQuantity(result.baseTiles)}
              {result.wastagePercent > 0
                ? ` + ${formatTileQuantity(result.wastageTiles)} wastage (${result.wastagePercent}%)`
                : ' (0% wastage)'}
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-white px-3 py-3">
              <p className="text-xs text-muted-foreground">Surface area</p>
              <p className="mt-1 text-sm font-semibold tabular-nums text-accent">
                {formatSurfaceArea(result.surfaceAreaM2)}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-white px-3 py-3">
              <p className="text-xs text-muted-foreground">Effective tile</p>
              <p className="mt-1 text-sm font-semibold tabular-nums text-accent">
                {formatTileDimensionsMm(
                  result.effectiveLengthMm,
                  result.effectiveWidthMm,
                )}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-white px-3 py-3">
              <p className="text-xs text-muted-foreground">Boxes</p>
              <p className="mt-1 text-sm font-semibold tabular-nums text-accent">
                {result.boxesRequired != null
                  ? formatTileQuantity(result.boxesRequired)
                  : '—'}
              </p>
              {result.extraTiles != null ? (
                <p className="text-xs text-muted-foreground">
                  {formatTileQuantity(result.extraTiles)} extras from full boxes
                </p>
              ) : null}
            </div>
          </div>

          {result.materialCost != null && result.priceMethod != null ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-3">
              <p className="text-xs text-muted-foreground">
                Estimated material cost ({PRICE_METHOD_LABEL[result.priceMethod]}
                )
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
                {formatCurrencyValue(result.materialCost, result.currency)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Excludes labor, adhesive, and grout.
              </p>
            </div>
          ) : null}

          {result.layout ? (
            <div className={sectionClass}>
              <p className="text-sm font-semibold text-accent">
                Advanced layout estimate
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {result.layout.note}
              </p>
              <p className="mt-2 text-sm tabular-nums text-accent">
                Across length ≈ {result.layout.tilesAcrossLength} · across width
                ≈ {result.layout.tilesAcrossWidth} · estimate{' '}
                {formatTileQuantity(result.layout.fullTilesEstimate)} tiles
              </p>
            </div>
          ) : null}

          <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-border bg-white px-3 py-3 font-mono text-[11px] text-accent">
            {result.formulaText}
          </pre>
          <p className="text-xs text-muted-foreground">
            {result.assumptionsNote}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">{EMPTY_RESULT_MESSAGE}</p>
      )}
    </div>
  );
}
