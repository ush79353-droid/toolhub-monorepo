'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  calculateFilamentWeightKgFromGeometry,
} from './calculation';
import {
  GUIDANCE_NOTE,
  MATERIALS,
  type MaterialId,
  type PcFieldErrors,
  type PrintingCostInput,
  type PrintingCostResult,
  type WeightMode,
  densityForMaterial,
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
  input: PrintingCostInput;
  errors: PcFieldErrors;
  result: PrintingCostResult | null;
  onChange: (next: PrintingCostInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

export function PrintingCostForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<PrintingCostInput>) =>
    onChange({ ...input, ...partial });

  const setMaterial = (material: MaterialId) => {
    if (input.densityManual) {
      patch({ material });
      return;
    }
    patch({
      material,
      density: String(densityForMaterial(material)),
    });
  };

  const setWeightMode = (weightMode: WeightMode) => {
    if (weightMode === input.weightMode) return;
    if (weightMode === 'manual') {
      // Seed manual weight from current auto estimate when possible
      const dens = Number(input.density);
      const dia = Number(input.diameterMm);
      const len = Number(input.lengthCm);
      let seed = input.weightKg;
      if (
        Number.isFinite(dens) &&
        dens > 0 &&
        Number.isFinite(dia) &&
        dia > 0 &&
        Number.isFinite(len) &&
        len > 0
      ) {
        const geo = calculateFilamentWeightKgFromGeometry(dens, dia, len);
        seed = String(Number(geo.weightKg.toPrecision(8)));
      }
      patch({ weightMode, weightKg: seed });
      return;
    }
    patch({ weightMode });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <Section
        title="Cost of material"
        open={input.materialOpen}
        onToggle={() => patch({ materialOpen: !input.materialOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="pc-mat">
            Material type
          </label>
          <select
            id="pc-mat"
            className={selectClass}
            value={input.material}
            onChange={(e) => setMaterial(e.target.value as MaterialId)}
          >
            {MATERIALS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id} — {m.fullName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="pc-dens">
            Density
          </label>
          <div className="grid grid-cols-[1fr_auto] items-center gap-2">
            <input
              id="pc-dens"
              className={inputClass}
              value={input.density}
              onChange={(e) =>
                patch({ density: e.target.value, densityManual: true })
              }
              inputMode="decimal"
            />
            <span className="text-sm text-muted-foreground">g/cm³</span>
          </div>
          <button
            type="button"
            className="mt-1 text-xs font-medium text-primary underline-offset-2 hover:underline"
            onClick={() =>
              patch({
                density: String(densityForMaterial(input.material)),
                densityManual: false,
              })
            }
          >
            Reset density to {input.material} default
          </button>
          <FieldError message={errors.density} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pc-dia">
            Filament diameter
          </label>
          <div className="grid grid-cols-[1fr_auto] items-center gap-2">
            <input
              id="pc-dia"
              className={inputClass}
              value={input.diameterMm}
              onChange={(e) => patch({ diameterMm: e.target.value })}
              inputMode="decimal"
            />
            <span className="text-sm text-muted-foreground">mm</span>
          </div>
          <FieldError message={errors.diameterMm} />
        </div>

        <div>
          <p className={labelClass}>Filament weight source</p>
          <div className="flex flex-wrap gap-4" role="radiogroup">
            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="radio"
                name="pc-wmode"
                checked={input.weightMode === 'auto'}
                onChange={() => setWeightMode('auto')}
              />
              From length (auto)
            </label>
            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="radio"
                name="pc-wmode"
                checked={input.weightMode === 'manual'}
                onChange={() => setWeightMode('manual')}
              />
              Manual weight
            </label>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="pc-len">
            Filament length
          </label>
          <div className="grid grid-cols-[1fr_auto] items-center gap-2">
            <input
              id="pc-len"
              className={inputClass}
              value={input.lengthCm}
              onChange={(e) => patch({ lengthCm: e.target.value })}
              inputMode="decimal"
              disabled={input.weightMode === 'manual'}
            />
            <span className="text-sm text-muted-foreground">cm</span>
          </div>
          <FieldError message={errors.lengthCm} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pc-wt">
            Filament weight
          </label>
          <div className="grid grid-cols-[1fr_auto] items-center gap-2">
            <input
              id="pc-wt"
              className={
                input.weightMode === 'auto' ? resultInputClass : inputClass
              }
              value={
                input.weightMode === 'auto' && result
                  ? String(Number(result.weightKg.toPrecision(8)))
                  : input.weightKg
              }
              onChange={(e) => patch({ weightKg: e.target.value })}
              inputMode="decimal"
              readOnly={input.weightMode === 'auto'}
              disabled={input.weightMode === 'auto'}
            />
            <span className="text-sm text-muted-foreground">kg</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {input.weightMode === 'auto'
              ? 'Calculated from density × π(r)² × length.'
              : 'Manual weight — length changes will not overwrite this value.'}
          </p>
          <FieldError message={errors.weightKg} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pc-price">
            Price (per kg)
          </label>
          <input
            id="pc-price"
            className={inputClass}
            value={input.pricePerKg}
            onChange={(e) => patch({ pricePerKg: e.target.value })}
            inputMode="decimal"
          />
          <div className="mt-2">
            <CurrencySelect
              id="pc-currency"
              value={input.currency}
              onChange={(currency: SupportedCurrency) => patch({ currency })}
              showDenominationNote
            />
          </div>
          <FieldError message={errors.pricePerKg} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pc-mcost">
            Material cost
          </label>
          <input
            id="pc-mcost"
            className={resultInputClass}
            value={result ? result.displayMaterialCost : ''}
            readOnly
            disabled
          />
        </div>
      </Section>

      <Section
        title="Labor cost"
        open={input.laborOpen}
        onToggle={() => patch({ laborOpen: !input.laborOpen })}
      >
        <div>
          <p className={labelClass}>Printing time</p>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-muted-foreground" htmlFor="pc-h">
                Hours
              </label>
              <input
                id="pc-h"
                className={inputClass}
                value={input.printHours}
                onChange={(e) => patch({ printHours: e.target.value })}
                inputMode="decimal"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground" htmlFor="pc-m">
                Minutes
              </label>
              <input
                id="pc-m"
                className={inputClass}
                value={input.printMinutes}
                onChange={(e) => patch({ printMinutes: e.target.value })}
                inputMode="decimal"
              />
            </div>
          </div>
          <FieldError message={errors.printTime} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pc-cph">
            Cost per hour
          </label>
          <input
            id="pc-cph"
            className={inputClass}
            value={input.costPerHour}
            onChange={(e) => patch({ costPerHour: e.target.value })}
            inputMode="decimal"
          />
          <FieldError message={errors.costPerHour} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pc-lcost">
            Labor cost
          </label>
          <input
            id="pc-lcost"
            className={resultInputClass}
            value={result ? result.displayLaborCost : ''}
            readOnly
            disabled
          />
        </div>
      </Section>

      <div className={outClass}>
        <p className="mb-3 text-[13px] font-semibold text-accent">Final price</p>
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="pc-markup">
              Markup
            </label>
            <div className="grid grid-cols-[1fr_auto] items-center gap-2">
              <input
                id="pc-markup"
                className={inputClass}
                value={input.markupPercent}
                onChange={(e) => patch({ markupPercent: e.target.value })}
                inputMode="decimal"
              />
              <span className="text-sm text-muted-foreground">%</span>
            </div>
            <FieldError message={errors.markupPercent} />
          </div>
          {result ? (
            <p className="text-xs text-muted-foreground">
              Base cost {result.displayBaseCost} (material + labor)
            </p>
          ) : null}
          <div>
            <label className={labelClass} htmlFor="pc-final">
              Final price
            </label>
            <input
              id="pc-final"
              className={resultInputClass}
              value={result ? result.displayFinalPrice : ''}
              readOnly
              disabled
            />
          </div>
        </div>
      </div>
    </div>
  );
}
