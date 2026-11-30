'use client';

import type { ReactNode } from 'react';
import { ChevronDown, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  convertDiameterToMeters,
  convertLength,
  convertMetersToDiameter,
} from './calculation';
import {
  ARCH_TYPE_LABELS,
  BALLOON_KIND_LABELS,
  CLUSTER_SIZES,
  DIAMETER_PRESETS_IN,
  DIAMETER_UNIT_LABELS,
  DIAMETER_UNITS,
  GEOMETRY_LABELS,
  LENGTH_UNIT_LABELS,
  LENGTH_UNITS,
  createColorSlot,
  createMaterialLine,
  type ArchGeometry,
  type ArchType,
  type BalloonArchFieldErrors,
  type BalloonArchInput,
  type BalloonArchResult,
  type BalloonKind,
  type BalloonPricingMode,
  type ColorSlot,
  type DiameterUnit,
  type LengthUnit,
  type MaterialLine,
  type SectionId,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

function Section({
  id,
  title,
  open,
  onToggle,
  children,
}: {
  id: SectionId;
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-white">
      <button
        type="button"
        id={`ba-sec-${id}`}
        aria-expanded={open}
        aria-controls={`ba-panel-${id}`}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 px-3 py-3 text-left"
      >
        <span className="text-sm font-semibold text-accent">{title}</span>
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open ? (
        <div
          id={`ba-panel-${id}`}
          role="region"
          aria-labelledby={`ba-sec-${id}`}
          className="space-y-3 border-t border-border px-3 py-3"
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}

interface BalloonArchFormProps {
  input: BalloonArchInput;
  errors: BalloonArchFieldErrors;
  result: BalloonArchResult | null;
  onChange: (next: BalloonArchInput) => void;
}

export function BalloonArchForm({
  input,
  errors,
  result: _result,
  onChange,
}: BalloonArchFormProps) {
  void _result;
  const set = (patch: Partial<BalloonArchInput>) =>
    onChange({ ...input, ...patch });

  const toggle = (id: SectionId) =>
    set({
      openSections: {
        ...input.openSections,
        [id]: !input.openSections[id],
      },
    });

  const switchDimUnit = (next: LengthUnit) => {
    if (next === input.dimUnit) return;
    const h = Number(input.height.replace(/,/g, ''));
    const w = Number(input.width.replace(/,/g, ''));
    set({
      dimUnit: next,
      height: Number.isFinite(h)
        ? String(
            Number(convertLength(h, input.dimUnit, next).toPrecision(6)),
          )
        : input.height,
      width: Number.isFinite(w)
        ? String(
            Number(convertLength(w, input.dimUnit, next).toPrecision(6)),
          )
        : input.width,
    });
  };

  const switchDiameterUnit = (next: DiameterUnit) => {
    if (next === input.diameterUnit) return;
    const n = Number(input.balloonDiameter.replace(/,/g, ''));
    if (!Number.isFinite(n)) {
      set({ diameterUnit: next });
      return;
    }
    const meters = convertDiameterToMeters(n, input.diameterUnit);
    set({
      diameterUnit: next,
      balloonDiameter: String(
        Number(convertMetersToDiameter(meters, next).toPrecision(6)),
      ),
    });
  };

  const applyPresetIn = (inches: number) => {
    const meters = inches * 0.0254;
    set({
      balloonDiameter: String(
        Number(
          convertMetersToDiameter(meters, input.diameterUnit).toPrecision(6),
        ),
      ),
    });
  };

  const setColorCount = (n: '1' | '2' | '3' | '4') => {
    const count = Number(n);
    const defaults = [
      { label: 'Color A', hex: '#0d9488', percent: '100' },
      { label: 'Color B', hex: '#2563eb', percent: '0' },
      { label: 'Color C', hex: '#ca8a04', percent: '0' },
      { label: 'Color D', hex: '#db2777', percent: '0' },
    ];
    const equal = Math.floor(100 / count);
    const colors: ColorSlot[] = [];
    let rem = 100;
    for (let i = 0; i < count; i++) {
      const pct = i === count - 1 ? rem : equal;
      rem -= pct;
      const prev = input.colors[i];
      colors.push(
        createColorSlot({
          id: prev?.id,
          label: prev?.label ?? defaults[i]!.label,
          hex: prev?.hex ?? defaults[i]!.hex,
          percent: String(pct),
        }),
      );
    }
    set({ colorCount: n, colors });
  };

  const updateColor = (id: string, patch: Partial<ColorSlot>) => {
    set({
      colors: input.colors.map((c) =>
        c.id === id ? { ...c, ...patch } : c,
      ),
    });
  };

  const updateMaterial = (id: string, patch: Partial<MaterialLine>) => {
    set({
      materials: input.materials.map((m) =>
        m.id === id ? { ...m, ...patch } : m,
      ),
    });
  };

  const exportCsv = () => {
    const lines = [
      'section,name,value',
      `balloons,recommended,${_result?.recommendedBalloons ?? ''}`,
      `balloons,kind,${input.balloonKind}`,
      `balloons,diameter,${input.balloonDiameter} ${input.diameterUnit}`,
      ...input.colors.map(
        (c) => `color,${c.label},${c.percent}%`,
      ),
      `packs,perPack,${input.balloonsPerPack}`,
      ...input.materials.map(
        (m) => `material,${m.name},${m.quantity} @ ${m.unitPrice}`,
      ),
      `cost,balloon,${_result?.balloonCost ?? ''}`,
      `cost,materials,${_result?.materialsCost ?? ''}`,
      `cost,project,${_result?.totalProjectCost ?? ''}`,
    ];
    const blob = new Blob([lines.join('\n')], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'balloon-arch-plan.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-3">
      <Section
        id="size"
        title="Size of the balloon arch"
        open={input.openSections.size}
        onToggle={() => toggle('size')}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ba-height">
              Height
            </label>
            <FieldShell error={errors.height}>
              <input
                id="ba-height"
                className={inputClass}
                inputMode="decimal"
                value={input.height}
                onChange={(e) => set({ height: e.target.value })}
              />
            </FieldShell>
            {errors.height ? (
              <p className="mt-1 text-xs text-rose-600">{errors.height}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="ba-width">
              Width
            </label>
            <FieldShell error={errors.width}>
              <input
                id="ba-width"
                className={inputClass}
                inputMode="decimal"
                value={input.width}
                onChange={(e) => set({ width: e.target.value })}
              />
            </FieldShell>
            {errors.width ? (
              <p className="mt-1 text-xs text-rose-600">{errors.width}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="ba-dim-unit">
              Dimension unit
            </label>
            <select
              id="ba-dim-unit"
              className={selectClass}
              value={input.dimUnit}
              onChange={(e) => switchDimUnit(e.target.value as LengthUnit)}
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u} value={u}>
                  {LENGTH_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>
              Geometry model
              <InfoTooltip content="Half-ellipse uses Ramanujan circumference / 2. Semicircle uses πW/2 from width. Measured overrides with your centerline." />
            </label>
            <div className="flex flex-col gap-1.5">
              {(Object.keys(GEOMETRY_LABELS) as ArchGeometry[]).map((g) => (
                <label
                  key={g}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                    input.geometry === g
                      ? 'border-primary bg-primary/5 text-accent'
                      : 'border-border text-muted-foreground'
                  }`}
                >
                  <input
                    type="radio"
                    name="ba-geometry"
                    checked={input.geometry === g}
                    onChange={() => set({ geometry: g })}
                    className="accent-primary"
                  />
                  {GEOMETRY_LABELS[g]}
                </label>
              ))}
            </div>
          </div>
          {input.geometry === 'measured' ? (
            <div className="sm:col-span-2 grid gap-2 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="ba-measured">
                  Measured centerline length
                </label>
                <FieldShell error={errors.measuredLength}>
                  <input
                    id="ba-measured"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.measuredLength}
                    onChange={(e) => set({ measuredLength: e.target.value })}
                  />
                </FieldShell>
                {errors.measuredLength ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.measuredLength}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="ba-measured-unit">
                  Length unit
                </label>
                <select
                  id="ba-measured-unit"
                  className={selectClass}
                  value={input.measuredUnit}
                  onChange={(e) =>
                    set({ measuredUnit: e.target.value as LengthUnit })
                  }
                >
                  {LENGTH_UNITS.map((u) => (
                    <option key={u} value={u}>
                      {LENGTH_UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : null}
        </div>
      </Section>

      <Section
        id="type"
        title="Type of arch"
        open={input.openSections.type}
        onToggle={() => toggle('type')}
      >
        <div className="flex flex-col gap-2">
          {(Object.keys(ARCH_TYPE_LABELS) as ArchType[]).map((t) => (
            <label
              key={t}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                input.archType === t
                  ? 'border-primary bg-primary/5 text-accent'
                  : 'border-border text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                name="ba-arch-type"
                checked={input.archType === t}
                onChange={() => set({ archType: t })}
                className="accent-primary"
              />
              {ARCH_TYPE_LABELS[t]}
            </label>
          ))}
        </div>
        {input.archType === 'clustered' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="ba-cluster">
                Balloons per cluster
              </label>
              <select
                id="ba-cluster"
                className={selectClass}
                value={input.balloonsPerCluster}
                onChange={(e) => set({ balloonsPerCluster: e.target.value })}
              >
                {CLUSTER_SIZES.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              {errors.balloonsPerCluster ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.balloonsPerCluster}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="ba-csf">
                Cluster spacing factor
                <InfoTooltip content="Longitudinal spacing ≈ factor × diameter. Default 0.85 for modest overlap." />
              </label>
              <FieldShell error={errors.clusterSpacingFactor}>
                <input
                  id="ba-csf"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.clusterSpacingFactor}
                  onChange={(e) =>
                    set({ clusterSpacingFactor: e.target.value })
                  }
                />
              </FieldShell>
              {errors.clusterSpacingFactor ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.clusterSpacingFactor}
                </p>
              ) : null}
            </div>
          </div>
        ) : (
          <div>
            <label className={labelClass} htmlFor="ba-pack-factor">
              Packing factor k
              <InfoTooltip content="Spacing S = k × diameter. k=1 places balloons roughly diameter-to-diameter along the centerline." />
            </label>
            <FieldShell error={errors.packingFactor}>
              <input
                id="ba-pack-factor"
                className={inputClass}
                inputMode="decimal"
                value={input.packingFactor}
                onChange={(e) => set({ packingFactor: e.target.value })}
              />
            </FieldShell>
            {errors.packingFactor ? (
              <p className="mt-1 text-xs text-rose-600">{errors.packingFactor}</p>
            ) : null}
          </div>
        )}
      </Section>

      <Section
        id="balloons"
        title="Number of balloons"
        open={input.openSections.balloons}
        onToggle={() => toggle('balloons')}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ba-diameter">
              Inflated balloon diameter
            </label>
            <FieldShell error={errors.balloonDiameter}>
              <input
                id="ba-diameter"
                className={inputClass}
                inputMode="decimal"
                value={input.balloonDiameter}
                onChange={(e) => set({ balloonDiameter: e.target.value })}
              />
            </FieldShell>
            {errors.balloonDiameter ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.balloonDiameter}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="ba-d-unit">
              Diameter unit
            </label>
            <select
              id="ba-d-unit"
              className={selectClass}
              value={input.diameterUnit}
              onChange={(e) =>
                switchDiameterUnit(e.target.value as DiameterUnit)
              }
            >
              {DIAMETER_UNITS.map((u) => (
                <option key={u} value={u}>
                  {DIAMETER_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {DIAMETER_PRESETS_IN.map((inches) => (
            <button
              key={inches}
              type="button"
              className="rounded-full border border-border px-2.5 py-1 text-xs text-accent hover:bg-muted/30"
              onClick={() => applyPresetIn(inches)}
            >
              {inches}&quot;
            </button>
          ))}
        </div>
        <div>
          <label className={labelClass} htmlFor="ba-extra">
            Extra balloons (%)
          </label>
          <FieldShell error={errors.extraPercent}>
            <input
              id="ba-extra"
              className={inputClass}
              inputMode="decimal"
              value={input.extraPercent}
              onChange={(e) => set({ extraPercent: e.target.value })}
            />
          </FieldShell>
          {errors.extraPercent ? (
            <p className="mt-1 text-xs text-rose-600">{errors.extraPercent}</p>
          ) : null}
        </div>
      </Section>

      <Section
        id="price"
        title="Price"
        open={input.openSections.price}
        onToggle={() => toggle('price')}
      >
        <fieldset>
          <legend className={labelClass}>Balloon type</legend>
          <div className="flex flex-col gap-1.5">
            {(Object.keys(BALLOON_KIND_LABELS) as BalloonKind[]).map((k) => (
              <label
                key={k}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                  input.balloonKind === k
                    ? 'border-primary bg-primary/5 text-accent'
                    : 'border-border text-muted-foreground'
                }`}
              >
                <input
                  type="radio"
                  name="ba-kind"
                  checked={input.balloonKind === k}
                  onChange={() => set({ balloonKind: k })}
                  className="accent-primary"
                />
                {BALLOON_KIND_LABELS[k]}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className={labelClass}>Pricing mode</legend>
          <div className="flex flex-col gap-1.5">
            {(
              [
                ['individual', 'Individual balloons'],
                ['pack', 'Balloon packs'],
              ] as const
            ).map(([mode, label]) => (
              <label
                key={mode}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                  input.pricingMode === mode
                    ? 'border-primary bg-primary/5 text-accent'
                    : 'border-border text-muted-foreground'
                }`}
              >
                <input
                  type="radio"
                  name="ba-pricing"
                  checked={input.pricingMode === mode}
                  onChange={() =>
                    set({ pricingMode: mode as BalloonPricingMode })
                  }
                  className="accent-primary"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label className={labelClass} htmlFor="ba-currency">
            Currency
            <InfoTooltip content={CURRENCY_DENOMINATION_NOTE} />
          </label>
          <CurrencySelect
            id="ba-currency"
            value={input.currency}
            onChange={(currency: SupportedCurrency) => set({ currency })}
            aria-label="Display currency"
          />
        </div>
        {input.pricingMode === 'individual' ? (
          <div>
            <label className={labelClass} htmlFor="ba-price">
              Price per balloon
            </label>
            <FieldShell error={errors.pricePerBalloon}>
              <input
                id="ba-price"
                className={inputClass}
                inputMode="decimal"
                value={input.pricePerBalloon}
                onChange={(e) => set({ pricePerBalloon: e.target.value })}
              />
            </FieldShell>
            {errors.pricePerBalloon ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.pricePerBalloon}
              </p>
            ) : null}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="ba-bpp">
                Balloons per pack
              </label>
              <FieldShell error={errors.balloonsPerPack}>
                <input
                  id="ba-bpp"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.balloonsPerPack}
                  onChange={(e) => set({ balloonsPerPack: e.target.value })}
                />
              </FieldShell>
              {errors.balloonsPerPack ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.balloonsPerPack}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="ba-ppp">
                Price per pack
              </label>
              <FieldShell error={errors.pricePerPack}>
                <input
                  id="ba-ppp"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.pricePerPack}
                  onChange={(e) => set({ pricePerPack: e.target.value })}
                />
              </FieldShell>
              {errors.pricePerPack ? (
                <p className="mt-1 text-xs text-rose-600">{errors.pricePerPack}</p>
              ) : null}
            </div>
          </div>
        )}
      </Section>

      <Section
        id="colors"
        title="Balloon color planner (optional)"
        open={input.openSections.colors}
        onToggle={() => toggle('colors')}
      >
        <div>
          <label className={labelClass} htmlFor="ba-color-count">
            Number of colors
          </label>
          <select
            id="ba-color-count"
            className={selectClass}
            value={input.colorCount}
            onChange={(e) =>
              setColorCount(e.target.value as '1' | '2' | '3' | '4')
            }
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
        </div>
        <div className="space-y-2">
          {input.colors.slice(0, Number(input.colorCount)).map((c) => (
            <div
              key={c.id}
              className="grid gap-2 rounded-lg border border-border/70 p-2 sm:grid-cols-[1fr_auto_auto]"
            >
              <input
                className="h-11 rounded-lg border border-border px-3 text-sm"
                value={c.label}
                aria-label="Color label"
                onChange={(e) => updateColor(c.id, { label: e.target.value })}
              />
              <input
                type="color"
                className="h-11 w-14 cursor-pointer rounded-lg border border-border bg-white"
                value={c.hex}
                aria-label={`${c.label} swatch`}
                onChange={(e) => updateColor(c.id, { hex: e.target.value })}
              />
              <FieldShell error={errors.colors}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={c.percent}
                  aria-label={`${c.label} percent`}
                  onChange={(e) =>
                    updateColor(c.id, { percent: e.target.value })
                  }
                />
                <span className="pr-2 text-xs text-muted-foreground">%</span>
              </FieldShell>
            </div>
          ))}
        </div>
        {errors.colors ? (
          <p className="text-xs text-rose-600">{errors.colors}</p>
        ) : null}
      </Section>

      <Section
        id="materials"
        title="Supporting materials (optional)"
        open={input.openSections.materials}
        onToggle={() => toggle('materials')}
      >
        {input.materials.map((m) => (
          <div
            key={m.id}
            className="grid gap-2 rounded-lg border border-border/70 p-2 sm:grid-cols-[1fr_80px_100px_auto]"
          >
            <input
              className="h-11 rounded-lg border border-border px-3 text-sm"
              placeholder="Item name"
              value={m.name}
              onChange={(e) => updateMaterial(m.id, { name: e.target.value })}
            />
            <input
              className="h-11 rounded-lg border border-border px-3 text-sm tabular-nums"
              inputMode="numeric"
              placeholder="Qty"
              value={m.quantity}
              onChange={(e) =>
                updateMaterial(m.id, { quantity: e.target.value })
              }
            />
            <input
              className="h-11 rounded-lg border border-border px-3 text-sm tabular-nums"
              inputMode="decimal"
              placeholder="Price"
              value={m.unitPrice}
              onChange={(e) =>
                updateMaterial(m.id, { unitPrice: e.target.value })
              }
            />
            <button
              type="button"
              aria-label={`Remove ${m.name || 'material'}`}
              className="rounded-lg border border-border p-2 text-muted-foreground"
              onClick={() =>
                set({
                  materials: input.materials.filter((x) => x.id !== m.id),
                })
              }
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
        {errors.materials ? (
          <p className="text-xs text-rose-600">{errors.materials}</p>
        ) : null}
        <Button
          type="button"
          variant="outline"
          className="h-10 w-full"
          onClick={() =>
            set({
              materials: [
                ...input.materials,
                createMaterialLine({ name: 'Arch frame' }),
              ],
            })
          }
        >
          <Plus className="mr-1.5 h-4 w-4" />
          Add material
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-10 w-full"
          onClick={exportCsv}
        >
          Export plan (CSV)
        </Button>
      </Section>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
      <p className="text-xs text-muted-foreground">{CURRENCY_DENOMINATION_NOTE}</p>
    </div>
  );
}
