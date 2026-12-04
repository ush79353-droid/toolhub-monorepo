'use client';

import type { ReactNode } from 'react';
import { FootMeasureDiagram } from '../shoe-size-conversion/FootMeasureDiagram';
import {
  convertLengthToMm,
  convertMmToLength,
  footSystemForUnit,
  formatShoeSize,
  fmt,
  getDisplayValue,
  koreanFromFootMm,
  primarySizeLabel,
  unitFromFootSystem,
} from './calculation';
import { BAND_LABELS } from './calculation';
import type {
  FootLengthUnit,
  ShoeCategory,
  ShoeSizeFieldErrors,
  ShoeSizeInput,
  ShoeSizeResult,
  ShoeSizeSystem,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';
import { switchAgeGroup } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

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
        <div className="space-y-3 border-t border-border px-3 py-3">
          {children}
        </div>
      ) : null}
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  input: ShoeSizeInput;
  errors: ShoeSizeFieldErrors;
  result: ShoeSizeResult | null;
  footUnit: FootLengthUnit;
  sectionOpen: {
    age: boolean;
    sizes: boolean;
    foot: boolean;
    more: boolean;
  };
  onChange: (next: ShoeSizeInput) => void;
  onFootUnitChange: (unit: FootLengthUnit) => void;
  onSectionToggle: (key: keyof Props['sectionOpen']) => void;
}

