'use client';

import type { ReactNode } from 'react';
import {
  GAME_OPTIONS,
  GUIDANCE_NOTE,
  getGameConfig,
  type EdpiFieldErrors,
  type EdpiInput,
  type EdpiResult,
  type GameType,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: EdpiInput;
  errors: EdpiFieldErrors;
  result: EdpiResult | null;
  onChange: (next: EdpiInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Accordion({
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
    <div className="rounded-xl border border-border bg-muted/15">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-[13px] font-semibold text-accent sm:px-4"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>{title}</span>
        <span
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white text-xs transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden
        >
          ▾
        </span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-border px-3.5 pb-3.5 pt-3 sm:px-4">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function EdpiForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<EdpiInput>) =>
    onChange({ ...input, ...partial });
  const cfg = getGameConfig(input.game);

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="edpi-game">
          Mouse sensitivity type
        </label>
        <select
          id="edpi-game"
          className={selectClass}
          value={input.game}
          onChange={(e) => patch({ game: e.target.value as GameType })}
        >
          {GAME_OPTIONS.map((g) => (
            <option key={g.value} value={g.value}>
              {g.label}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-xs text-muted-foreground">
          {cfg.sensitivityHint}
        </p>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="edpi-dpi">
          Mouse DPI
        </label>
        <div className="flex gap-2">
          <input
            id="edpi-dpi"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.mouseDpi}
            onChange={(e) => patch({ mouseDpi: e.target.value })}
            aria-invalid={Boolean(errors.mouseDpi)}
          />
          <span className="inline-flex h-11 shrink-0 items-center rounded-lg border border-border bg-muted/40 px-3 text-sm text-muted-foreground">
            DPI
          </span>
        </div>
        <FieldError message={errors.mouseDpi} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="edpi-sens">
          In-game sensitivity
        </label>
        <div className="flex gap-2">
          <input
            id="edpi-sens"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.sensitivity}
            onChange={(e) => patch({ sensitivity: e.target.value })}
            aria-invalid={Boolean(errors.sensitivity)}
          />
          {cfg.usesPercent ? (
            <span className="inline-flex h-11 shrink-0 items-center rounded-lg border border-border bg-muted/40 px-3 text-sm text-muted-foreground">
              %
            </span>
          ) : null}
        </div>
        <FieldError message={errors.sensitivity} />
      </div>

      <Accordion
        title="Additional sensitivity settings"
        open={input.additionalOpen}
        onToggle={() => patch({ additionalOpen: !input.additionalOpen })}
      >
        <p className="text-xs text-muted-foreground">
          Optional notes only — not used in the eDPI formula.
        </p>
        {input.game === 'fortnite' ? (
          <>
            <NoteField
              id="edpi-h"
              label="Horizontal sensitivity"
              value={input.noteHorizontal}
              onChange={(noteHorizontal) => patch({ noteHorizontal })}
            />
            <NoteField
              id="edpi-v"
              label="Vertical sensitivity"
              value={input.noteVertical}
              onChange={(noteVertical) => patch({ noteVertical })}
            />
            <NoteField
              id="edpi-t"
              label="Targeting sensitivity"
              value={input.noteTargeting}
              onChange={(noteTargeting) => patch({ noteTargeting })}
            />
            <NoteField
              id="edpi-s"
              label="Scope sensitivity"
              value={input.noteScope}
              onChange={(noteScope) => patch({ noteScope })}
            />
          </>
        ) : null}
        {input.game === 'csgo' ? (
          <>
            <NoteField
              id="edpi-cs-m"
              label="Mouse sensitivity (notes)"
              value={input.noteHorizontal}
              onChange={(noteHorizontal) => patch({ noteHorizontal })}
            />
            <NoteField
              id="edpi-cs-z"
              label="Zoom sensitivity multiplier"
              value={input.noteZoom}
              onChange={(noteZoom) => patch({ noteZoom })}
            />
          </>
        ) : null}
        {input.game === 'valorant' ? (
          <>
            <NoteField
              id="edpi-val-g"
              label="General sensitivity (notes)"
              value={input.noteHorizontal}
              onChange={(noteHorizontal) => patch({ noteHorizontal })}
            />
            <NoteField
              id="edpi-val-sc"
              label="Scoped sensitivity"
              value={input.noteScope}
              onChange={(noteScope) => patch({ noteScope })}
            />
            <NoteField
              id="edpi-val-ads"
              label="ADS sensitivity"
              value={input.noteTargeting}
              onChange={(noteTargeting) => patch({ noteTargeting })}
            />
          </>
        ) : null}
        {input.game === 'custom' ? (
          <NoteField
            id="edpi-custom"
            label="Custom sensitivity notes / multiplier"
            value={input.noteCustom}
            onChange={(noteCustom) => patch({ noteCustom })}
          />
        ) : null}
      </Accordion>

      <div className={outClass}>
        <p className="mb-3 text-[13px] font-semibold text-accent">Results</p>
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="edpi-out">
              eDPI (effective dots per inch)
            </label>
            <input
              id="edpi-out"
              type="text"
              readOnly
              className={resultInputClass}
              value={result?.displayEdpi ?? '—'}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="edpi-out-dpi">
              Mouse DPI
            </label>
            <input
              id="edpi-out-dpi"
              type="text"
              readOnly
              className={resultInputClass}
              value={result?.displayDpi ?? '—'}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="edpi-out-sens">
              In-game sensitivity
            </label>
            <input
              id="edpi-out-sens"
              type="text"
              readOnly
              className={resultInputClass}
              value={result?.displaySensitivity ?? '—'}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="edpi-out-type">
              Sensitivity type
            </label>
            <input
              id="edpi-out-type"
              type="text"
              readOnly
              className={resultInputClass}
              value={result?.gameLabel ?? '—'}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="edpi-out-formula">
              Calculation formula
            </label>
            <input
              id="edpi-out-formula"
              type="text"
              readOnly
              className={resultInputClass}
              value={result?.formulaLabel ?? '—'}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function NoteField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        className={inputClass}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
