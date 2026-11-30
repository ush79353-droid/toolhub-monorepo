'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  formatShoeSize,
  getDisplayValue,
  listAdultSystems,
  listChildSystems,
} from './calculation';
import { ADULT_SHOE_CHART, BAND_LABELS, CHILD_SHOE_CHART } from './chart-data';
import { FootMeasureDiagram } from './FootMeasureDiagram';
import {
  ADULT_SYSTEM_LABELS,
  CATEGORY_LABELS,
  CHILD_SYSTEM_LABELS,
  type AdultShoeSystem,
  type ChildShoeSystem,
  type ShoeCategory,
  type ShoeSizeFieldErrors,
  type ShoeSizeInput,
  type ShoeSizeResult,
  type ShoeSizeSystem,
} from './types';
import { withCategory } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

function FieldShell({
  error,
  children,
  active,
}: {
  error?: string;
  children: ReactNode;
  active?: boolean;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error
          ? 'border-rose-400'
          : active
            ? 'border-primary'
            : 'border-border'
      }`}
    >
      {children}
    </div>
  );
}

interface ShoeSizeFormProps {
  input: ShoeSizeInput;
  errors: ShoeSizeFieldErrors;
  result: ShoeSizeResult | null;
  onChange: (next: ShoeSizeInput) => void;
  sectionOpen: { sizes: boolean; foot: boolean; charts: boolean };
  onSectionToggle: (key: 'sizes' | 'foot' | 'charts') => void;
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

export function ShoeSizeForm({
  input,
  errors,
  result,
  onChange,
  sectionOpen,
  onSectionToggle,
}: ShoeSizeFormProps) {
  const systems =
    input.category === 'adult' ? listAdultSystems() : listChildSystems();

  const setSource = (system: ShoeSizeSystem, value: string) => {
    onChange({ ...input, sourceSystem: system, sourceValue: value });
  };

  const fieldValue = (system: ShoeSizeSystem): string => {
    if (input.sourceSystem === system) return input.sourceValue;
    if (result) return getDisplayValue(result, system);
    return '';
  };

  const sizeSystems = systems.filter((s) => !String(s).startsWith('foot'));
  const footSystems = systems.filter((s) => String(s).startsWith('foot'));

  const systemLabel = (s: ShoeSizeSystem): string => {
    if (input.category === 'adult') {
      return ADULT_SYSTEM_LABELS[s as AdultShoeSystem] ?? s;
    }
    return CHILD_SYSTEM_LABELS[s as ChildShoeSystem] ?? s;
  };

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Edit any field — conversions use the Omega chart from that source (not
        chained rounding). Equivalents are approximate; brands vary.
      </p>

      <fieldset>
        <legend className={labelClass}>
          Adult or child
          <InfoTooltip text="Adult and children’s charts are separate. The same number can mean different foot lengths." />
        </legend>
        <div className="flex flex-wrap gap-2">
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
                name="shoe-category"
                checked={input.category === c}
                onChange={() => onChange(withCategory(input, c))}
                className="accent-primary"
              />
              {CATEGORY_LABELS[c]}
            </label>
          ))}
        </div>
      </fieldset>

      <Section
        title="Shoe size equivalents"
        open={sectionOpen.sizes}
        onToggle={() => onSectionToggle('sizes')}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {sizeSystems.map((system) => (
            <div key={system}>
              <label className={labelClass} htmlFor={`ss-${system}`}>
                {systemLabel(system)}
              </label>
              <FieldShell
                error={
                  input.sourceSystem === system
                    ? errors.sourceValue
                    : undefined
                }
                active={input.sourceSystem === system}
              >
                <input
                  id={`ss-${system}`}
                  className={inputClass}
                  inputMode="decimal"
                  value={fieldValue(system)}
                  onChange={(e) => setSource(system, e.target.value)}
                  onFocus={() => {
                    if (input.sourceSystem !== system && result) {
                      setSource(system, getDisplayValue(result, system));
                    }
                  }}
                  aria-invalid={
                    input.sourceSystem === system && !!errors.sourceValue
                  }
                />
              </FieldShell>
            </div>
          ))}
        </div>
        {errors.sourceValue &&
        !String(input.sourceSystem).startsWith('foot') ? (
          <p className="text-xs text-rose-600" role="alert">
            {errors.sourceValue}
          </p>
        ) : null}
      </Section>

      <Section
        title="Foot length"
        open={sectionOpen.foot}
        onToggle={() => onSectionToggle('foot')}
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {footSystems.map((system) => (
            <div key={system}>
              <label className={labelClass} htmlFor={`ss-${system}`}>
                {systemLabel(system)}
              </label>
              <FieldShell
                error={
                  input.sourceSystem === system
                    ? errors.sourceValue
                    : undefined
                }
                active={input.sourceSystem === system}
              >
                <input
                  id={`ss-${system}`}
                  className={inputClass}
                  inputMode="decimal"
                  value={fieldValue(system)}
                  onChange={(e) => setSource(system, e.target.value)}
                  onFocus={() => {
                    if (input.sourceSystem !== system && result) {
                      setSource(system, getDisplayValue(result, system));
                    }
                  }}
                  aria-invalid={
                    input.sourceSystem === system && !!errors.sourceValue
                  }
                />
              </FieldShell>
            </div>
          ))}
        </div>
        {errors.sourceValue &&
        String(input.sourceSystem).startsWith('foot') ? (
          <p className="text-xs text-rose-600" role="alert">
            {errors.sourceValue}
          </p>
        ) : null}
        <FootMeasureDiagram
          lengthLabel={
            result
              ? `${formatShoeSize(result.footLengthMm)} mm`
              : '—'
          }
        />
      </Section>

      <Section
        title="Reference charts"
        open={sectionOpen.charts}
        onToggle={() => onSectionToggle('charts')}
      >
        {input.category === 'adult' ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-border text-accent">
                  <th className="py-1.5 pr-2">US Men</th>
                  <th className="py-1.5 pr-2">US Women</th>
                  <th className="py-1.5 pr-2">UK</th>
                  <th className="py-1.5 pr-2">EU</th>
                  <th className="py-1.5 pr-2">JP/CM</th>
                  <th className="py-1.5">mm</th>
                </tr>
              </thead>
              <tbody>
                {ADULT_SHOE_CHART.map((row) => {
                  const active =
                    result?.adult != null &&
                    result.adult.usMen === row.usMen;
                  return (
                    <tr
                      key={row.footLengthMm}
                      className={`border-b border-border/50 ${
                        active ? 'bg-primary/10 font-semibold' : ''
                      }`}
                    >
                      <td className="py-1 pr-2 tabular-nums">
                        {formatShoeSize(row.usMen)}
                      </td>
                      <td className="py-1 pr-2 tabular-nums">
                        {formatShoeSize(row.usWomen)}
                      </td>
                      <td className="py-1 pr-2 tabular-nums">
                        {formatShoeSize(row.uk)}
                      </td>
                      <td className="py-1 pr-2 tabular-nums">
                        {formatShoeSize(row.eu)}
                      </td>
                      <td className="py-1 pr-2 tabular-nums">
                        {formatShoeSize(row.jpCm)}
                      </td>
                      <td className="py-1 tabular-nums">{row.footLengthMm}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-border text-accent">
                  <th className="py-1.5 pr-2">Band</th>
                  <th className="py-1.5 pr-2">US</th>
                  <th className="py-1.5 pr-2">UK</th>
                  <th className="py-1.5 pr-2">EU</th>
                  <th className="py-1.5">mm</th>
                </tr>
              </thead>
              <tbody>
                {CHILD_SHOE_CHART.map((row) => {
                  const active =
                    result?.child != null &&
                    result.child.usChild === row.usChild &&
                    result.footLengthMm === row.footLengthMm;
                  return (
                    <tr
                      key={`${row.band}-${row.footLengthMm}`}
                      className={`border-b border-border/50 ${
                        active ? 'bg-primary/10 font-semibold' : ''
                      }`}
                    >
                      <td className="py-1 pr-2">{BAND_LABELS[row.band]}</td>
                      <td className="py-1 pr-2 tabular-nums">
                        {formatShoeSize(row.usChild)}
                      </td>
                      <td className="py-1 pr-2 tabular-nums">
                        {formatShoeSize(row.ukChild)}
                      </td>
                      <td className="py-1 pr-2 tabular-nums">
                        {formatShoeSize(row.euChild)}
                      </td>
                      <td className="py-1 tabular-nums">{row.footLengthMm}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <p className="text-[11px] text-muted-foreground">
          Same verified chart data as the converter. Highlighted row matches the
          current result.
        </p>
      </Section>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </form>
  );
}
