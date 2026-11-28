'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  convertInchesToLength,
  convertLength,
  formatMeasurement,
} from './calculation';
import { BindingDiagram } from './BindingDiagram';
import {
  BIAS_METHOD_LABELS,
  BINDING_TYPE_LABELS,
  FABRIC_WIDTH_PRESETS_IN,
  INCREMENT_LABELS,
  LENGTH_UNIT_LABELS,
  LENGTH_UNITS,
  QUILT_PRESETS,
  type BiasCuttingMethod,
  type BindingType,
  type LengthUnit,
  type PurchaseIncrement,
  type QuiltBindingFieldErrors,
  type QuiltBindingInput,
  type QuiltBindingResult,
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
    <div className="rounded-xl border border-border bg-muted/10">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-semibold text-accent"
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="text-muted-foreground" aria-hidden>
          {open ? '−' : '+'}
        </span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-border px-3 py-3">{children}</div>
      ) : null}
    </div>
  );
}

interface QuiltBindingFormProps {
  input: QuiltBindingInput;
  errors: QuiltBindingFieldErrors;
  result: QuiltBindingResult | null;
  onChange: (next: QuiltBindingInput) => void;
  sectionOpen: { dims: boolean; binding: boolean; advanced: boolean };
  onSectionToggle: (key: 'dims' | 'binding' | 'advanced') => void;
}

