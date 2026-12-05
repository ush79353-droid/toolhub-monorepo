'use client';

import type { ReactNode } from 'react';
import {
  CLASSES,
  CON_MODIFIERS,
  GUIDANCE_NOTE,
  LEVELS,
  classById,
  type CharacterClassId,
  type Hp5eFieldErrors,
  type Hp5eInput,
  type Hp5eResult,
  type HpMethod,
} from './types';
import { syncManualRollSlots } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-3 text-sm text-accent';
const btnClass =
  'inline-flex h-9 items-center justify-center rounded-lg border border-border bg-white px-3 text-sm font-medium text-accent hover:bg-muted/40 disabled:opacity-50';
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
  input: Hp5eInput;
  errors: Hp5eFieldErrors;
  result: Hp5eResult | null;
  onChange: (next: Hp5eInput) => void;
}

export function Hp5eForm({ input, errors, result, onChange }: Props) {
  const commit = (next: Hp5eInput) => onChange(syncManualRollSlots(next));
  const set = (patch: Partial<Hp5eInput>) => commit({ ...input, ...patch });

  const selected = classById(input.classId);

  const addRow = () => {
    set({
      multiclassRows: [
        ...input.multiclassRows,
        { classId: 'fighter', levels: '0' },
      ],
    });
  };

  const updateRow = (
    index: number,
    patch: Partial<{ classId: CharacterClassId; levels: string }>
  ) => {
    set({
      multiclassRows: input.multiclassRows.map((row, i) =>
        i === index ? { ...row, ...patch } : row
      ),
    });
  };

  const removeRow = (index: number) => {
    if (input.multiclassRows.length <= 1) return;
    set({
      multiclassRows: input.multiclassRows.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Class and level"
        open={input.classOpen}
        onToggle={() => set({ classOpen: !input.classOpen })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className={checkClass}
            checked={input.multiclass}
            onChange={(e) => set({ multiclass: e.target.checked })}
          />
          Is multiclassing?
        </label>

        {!input.multiclass ? (
          <>
            <div>
              <label className={labelClass} htmlFor="hp5e-class">
                Class
              </label>
              <select
                id="hp5e-class"
                className={selectClass}
                value={input.classId}
                onChange={(e) =>
                  set({ classId: e.target.value as CharacterClassId })
                }
              >
                {CLASSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} (d{c.hitDie})
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Hit Die: d{selected.hitDie}
              </p>
              <FieldError message={errors.classId} />
            </div>
            <div>
              <label className={labelClass} htmlFor="hp5e-level">
                Level
              </label>
              <select
                id="hp5e-level"
                className={selectClass}
                value={input.level}
                onChange={(e) => set({ level: e.target.value })}
              >
                {LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
              <FieldError message={errors.level} />
            </div>
          </>
        ) : (
          <>
            <div>
              <label className={labelClass} htmlFor="hp5e-total-level">
                Total character level
              </label>
              <select
                id="hp5e-total-level"
                className={selectClass}
                value={input.level}
                onChange={(e) => set({ level: e.target.value })}
              >
                {LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
              <FieldError message={errors.level} />
            </div>
            <p className="text-xs text-muted-foreground">
              First row is your starting class (1st-level max Hit Die). Levels
              must sum to the total character level.
            </p>
            {input.multiclassRows.map((row, index) => (
              <div
                key={`mc-${index}`}
                className="grid gap-2 sm:grid-cols-[1fr_5rem_auto]"
              >
                <select
                  className={selectClass}
                  value={row.classId}
                  aria-label={`Multiclass class ${index + 1}`}
                  onChange={(e) =>
                    updateRow(index, {
                      classId: e.target.value as CharacterClassId,
                    })
                  }
                >
                  {CLASSES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} (d{c.hitDie})
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  inputMode="numeric"
                  className={inputClass}
                  value={row.levels}
                  aria-label={`Levels in class ${index + 1}`}
                  onChange={(e) => updateRow(index, { levels: e.target.value })}
                />
                <button
                  type="button"
                  className={btnClass}
                  disabled={input.multiclassRows.length <= 1}
                  onClick={() => removeRow(index)}
                >
                  Remove
                </button>
              </div>
            ))}
            <button type="button" className={btnClass} onClick={addRow}>
              Add class
            </button>
            <FieldError message={errors.multiclass} />
          </>
        )}
      </Section>

      <Section
        title="Other details"
        open={input.detailsOpen}
        onToggle={() => set({ detailsOpen: !input.detailsOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="hp5e-con">
            Constitution modifier
          </label>
          <select
            id="hp5e-con"
            className={selectClass}
            value={input.conMod}
            onChange={(e) => set({ conMod: e.target.value })}
          >
            {CON_MODIFIERS.map((m) => (
              <option key={m} value={m}>
                {m >= 0 ? `+${m}` : m}
              </option>
            ))}
          </select>
          <FieldError message={errors.conMod} />
        </div>

        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className={checkClass}
            checked={input.hillDwarf}
            onChange={(e) => set({ hillDwarf: e.target.checked })}
          />
          Is a Hill Dwarf?
        </label>

        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className={checkClass}
            checked={input.tough}
            onChange={(e) => set({ tough: e.target.checked })}
          />
          Is the character a Tough feat user?
        </label>

        <div>
          <label className={labelClass} htmlFor="hp5e-bonus">
            Additional permanent HP adjustment
          </label>
          <input
            id="hp5e-bonus"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.additionalHp}
            onChange={(e) => set({ additionalHp: e.target.value })}
          />
          <p className="mt-1 text-[11px] text-muted-foreground">
            Not temporary hit points.
          </p>
          <FieldError message={errors.additionalHp} />
        </div>

        <div>
          <label className={labelClass} htmlFor="hp5e-method">
            Level-up HP method
          </label>
          <select
            id="hp5e-method"
            className={selectClass}
            value={input.method}
            onChange={(e) => set({ method: e.target.value as HpMethod })}
          >
            <option value="average">Fixed average Hit Die</option>
            <option value="manual">Manual Hit Die rolls</option>
          </select>
        </div>

        {input.method === 'manual' ? (
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">
              Enter the HP from the Hit Die alone for each level after 1st
              (Constitution is added automatically).
            </p>
            {input.manualRolls.map((roll, i) => (
              <div key={`roll-${i}`}>
                <label className={labelClass} htmlFor={`hp5e-roll-${i}`}>
                  Level {i + 2} Hit Die roll
                </label>
                <input
                  id={`hp5e-roll-${i}`}
                  type="text"
                  inputMode="numeric"
                  className={inputClass}
                  value={roll}
                  onChange={(e) => {
                    const manualRolls = [...input.manualRolls];
                    manualRolls[i] = e.target.value;
                    set({ manualRolls });
                  }}
                />
              </div>
            ))}
            <FieldError message={errors.manualRolls} />
          </div>
        ) : null}
      </Section>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Maximum hit points
        </h3>
        <p className="mt-2 text-3xl font-semibold tabular-nums text-accent">
          {result ? `${result.maxHp} HP` : '—'}
        </p>
        {result ? (
          <div className={`${outClass} mt-3 space-y-1 text-xs`}>
            <p>1st-level HP (die max + CON): {result.breakdown.firstLevelHp}</p>
            <p>
              Later levels (die + CON each): {result.breakdown.subsequentHp}
            </p>
            <p>
              Constitution across all levels: {result.breakdown.constitutionTotal}
            </p>
            <p>Hill Dwarf: {result.breakdown.hillDwarfTotal}</p>
            <p>Tough feat: {result.breakdown.toughTotal}</p>
            <p>Additional adjustment: {result.breakdown.additionalTotal}</p>
            <p className="text-muted-foreground">{result.formulaNote}</p>
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Hit Dice pool</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          You have this many hit dice.
        </p>
        <p className="mt-2 text-sm font-medium text-accent">
          {result?.hitDiceSummary ?? '—'}
        </p>
      </div>
    </div>
  );
}
