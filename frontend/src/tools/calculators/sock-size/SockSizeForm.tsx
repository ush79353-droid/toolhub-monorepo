'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  formatShoeSize,
  getDisplayShoeValue,
} from './calculation';
import {
  CHILD_SOCK_CHART,
  MEN_SOCK_CHART,
  WOMEN_SOCK_CHART,
} from './chart-data';
import { SockFootDiagram } from './SockFootDiagram';
import {
  CATEGORY_LABELS,
  GENDER_LABELS,
  SHOE_SYSTEM_LABELS,
  type AdultGender,
  type SockCategory,
  type SockShoeSystem,
  type SockSizeFieldErrors,
  type SockSizeInput,
  type SockSizeResult,
} from './types';
import { withCategory, withGender } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';

function FieldShell({
  error,
  active,
  children,
}: {
  error?: string;
  active?: boolean;
  children: ReactNode;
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

const SHOE_FIELDS: SockShoeSystem[] = ['us', 'uk', 'eu'];
const FOOT_FIELDS: SockShoeSystem[] = ['foot-mm', 'foot-cm', 'foot-in'];

interface SockSizeFormProps {
  input: SockSizeInput;
  errors: SockSizeFieldErrors;
  result: SockSizeResult | null;
  onChange: (next: SockSizeInput) => void;
  sectionOpen: { shoe: boolean; foot: boolean; charts: boolean };
  onSectionToggle: (key: 'shoe' | 'foot' | 'charts') => void;
}

export function SockSizeForm({
  input,
  errors,
  result,
  onChange,
  sectionOpen,
  onSectionToggle,
}: SockSizeFormProps) {
  const setSource = (system: SockShoeSystem, value: string) => {
    onChange({ ...input, sourceSystem: system, sourceValue: value });
  };

  const fieldValue = (system: SockShoeSystem): string => {
    if (input.sourceSystem === system) return input.sourceValue;
    if (result) return getDisplayShoeValue(result, system);
    return '';
  };

  const chart =
    input.category === 'child'
      ? CHILD_SOCK_CHART
      : input.adultGender === 'woman'
        ? WOMEN_SOCK_CHART
        : MEN_SOCK_CHART;

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Sock size labels are ranges (e.g. 9–11), not shoe sizes. Edit any shoe or
        foot field — the active field is the conversion source.
      </p>

      <fieldset>
        <legend className={labelClass}>Adult or child</legend>
        <div className="flex flex-wrap gap-2">
          {(['adult', 'child'] as SockCategory[]).map((c) => (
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
                name="sock-cat"
                checked={input.category === c}
                onChange={() => onChange(withCategory(input, c))}
                className="accent-primary"
              />
              {CATEGORY_LABELS[c]}
            </label>
          ))}
        </div>
      </fieldset>

      {input.category === 'adult' ? (
        <fieldset>
          <legend className={labelClass}>
            Woman or man
            <InfoTooltip text="Men’s and women’s sock packs use different shoe-size windows for the same label." />
          </legend>
          <div className="flex flex-wrap gap-2">
            {(['woman', 'man'] as AdultGender[]).map((g) => (
              <label
                key={g}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                  input.adultGender === g
                    ? 'border-primary bg-primary/5 text-accent'
                    : 'border-border bg-white text-muted-foreground'
                }`}
              >
                <input
                  type="radio"
                  name="sock-gender"
                  checked={input.adultGender === g}
                  onChange={() => onChange(withGender(input, g))}
                  className="accent-primary"
                />
                {GENDER_LABELS[g]}
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <p className="text-xs text-muted-foreground">
          Children’s chart is not gender-specific — use kids/youth shoe size or
          foot length.
        </p>
      )}

      <Section
        title="Shoe size"
        open={sectionOpen.shoe}
        onToggle={() => onSectionToggle('shoe')}
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {SHOE_FIELDS.map((system) => (
            <div key={system}>
              <label className={labelClass} htmlFor={`sk-${system}`}>
                {SHOE_SYSTEM_LABELS[system]}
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
                  id={`sk-${system}`}
                  className={inputClass}
                  inputMode="decimal"
                  value={fieldValue(system)}
                  onChange={(e) => setSource(system, e.target.value)}
                  onFocus={() => {
                    if (input.sourceSystem !== system && result) {
                      setSource(system, getDisplayShoeValue(result, system));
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
          {FOOT_FIELDS.map((system) => (
            <div key={system}>
              <label className={labelClass} htmlFor={`sk-${system}`}>
                {SHOE_SYSTEM_LABELS[system]}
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
                  id={`sk-${system}`}
                  className={inputClass}
                  inputMode="decimal"
                  value={fieldValue(system)}
                  onChange={(e) => setSource(system, e.target.value)}
                  onFocus={() => {
                    if (input.sourceSystem !== system && result) {
                      setSource(system, getDisplayShoeValue(result, system));
                    }
                  }}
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
        <SockFootDiagram
          lengthLabel={
            result ? `${formatShoeSize(result.footLengthMm)} mm` : '—'
          }
        />
      </Section>

      <Section
        title="Sock size chart"
        open={sectionOpen.charts}
        onToggle={() => onSectionToggle('charts')}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border text-accent">
                {input.category === 'child' ? (
                  <th className="py-1.5 pr-2">Band</th>
                ) : null}
                <th className="py-1.5 pr-2">Sock</th>
                <th className="py-1.5 pr-2">General</th>
                <th className="py-1.5 pr-2">US shoe</th>
                <th className="py-1.5 pr-2">UK</th>
                <th className="py-1.5 pr-2">EU</th>
                <th className="py-1.5">Foot mm</th>
              </tr>
            </thead>
            <tbody>
              {chart.map((row) => {
                const active =
                  result != null && result.recommendedSock === row.sockLabel;
                return (
                  <tr
                    key={row.sockLabel}
                    className={`border-b border-border/50 ${
                      active ? 'bg-primary/10 font-semibold' : ''
                    }`}
                  >
                    {input.category === 'child' ? (
                      <td className="py-1 pr-2">{row.band}</td>
                    ) : null}
                    <td className="py-1 pr-2">{row.sockLabel}</td>
                    <td className="py-1 pr-2">{row.generalSize}</td>
                    <td className="py-1 pr-2 tabular-nums">
                      {formatShoeSize(row.usShoeMin)}–
                      {formatShoeSize(row.usShoeMax)}
                    </td>
                    <td className="py-1 pr-2 tabular-nums">
                      {formatShoeSize(row.ukMin)}–{formatShoeSize(row.ukMax)}
                    </td>
                    <td className="py-1 pr-2 tabular-nums">
                      {formatShoeSize(row.euMin)}–{formatShoeSize(row.euMax)}
                    </td>
                    <td className="py-1 tabular-nums">
                      {row.footMinMm}–{row.footMaxMm}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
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