export function QuiltBindingForm({
  input,
  errors,
  result,
  onChange,
  sectionOpen,
  onSectionToggle,
}: QuiltBindingFormProps) {
  const set = (patch: Partial<QuiltBindingInput>) =>
    onChange({ ...input, ...patch });
  const u = input.unit;
  const dash = '—';

  const switchUnit = (next: LengthUnit) => {
    if (next === input.unit) return;
    const fields: (keyof QuiltBindingInput)[] = [
      'quiltWidth',
      'quiltLength',
      'stripWidth',
      'fabricWidth',
      'additionalAllowance',
      'joiningLoss',
    ];
    const patch: Partial<QuiltBindingInput> = { unit: next };
    for (const key of fields) {
      const raw = String(input[key] ?? '').trim();
      if (!raw) continue;
      const n = Number(raw.replace(/,/g, ''));
      if (!Number.isFinite(n)) continue;
      patch[key] = String(
        Number(convertLength(n, input.unit, next).toFixed(4)),
      ) as never;
    }
    set(patch);
  };

  const applyPreset = (widthIn: number, lengthIn: number) => {
    set({
      quiltWidth: String(
        Number(convertInchesToLength(widthIn, input.unit).toFixed(2)),
      ),
      quiltLength: String(
        Number(convertInchesToLength(lengthIn, input.unit).toFixed(2)),
      ),
    });
  };

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        P = 2(W+L), Lb = P+A. Straight-grain joins strips across WOF with loss J.
        Bias continuous uses √(Lb·S)×1.15 cutting square (documented estimate).
      </p>

      <div>
        <label htmlFor="qb-unit" className={labelClass}>
          Units
        </label>
        <select
          id="qb-unit"
          className={`${selectClass} max-w-[140px]`}
          value={input.unit}
          onChange={(e) => switchUnit(e.target.value as LengthUnit)}
        >
          {LENGTH_UNITS.map((unit) => (
            <option key={unit} value={unit}>
              {LENGTH_UNIT_LABELS[unit]}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {QUILT_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => applyPreset(p.widthIn, p.lengthIn)}
            className="rounded-md border border-border bg-white px-2 py-1 text-xs font-medium text-accent hover:bg-muted/30"
          >
            {p.label}
          </button>
        ))}
      </div>

      <BindingDiagram
        bindingType={input.bindingType}
        quiltLabel={
          input.quiltWidth && input.quiltLength
            ? `${input.quiltWidth} × ${input.quiltLength} ${u}`
            : dash
        }
        perimeterLabel={
          result ? formatMeasurement(result.perimeterIn, u) : dash
        }
        bindingLabel={
          result
            ? formatMeasurement(result.requiredBindingLengthIn, u)
            : dash
        }
        stripLabel={
          result
            ? formatMeasurement(result.stripWidthIn, u)
            : input.stripWidth
              ? `${input.stripWidth} ${u}`
              : dash
        }
      />

      <Section
        title="Quilt Dimensions"
        open={sectionOpen.dims}
        onToggle={() => onSectionToggle('dims')}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="qb-width" className={labelClass}>
              Quilt width
            </label>
            <FieldShell error={errors.quiltWidth}>
              <input
                id="qb-width"
                className={inputClass}
                inputMode="decimal"
                value={input.quiltWidth}
                aria-invalid={Boolean(errors.quiltWidth)}
                onChange={(e) => set({ quiltWidth: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">{u}</span>
            </FieldShell>
            {errors.quiltWidth ? (
              <p className="mt-1 text-xs text-rose-600">{errors.quiltWidth}</p>
            ) : null}
          </div>
          <div>
            <label htmlFor="qb-length" className={labelClass}>
              Quilt length
            </label>
            <FieldShell error={errors.quiltLength}>
              <input
                id="qb-length"
                className={inputClass}
                inputMode="decimal"
                value={input.quiltLength}
                aria-invalid={Boolean(errors.quiltLength)}
                onChange={(e) => set({ quiltLength: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">{u}</span>
            </FieldShell>
            {errors.quiltLength ? (
              <p className="mt-1 text-xs text-rose-600">{errors.quiltLength}</p>
            ) : null}
          </div>
        </div>
      </Section>

      <Section
        title="Binding Details"
        open={sectionOpen.binding}
        onToggle={() => onSectionToggle('binding')}
      >
        <fieldset>
          <legend className={labelClass}>Binding type</legend>
          <div className="flex flex-wrap gap-2">
            {(['straight', 'bias'] as const).map((t) => (
              <label
                key={t}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                  input.bindingType === t
                    ? 'border-primary bg-primary/5 text-accent'
                    : 'border-border bg-white text-muted-foreground'
                }`}
              >
                <input
                  type="radio"
                  name="binding-type"
                  checked={input.bindingType === t}
                  onChange={() => set({ bindingType: t as BindingType })}
                  className="accent-primary"
                />
                {BINDING_TYPE_LABELS[t]}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="qb-strip" className={labelClass}>
            Width of strips
            <InfoTooltip
              label="Strip width"
              text="Finished cut width of each binding strip (often 2–2.5 in before folding)."
            />
          </label>
          <FieldShell error={errors.stripWidth}>
            <input
              id="qb-strip"
              className={inputClass}
              inputMode="decimal"
              value={input.stripWidth}
              aria-invalid={Boolean(errors.stripWidth)}
              onChange={(e) => set({ stripWidth: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.stripWidth ? (
            <p className="mt-1 text-xs text-rose-600">{errors.stripWidth}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="qb-fabric" className={labelClass}>
            Width of fabric
            <InfoTooltip
              label="Fabric width"
              text="Usable width of fabric (WOF) for straight strips or bias planning."
            />
          </label>
          <div className="mb-2 flex flex-wrap gap-1.5">
            {FABRIC_WIDTH_PRESETS_IN.map((inches) => (
              <button
                key={inches}
                type="button"
                onClick={() =>
                  set({
                    fabricWidth: String(
                      Number(
                        convertInchesToLength(inches, input.unit).toFixed(4),
                      ),
                    ),
                  })
                }
                className="rounded-md border border-border bg-white px-2 py-1 text-xs font-medium text-accent hover:bg-muted/30"
              >
                {inches}&quot;
              </button>
            ))}
          </div>
          <FieldShell error={errors.fabricWidth}>
            <input
              id="qb-fabric"
              className={inputClass}
              inputMode="decimal"
              value={input.fabricWidth}
              aria-invalid={Boolean(errors.fabricWidth)}
              onChange={(e) => set({ fabricWidth: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.fabricWidth ? (
            <p className="mt-1 text-xs text-rose-600">{errors.fabricWidth}</p>
          ) : null}
        </div>

        {input.bindingType === 'bias' ? (
          <div>
            <label htmlFor="qb-bias-method" className={labelClass}>
              Bias cutting method
            </label>
            <select
              id="qb-bias-method"
              className={selectClass}
              value={input.biasCuttingMethod}
              onChange={(e) =>
                set({
                  biasCuttingMethod: e.target.value as BiasCuttingMethod,
                })
              }
            >
              {(Object.keys(BIAS_METHOD_LABELS) as BiasCuttingMethod[]).map(
                (k) => (
                  <option key={k} value={k}>
                    {BIAS_METHOD_LABELS[k]}
                  </option>
                ),
              )}
            </select>
          </div>
        ) : null}
      </Section>

      <Section
        title="Advanced"
        open={sectionOpen.advanced}
        onToggle={() => onSectionToggle('advanced')}
      >
        <div>
          <label htmlFor="qb-allow" className={labelClass}>
            Additional binding allowance
            <InfoTooltip
              label="Allowance"
              text="Extra length for corners, joins, and finishing — not a universal constant. Default 12 in."
            />
          </label>
          <FieldShell error={errors.additionalAllowance}>
            <input
              id="qb-allow"
              className={inputClass}
              inputMode="decimal"
              value={input.additionalAllowance}
              aria-invalid={Boolean(errors.additionalAllowance)}
              onChange={(e) => set({ additionalAllowance: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.additionalAllowance ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.additionalAllowance}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="qb-join" className={labelClass}>
            Joining loss per seam
            <InfoTooltip
              label="Joining loss"
              text="Length lost at each strip join (diagonal joins often ≈ strip width). Used for straight and individual bias."
            />
          </label>
          <FieldShell error={errors.joiningLoss}>
            <input
              id="qb-join"
              className={inputClass}
              inputMode="decimal"
              value={input.joiningLoss}
              aria-invalid={Boolean(errors.joiningLoss)}
              onChange={(e) => set({ joiningLoss: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.joiningLoss ? (
            <p className="mt-1 text-xs text-rose-600">{errors.joiningLoss}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="qb-inc" className={labelClass}>
            Purchase increment
          </label>
          <select
            id="qb-inc"
            className={selectClass}
            value={input.purchaseIncrement}
            onChange={(e) =>
              set({
                purchaseIncrement: e.target.value as PurchaseIncrement,
              })
            }
          >
            {(Object.keys(INCREMENT_LABELS) as PurchaseIncrement[]).map(
              (k) => (
                <option key={k} value={k}>
                  {INCREMENT_LABELS[k]}
                </option>
              ),
            )}
          </select>
        </div>
      </Section>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </form>
  );
}
