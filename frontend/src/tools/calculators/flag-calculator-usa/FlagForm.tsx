'use client';

import type { ReactNode } from 'react';
import { formatMeasure } from './calculation';
import { FlagPreview } from './FlagPreview';
import {
  FLAG_COEFF,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  LENGTH_UNIT_LABELS,
  type FlagFieldErrors,
  type FlagInput,
  type FlagResult,
  type LengthUnit,
} from './types';
import { reexpressInputUnit, syncPairedDraft } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 rounded-l-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const unitSelectClass =
  'h-11 shrink-0 rounded-r-lg border border-l-0 border-border bg-muted/30 px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm tabular-nums text-accent';
const checkClass =
  'h-4 w-4 rounded border-border text-primary focus:ring-ring';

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

interface Props {
  input: FlagInput;
  errors: FlagFieldErrors;
  result: FlagResult | null;
  onChange: (next: FlagInput) => void;
}

export function FlagForm({ input, errors, result, onChange }: Props) {
  const commit = (next: FlagInput) => onChange(syncPairedDraft(next));

  const set = (patch: Partial<FlagInput>) =>
    commit({ ...input, ...patch });

  const changeUnit = (next: LengthUnit) => {
    onChange(syncPairedDraft(reexpressInputUnit(input, next)));
  };

  const unit = input.unit;
  const previewHoist = result?.width ?? 10;
  const previewFly = result?.length ?? 19;

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Flag Dimensions"
        open={input.dimensionsOpen}
        onToggle={() => set({ dimensionsOpen: !input.dimensionsOpen })}
      >
        <FlagPreview hoist={previewHoist} fly={previewFly} />

        <div>
          <label className={labelClass} htmlFor="flag-w">
            Width (W) — hoist / height
          </label>
          <div className="flex">
            <input
              id="flag-w"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.width}
              onChange={(e) =>
                set({ width: e.target.value, lastEdited: 'width' })
              }
              aria-invalid={Boolean(errors.width)}
            />
            <select
              className={unitSelectClass}
              value={unit}
              aria-label="Width unit"
              onChange={(e) => changeUnit(e.target.value as LengthUnit)}
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u} value={u}>
                  {LENGTH_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.width} />
        </div>

        <div>
          <label className={labelClass} htmlFor="flag-l">
            Length (L) — fly
          </label>
          <div className="flex">
            <input
              id="flag-l"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.length}
              onChange={(e) =>
                set({ length: e.target.value, lastEdited: 'length' })
              }
              aria-invalid={Boolean(errors.length)}
            />
            <select
              className={unitSelectClass}
              value={unit}
              aria-label="Length unit"
              onChange={(e) => changeUnit(e.target.value as LengthUnit)}
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u} value={u}>
                  {LENGTH_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.length} />
        </div>

        <div>
          <label className={labelClass} htmlFor="flag-h">
            Stripes Width (H)
          </label>
          <div className={outClass} id="flag-h">
            {result
              ? formatMeasure(result.stripeHeight, result.unit)
              : '—'}
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            H = W ÷ 13 (each of thirteen equal stripes)
          </p>
        </div>

        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className={checkClass}
            checked={input.lockRatio}
            onChange={(e) => {
              const lockRatio = e.target.checked;
              commit({
                ...input,
                lockRatio,
                lastEdited: input.lastEdited,
              });
            }}
          />
          Lock official 10:19 proportion
        </label>

        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className={checkClass}
            checked={input.showCoefficients}
            onChange={(e) =>
              set({ showCoefficients: e.target.checked })
            }
          />
          Show Proportion Coefficient
        </label>

        {result ? (
          <div className="space-y-2">
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Aspect ratio (L/W)</p>
              <p className="font-medium">
                {result.aspectRatio.toFixed(6)}
                {result.ratioMatchesOfficial
                  ? ' · matches 10:19'
                  : ' · custom (not exact 10:19)'}
              </p>
            </div>
            {input.showCoefficients ? (
              <div className={`${outClass} space-y-1 text-xs`}>
                <p>
                  Proportion coefficient (entered ÷ official):{' '}
                  <strong>{result.proportionCoefficient.toFixed(6)}</strong>
                </p>
                <p>Official fly/hoist: {result.officialRatio}</p>
                <p>Stripe factor: {FLAG_COEFF.stripe}</p>
                <p>Union hoist factor: {FLAG_COEFF.unionHoist}</p>
                <p>Union fly (of hoist): {FLAG_COEFF.unionFly}</p>
                <p>Star diameter K/A: {FLAG_COEFF.starDiameter}</p>
                <p>Star row gap E,F/A: {FLAG_COEFF.starRowGap}</p>
                <p>Star column gap G,H/A: {FLAG_COEFF.starColGap}</p>
              </div>
            ) : null}
          </div>
        ) : null}
      </Section>

      <Section
        title="The Union"
        open={input.unionOpen}
        onToggle={() => set({ unionOpen: !input.unionOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="flag-c">
            Union Width (C) — canton height
          </label>
          <div className={outClass} id="flag-c">
            {result
              ? formatMeasure(result.unionHeight, result.unit)
              : '—'}
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            C = 7W / 13
          </p>
        </div>

        <div>
          <label className={labelClass} htmlFor="flag-d">
            Union Length (D) — canton fly
          </label>
          <div className={outClass} id="flag-d">
            {result
              ? formatMeasure(result.unionLength, result.unit)
              : '—'}
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            D = 2L / 5
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className={labelClass}>Star diameter (K)</p>
            <div className={outClass}>
              {result
                ? formatMeasure(result.starDiameter, result.unit)
                : '—'}
            </div>
          </div>
          <div>
            <p className={labelClass}>Star row gap (E, F)</p>
            <div className={outClass}>
              {result
                ? formatMeasure(result.starRowGap, result.unit)
                : '—'}
            </div>
          </div>
          <div>
            <p className={labelClass}>Star column gap (G, H)</p>
            <div className={outClass}>
              {result
                ? formatMeasure(result.starColGap, result.unit)
                : '—'}
            </div>
          </div>
          <div>
            <p className={labelClass}>Star arrangement</p>
            <div className={outClass}>
              9 rows · 50 stars
              <br />
              <span className="text-xs text-muted-foreground">
                6-5-6-5-6-5-6-5-6
              </span>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