export function UkToUsShoeForm({
  input,
  errors,
  result,
  footUnit,
  sectionOpen,
  onChange,
  onFootUnitChange,
  onSectionToggle,
}: Props) {
  const isAdult = input.category === 'adult';

  const setSource = (system: ShoeSizeSystem, value: string) => {
    onChange({ ...input, sourceSystem: system, sourceValue: value });
  };

  const fieldValue = (system: ShoeSizeSystem): string => {
    if (input.sourceSystem === system) return input.sourceValue;
    if (result) return getDisplayValue(result, system);
    return '';
  };

  const activeFootSystem = footSystemForUnit(footUnit);
  const footDisplay =
    input.sourceSystem === activeFootSystem
      ? input.sourceValue
      : result
        ? getDisplayValue(result, activeFootSystem)
        : '';

  const koreanDisplay =
    input.sourceSystem === 'foot-mm'
      ? input.sourceValue
      : result
        ? String(koreanFromFootMm(result.footLengthMm))
        : '';

  const handleFootUnit = (unit: FootLengthUnit) => {
    const prevUnit = unitFromFootSystem(input.sourceSystem) ?? footUnit;
    onFootUnitChange(unit);
    if (!input.sourceSystem.startsWith('foot')) return;
    const raw = Number(input.sourceValue);
    if (!Number.isFinite(raw)) return;
    const mm = convertLengthToMm(raw, prevUnit);
    const next = convertMmToLength(mm, unit);
    onChange({
      ...input,
      sourceSystem: footSystemForUnit(unit),
      sourceValue: fmt(next, unit === 'mm' ? 1 : 2),
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Edit UK, US, EU, MX/JP, Korean (mm), or foot length — conversions use
        the Omega chart from that source (not chained rounding). Men’s and
        women’s US scales differ. Brands vary.
      </p>

      <Section
        title="Adult or child?"
        open={sectionOpen.age}
        onToggle={() => onSectionToggle('age')}
      >
        <div className="flex flex-wrap gap-2" role="radiogroup">
          {(['adult', 'child'] as ShoeCategory[]).map((c) => (
            <label
              key={c}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                input.category === c
                  ? 'border-primary bg-primary/5 text-accent'
                  : 'border-border bg-white text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                name="uk-us-age"
                className="accent-primary"
                checked={input.category === c}
                onChange={() => onChange(switchAgeGroup(input, c))}
              />
              {c === 'adult' ? 'Adult' : 'Child'}
            </label>
          ))}
        </div>
      </Section>

      <Section
        title="Shoe size"
        open={sectionOpen.sizes}
        onToggle={() => onSectionToggle('sizes')}
      >
        {errors.form ? <FieldError message={errors.form} /> : null}
        {isAdult ? (
          <div className="grid gap-3">
            <div>
              <label className={labelClass} htmlFor="ukus-uk">
                UK / AU men (3.5–13.5)
              </label>
              <input
                id="ukus-uk"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={fieldValue('uk')}
                onChange={(e) => setSource('uk', e.target.value)}
                aria-invalid={
                  input.sourceSystem === 'uk' && Boolean(errors.sourceValue)
                }
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="ukus-women">
                US / CA / AU women (5.5–15.5)
              </label>
              <input
                id="ukus-women"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={fieldValue('us-women')}
                onChange={(e) => setSource('us-women', e.target.value)}
                aria-invalid={
                  input.sourceSystem === 'us-women' &&
                  Boolean(errors.sourceValue)
                }
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="ukus-men">
                US / CA men (4–14)
              </label>
              <input
                id="ukus-men"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={fieldValue('us-men')}
                onChange={(e) => setSource('us-men', e.target.value)}
                aria-invalid={
                  input.sourceSystem === 'us-men' &&
                  Boolean(errors.sourceValue)
                }
              />
            </div>
          </div>
        ) : (
          <div className="grid gap-3">
            <div>
              <label className={labelClass} htmlFor="ukus-uk-child">
                UK child
              </label>
              <input
                id="ukus-uk-child"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={fieldValue('uk-child')}
                onChange={(e) => setSource('uk-child', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="ukus-us-child">
                US child / youth
              </label>
              <input
                id="ukus-us-child"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={fieldValue('us-child')}
                onChange={(e) => setSource('us-child', e.target.value)}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Children’s charts are separate from adult men’s/women’s scales.
            </p>
          </div>
        )}
        {errors.sourceValue ? (
          <FieldError message={errors.sourceValue} />
        ) : null}
        <p className="text-sm font-medium text-accent" aria-live="polite">
          {primarySizeLabel(input.category, result)}
        </p>
      </Section>

      <Section
        title="Foot length"
        open={sectionOpen.foot}
        onToggle={() => onSectionToggle('foot')}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ukus-foot">
              Foot length
            </label>
            <input
              id="ukus-foot"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={footDisplay}
              onChange={(e) => setSource(activeFootSystem, e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="ukus-unit">
              Unit
            </label>
            <select
              id="ukus-unit"
              className={selectClass}
              value={footUnit}
              onChange={(e) =>
                handleFootUnit(e.target.value as FootLengthUnit)
              }
            >
              <option value="mm">Millimeters (mm)</option>
              <option value="cm">Centimeters (cm)</option>
              <option value="in">Inches (in)</option>
            </select>
          </div>
        </div>
        <FootMeasureDiagram
          lengthLabel={
            result ? `${fmt(result.footLengthMm, 1)} mm` : '—'
          }
        />
        {result?.betweenNote ? (
          <p className="text-xs text-muted-foreground">{result.betweenNote}</p>
        ) : null}
      </Section>

      <Section
        title="More shoe sizes"
        open={sectionOpen.more}
        onToggle={() => onSectionToggle('more')}
      >
        {isAdult ? (
          <div className="grid gap-3">
            <div>
              <label className={labelClass} htmlFor="ukus-eu">
                EU (35–48.5)
              </label>
              <input
                id="ukus-eu"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={fieldValue('eu')}
                onChange={(e) => setSource('eu', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="ukus-jp">
                MX / JP (22–32)
              </label>
              <input
                id="ukus-jp"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={fieldValue('jp-cm')}
                onChange={(e) => setSource('jp-cm', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="ukus-korean">
                Korean (220–320 mm)
              </label>
              <input
                id="ukus-korean"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={koreanDisplay}
                onChange={(e) => setSource('foot-mm', e.target.value)}
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Korean Mondopoint-style labels track foot length in millimeters
                on this chart (not a separate invented KR retail scale).
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-3">
            <div>
              <label className={labelClass} htmlFor="ukus-eu-child">
                EU child
              </label>
              <input
                id="ukus-eu-child"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={fieldValue('eu-child')}
                onChange={(e) => setSource('eu-child', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="ukus-korean-child">
                Korean (mm)
              </label>
              <input
                id="ukus-korean-child"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={koreanDisplay}
                onChange={(e) => setSource('foot-mm', e.target.value)}
              />
            </div>
            {result?.child ? (
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                <li>
                  Band:{' '}
                  <strong className="text-accent">
                    {BAND_LABELS[result.child.band]}
                  </strong>
                </li>
                <li>
                  Foot length:{' '}
                  <strong className="text-accent">
                    {fmt(result.footLengthMm, 1)} mm ·{' '}
                    {fmt(convertMmToLength(result.footLengthMm, 'cm'), 2)} cm ·{' '}
                    {fmt(convertMmToLength(result.footLengthMm, 'in'), 2)} in
                  </strong>
                </li>
              </ul>
            ) : null}
          </div>
        )}
        {!result ? (
          <p className="text-sm text-muted-foreground">
            Enter a valid size to see additional equivalents.
          </p>
        ) : null}
      </Section>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
