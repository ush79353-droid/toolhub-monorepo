'use client';

import type { ReactNode } from 'react';
import { ABILITIES, getAbilityScoreCost, type AbilityId } from './abilities';
import { RACE_OPTIONS, getRaceConfig, type RaceId } from './races';
import {
  GUIDANCE_NOTE,
  type PointBuyFieldErrors,
  type PointBuyInput,
  type PointBuyResult,
} from './types';
import { applyRaceChange } from './validation';
import { formatModifier } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm text-accent';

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

function bonusError(
  errors: PointBuyFieldErrors,
  id: AbilityId
): string | undefined {
  switch (id) {
    case 'str':
      return errors.bonusStr;
    case 'dex':
      return errors.bonusDex;
    case 'con':
      return errors.bonusCon;
    case 'int':
      return errors.bonusInt;
    case 'wis':
      return errors.bonusWis;
    case 'cha':
      return errors.bonusCha;
  }
}

interface Props {
  input: PointBuyInput;
  errors: PointBuyFieldErrors;
  result: PointBuyResult | null;
  onChange: (next: PointBuyInput) => void;
}

export function PointBuyForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PointBuyInput>) =>
    onChange({ ...input, ...patch });
  const race = getRaceConfig(input.raceId);
  const editable = race?.editableBonuses ?? false;

  const setScore = (id: AbilityId, value: string) =>
    set({ scores: { ...input.scores, [id]: value } });
  const setBonus = (id: AbilityId, value: string) =>
    set({ bonuses: { ...input.bonuses, [id]: value } });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Adjust how point buy works"
        open={input.settingsOpen}
        onToggle={() => set({ settingsOpen: !input.settingsOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="pb-budget">
            Point budget
          </label>
          <input
            id="pb-budget"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.budget}
            onChange={(e) => set({ budget: e.target.value })}
            aria-invalid={Boolean(errors.budget)}
          />
          <FieldError message={errors.budget} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass} htmlFor="pb-min">
              Smallest score
            </label>
            <input
              id="pb-min"
              type="text"
              inputMode="numeric"
              className={inputClass}
              value={input.minScore}
              onChange={(e) => set({ minScore: e.target.value })}
              aria-invalid={Boolean(errors.minScore)}
            />
            <FieldError message={errors.minScore} />
          </div>
          <div>
            <label className={labelClass} htmlFor="pb-max">
              Largest score
            </label>
            <input
              id="pb-max"
              type="text"
              inputMode="numeric"
              className={inputClass}
              value={input.maxScore}
              onChange={(e) => set({ maxScore: e.target.value })}
              aria-invalid={Boolean(errors.maxScore)}
            />
            <FieldError message={errors.maxScore} />
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground">
          Official 5e purchases stay within 8–15. Defaults: budget 27.
        </p>
      </Section>

      <Section
        title="Base ability scores & point costs"
        open={input.scoresOpen}
        onToggle={() => set({ scoresOpen: !input.scoresOpen })}
      >
        <div className="space-y-2">
          {ABILITIES.map((a) => {
            const n = Number(input.scores[a.id]);
            const cost =
              Number.isInteger(n) && Number.isFinite(n)
                ? getAbilityScoreCost(n)
                : null;
            return (
              <div key={a.id} className="grid grid-cols-[1fr_5rem_4rem] items-end gap-2">
                <div>
                  <label className={labelClass} htmlFor={`pb-${a.id}`}>
                    {a.label}
                  </label>
                  <input
                    id={`pb-${a.id}`}
                    type="text"
                    inputMode="numeric"
                    className={inputClass}
                    value={input.scores[a.id]}
                    onChange={(e) => setScore(a.id, e.target.value)}
                    aria-invalid={Boolean(errors[a.id])}
                  />
                  <FieldError message={errors[a.id]} />
                </div>
                <div>
                  <p className="mb-1.5 text-[11px] text-muted-foreground">Cost</p>
                  <div className={`${outClass} py-2.5 text-center`}>
                    {cost == null ? '—' : cost}
                  </div>
                </div>
                <div className="pb-0.5 text-[11px] text-muted-foreground">
                  pts
                </div>
              </div>
            );
          })}
        </div>
        <div
          className={`${outClass} space-y-1 ${result?.overBudget ? 'border-destructive/40 bg-destructive/5' : ''}`}
        >
          <p>
            Points spent:{' '}
            <strong>{result?.pointsSpent ?? '—'}</strong> /{' '}
            {result?.budget ?? input.budget}
          </p>
          <p>
            Remaining:{' '}
            <strong
              className={
                result?.overBudget ? 'text-destructive' : undefined
              }
            >
              {result?.remaining ?? '—'}
            </strong>
            {result?.overBudget ? ' — over budget' : null}
          </p>
        </div>
      </Section>

      <Section
        title="Racial bonuses"
        open={input.racialOpen}
        onToggle={() => set({ racialOpen: !input.racialOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="pb-race">
            Race
          </label>
          <select
            id="pb-race"
            className={inputClass}
            value={input.raceId}
            onChange={(e) =>
              onChange(applyRaceChange(input, e.target.value as RaceId))
            }
          >
            {RACE_OPTIONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {race?.note ??
              'Your ability scores each increase according to the selected race or species bonuses.'}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {ABILITIES.map((a) => (
            <div key={a.id}>
              <label className={labelClass} htmlFor={`pb-bonus-${a.id}`}>
                {a.label} bonus
              </label>
              <input
                id={`pb-bonus-${a.id}`}
                type="text"
                inputMode="numeric"
                className={inputClass}
                value={input.bonuses[a.id]}
                onChange={(e) => setBonus(a.id, e.target.value)}
                disabled={!editable}
                aria-invalid={Boolean(bonusError(errors, a.id))}
              />
              <FieldError message={bonusError(errors, a.id)} />
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Results"
        open={input.resultsOpen}
        onToggle={() => set({ resultsOpen: !input.resultsOpen })}
      >
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-2 py-2 font-semibold">Ability</th>
                <th className="px-2 py-2 font-semibold">Base</th>
                <th className="px-2 py-2 font-semibold">Bonus</th>
                <th className="px-2 py-2 font-semibold">Total</th>
                <th className="px-2 py-2 font-semibold">Mod</th>
              </tr>
            </thead>
            <tbody>
              {ABILITIES.map((a) => {
                const row = result?.rows.find((r) => r.id === a.id);
                return (
                  <tr key={a.id} className="border-t border-border">
                    <td className="px-2 py-1.5 text-accent">{a.label}</td>
                    <td className="px-2 py-1.5 tabular-nums">
                      {row?.base ?? '—'}
                    </td>
                    <td className="px-2 py-1.5 tabular-nums">
                      {row ? formatModifier(row.bonus) : '—'}
                    </td>
                    <td className="px-2 py-1.5 tabular-nums font-medium">
                      {row?.total ?? '—'}
                    </td>
                    <td className="px-2 py-1.5 tabular-nums">
                      {row?.modifierLabel ?? '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>
    </div>
  );
}
