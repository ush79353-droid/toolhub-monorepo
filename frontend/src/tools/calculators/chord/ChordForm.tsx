'use client';

import { CHORD_TYPES } from './chord-types';
import { isBlackKey, KEYBOARD_PC_LABELS } from './calculation';
import {
  GUIDANCE_NOTE,
  KEY_OPTIONS,
  ROOT_NOTES,
  type ChordFieldErrors,
  type ChordInput,
  type ChordResult,
  type ChordTypeId,
  type KeyId,
  type RootNoteId,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: ChordInput;
  errors: ChordFieldErrors;
  result: ChordResult | null;
  onChange: (next: ChordInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

const GROUPS = ['Triads', 'Sevenths', 'Sixths', 'Extended', 'Other'] as const;

export function ChordForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<ChordInput>) =>
    onChange({ ...input, ...partial });
  const activePcs = new Set(result?.pitchClasses ?? []);

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="chord-root">
            Root note
          </label>
          <select
            id="chord-root"
            className={selectClass}
            value={input.root}
            onChange={(e) => patch({ root: e.target.value as RootNoteId })}
          >
            {ROOT_NOTES.map((n) => (
              <option key={n.id} value={n.id}>
                {n.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="chord-type">
            Chord type
          </label>
          <select
            id="chord-type"
            className={selectClass}
            value={input.chordType}
            onChange={(e) =>
              patch({ chordType: e.target.value as ChordTypeId })
            }
          >
            {GROUPS.map((group) => (
              <optgroup key={group} label={group}>
                {CHORD_TYPES.filter((c) => c.group === group).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="chord-key">
            Musical key (optional)
          </label>
          <select
            id="chord-key"
            className={selectClass}
            value={input.key}
            onChange={(e) => patch({ key: e.target.value as KeyId })}
          >
            {KEY_OPTIONS.map((k) => (
              <option key={k.id} value={k.id}>
                {k.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {result ? (
        <div className={`${outClass} space-y-2`}>
          <p className="text-xs font-medium uppercase tracking-wide text-primary">
            Selected chord
          </p>
          <p className="text-lg font-semibold text-accent">{result.chordName}</p>
          <p className="text-sm text-accent">
            <span className="text-muted-foreground">Notes:</span>{' '}
            {result.notesJoined}
          </p>
          <p className="text-sm text-accent">
            <span className="text-muted-foreground">Formula:</span>{' '}
            {result.formula}
          </p>
          <p className="text-sm text-accent">
            <span className="text-muted-foreground">Intervals:</span>{' '}
            {result.intervalsJoined}
          </p>
          {result.keyLabel ? (
            <p className="text-xs text-muted-foreground">
              {result.inSelectedKey
                ? `All tones belong to ${result.keyLabel}.`
                : `Contains tones outside ${result.keyLabel}.`}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className={sectionClass}>
        <p className="mb-2 text-xs font-medium text-accent">
          Keyboard (pitch classes)
        </p>
        <div
          className="relative flex h-20 w-full overflow-hidden rounded-lg border border-border bg-white"
          aria-hidden
        >
          {KEYBOARD_PC_LABELS.map((label, pc) => {
            const black = isBlackKey(pc);
            const on = activePcs.has(pc);
            if (black) {
              return (
                <div
                  key={label}
                  className={`absolute top-0 z-10 h-[58%] w-[7%] -translate-x-1/2 rounded-b-md border border-black/40 ${
                    on ? 'bg-primary' : 'bg-accent'
                  }`}
                  style={{ left: `${(pc / 12) * 100 + 100 / 24}%` }}
                  title={label}
                />
              );
            }
            return null;
          })}
          <div className="relative z-0 flex h-full w-full">
            {KEYBOARD_PC_LABELS.map((label, pc) => {
              if (isBlackKey(pc)) return null;
              const on = activePcs.has(pc);
              return (
                <div
                  key={label}
                  className={`flex flex-1 flex-col justify-end border-r border-border px-0.5 pb-1 text-center text-[10px] last:border-r-0 ${
                    on
                      ? 'bg-primary/20 font-semibold text-primary'
                      : 'bg-white text-muted-foreground'
                  }`}
                >
                  {label}
                </div>
              );
            })}
          </div>
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          Highlighted keys are chord pitch classes (enharmonics share a key).
        </p>
      </div>
    </div>
  );
}
