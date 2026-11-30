'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { convertWeight } from './calculation';
import {
  BODY_WEIGHT_EXAMPLES,
  PERCENT_GUIDANCE_CHART,
  WEIGHTED_BLANKET_COMMERCIAL_CHART,
} from './chart-data';
import { WeightedBlanketDiagram } from './WeightedBlanketDiagram';
import {
  MODE_LABELS,
  PRESET_LABELS,
  WEIGHT_UNIT_LABELS,
  type BlanketMode,
  type PreferencePreset,
  type WeightUnit,
  type WeightedBlanketFieldErrors,
  type WeightedBlanketInput,
  type WeightedBlanketResult,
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
        <div className="space-y-3 border-t border-border px-3 py-3">
          {children}
        </div>
      ) : null}
    </div>
  );
}

interface WeightedBlanketFormProps {
  input: WeightedBlanketInput;
  errors: WeightedBlanketFieldErrors;
  result: WeightedBlanketResult | null;
  onChange: (next: WeightedBlanketInput) => void;
  sectionOpen: { preference: boolean; chart: boolean; safety: boolean };
  onSectionToggle: (key: 'preference' | 'chart' | 'safety') => void;
}

export function WeightedBlanketForm({
  input,
  errors,
  result,
  onChange,
  sectionOpen,
  onSectionToggle,
}: WeightedBlanketFormProps) {
  const set = (patch: Partial<WeightedBlanketInput>) =>
    onChange({ ...input, ...patch });

  const switchPerson1Unit = (next: WeightUnit) => {
    if (next === input.person1Unit) return;
    const raw = input.person1Weight.trim();
    const n = Number(raw.replace(/,/g, ''));
    if (raw && Number.isFinite(n)) {
      set({
        person1Unit: next,
        person1Weight: String(
          Number(convertWeight(n, input.person1Unit, next).toFixed(4)),
        ),
      });
    } else {
      set({ person1Unit: next });
    }
  };

  const switchPerson2Unit = (next: WeightUnit) => {
    if (next === input.person2Unit) return;
    const raw = input.person2Weight.trim();
    const n = Number(raw.replace(/,/g, ''));
    if (raw && Number.isFinite(n)) {
      set({
        person2Unit: next,
        person2Weight: String(
          Number(convertWeight(n, input.person2Unit, next).toFixed(4)),
        ),
      });
    } else {
      set({ person2Unit: next });
    }
  };

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Body-weight percentages are approximate shopping guidelines, not medical
        safety thresholds. Heavier is not automatically better.
      </p>

      <div className="grid gap-4 sm:grid-cols-[1fr_min(100%,240px)]">
        <div className="space-y-3">
          <fieldset>
            <legend className={labelClass}>Who will use the blanket?</legend>
            <div className="flex flex-col gap-2">
              {(['single', 'couple'] as BlanketMode[]).map((m) => (
                <label
                  key={m}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                    input.mode === m
                      ? 'border-primary bg-primary/5 text-accent'
                      : 'border-border bg-white text-muted-foreground'
                  }`}
                >
                  <input
                    type="radio"
                    name="wb-mode"
                    checked={input.mode === m}
                    onChange={() => set({ mode: m })}
                    className="accent-primary"
                  />
                  {MODE_LABELS[m]}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label className={labelClass} htmlFor="wb-p1">
              {input.mode === 'couple' ? 'Person 1 weight' : 'Your weight'}
            </label>
            <div className="flex gap-2">
              <FieldShell error={errors.person1Weight}>
                <input
                  id="wb-p1"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.person1Weight}
                  onChange={(e) => set({ person1Weight: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">
                  {input.person1Unit}
                </span>
              </FieldShell>
              <select
                className={`${selectClass} max-w-[88px]`}
                value={input.person1Unit}
                onChange={(e) =>
                  switchPerson1Unit(e.target.value as WeightUnit)
                }
                aria-label="Person 1 unit"
              >
                {(['kg', 'lb'] as WeightUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {WEIGHT_UNIT_LABELS[u]}
                  </option>
                ))}
              </select>
            </div>
            {errors.person1Weight ? (
              <p className="mt-1 text-xs text-rose-600">{errors.person1Weight}</p>
            ) : null}
          </div>

          {input.mode === 'couple' ? (
            <div>
              <label className={labelClass} htmlFor="wb-p2">
                Person 2 weight
              </label>
              <div className="flex gap-2">
                <FieldShell error={errors.person2Weight}>
                  <input
                    id="wb-p2"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.person2Weight}
                    onChange={(e) => set({ person2Weight: e.target.value })}
                  />
                  <span className="pr-3 text-xs text-muted-foreground">
                    {input.person2Unit}
                  </span>
                </FieldShell>
                <select
                  className={`${selectClass} max-w-[88px]`}
                  value={input.person2Unit}
                  onChange={(e) =>
                    switchPerson2Unit(e.target.value as WeightUnit)
                  }
                  aria-label="Person 2 unit"
                >
                  {(['kg', 'lb'] as WeightUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {WEIGHT_UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.person2Weight ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.person2Weight}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
        <WeightedBlanketDiagram mode={input.mode} />
      </div>

      <Section
        title="Preferred blanket weight percentage"
        open={sectionOpen.preference}
        onToggle={() => onSectionToggle('preference')}
      >
        <fieldset>
          <legend className="sr-only">Preference</legend>
          <div className="flex flex-col gap-2">
            {(
              ['light', 'standard', 'heavier', 'custom'] as PreferencePreset[]
            ).map((p) => (
              <label
                key={p}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                  input.preferencePreset === p
                    ? 'border-primary bg-primary/5 text-accent'
                    : 'border-border bg-white text-muted-foreground'
                }`}
              >
                <input
                  type="radio"
                  name="wb-pref"
                  checked={input.preferencePreset === p}
                  onChange={() => set({ preferencePreset: p })}
                  className="accent-primary"
                />
                {PRESET_LABELS[p]}
              </label>
            ))}
          </div>
        </fieldset>
        {input.preferencePreset === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="wb-pct">
              Custom percentage
              <InfoTooltip text="Allowed 5–15%. Shopping guideline only." />
            </label>
            <FieldShell error={errors.customPercent}>
              <input
                id="wb-pct"
                className={inputClass}
                inputMode="decimal"
                value={input.customPercent}
                onChange={(e) => set({ customPercent: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">%</span>
            </FieldShell>
            {errors.customPercent ? (
              <p className="mt-1 text-xs text-rose-600">{errors.customPercent}</p>
            ) : null}
          </div>
        ) : null}
        <p className="text-xs text-muted-foreground">
          These percentages are approximate shopping guidelines, not medical
          safety thresholds.
        </p>
      </Section>

      <Section
        title="Commercial weight chart"
        open={sectionOpen.chart}
        onToggle={() => onSectionToggle('chart')}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border text-accent">
                <th className="py-1.5 pr-2">Retail size</th>
                <th className="py-1.5">Kilograms</th>
              </tr>
            </thead>
            <tbody>
              {WEIGHTED_BLANKET_COMMERCIAL_CHART.map((row) => {
                const active =
                  result?.closest?.weightLb === row.weightLb &&
                  !result.safetyBlocked;
                return (
                  <tr
                    key={row.weightLb}
                    className={`border-b border-border/50 ${
                      active ? 'bg-primary/10 font-semibold' : ''
                    }`}
                  >
                    <td className="py-1 pr-2">{row.weightLb} lb</td>
                    <td className="py-1 tabular-nums">
                      {row.weightKg.toFixed(2)} kg
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs font-medium text-accent">
          10% examples (illustrative)
        </p>
        <ul className="mt-1 space-y-0.5 text-xs text-muted-foreground">
          {BODY_WEIGHT_EXAMPLES.map((e) => (
            <li key={e.bodyKg}>
              {e.bodyKg} kg → {e.at10Kg.toFixed(1)} kg (≈ {e.at10Lb})
            </li>
          ))}
        </ul>
        <ul className="mt-2 space-y-0.5 text-xs text-muted-foreground">
          {PERCENT_GUIDANCE_CHART.map((g) => (
            <li key={g.label}>
              {g.label} {g.percent}% — {g.note}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Important weighted blanket safety information"
        open={sectionOpen.safety}
        onToggle={() => onSectionToggle('safety')}
      >
        <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-accent">
          <li>Do not restrict breathing; never cover the head or face.</li>
          <li>Users must be able to remove the blanket independently.</li>
          <li>Do not place weighted blankets over an infant.</li>
          <li>Do not use a weighted blanket as a restraint.</li>
          <li>
            Stop if you feel discomfort, overheating, restricted movement, or
            breathing difficulty.
          </li>
          <li>
            Seek professional advice for children and anyone with relevant
            medical or mobility concerns.
          </li>
          <li>
            This tool does not diagnose, treat, or claim medical benefits.
          </li>
        </ul>
      </Section>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </form>
  );
}
