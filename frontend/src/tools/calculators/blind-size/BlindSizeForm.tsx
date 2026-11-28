'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { convertBlindUnits, parseFractionalInches } from './calculation';
import {
  BLIND_TYPE_LABELS,
  BLIND_UNIT_LABELS,
  BLIND_UNITS,
  DEDUCTION_MODE_LABELS,
  MOUNT_LABELS,
  SIZING_METHOD_LABELS,
  type BlindMountType,
  type BlindSizeFieldErrors,
  type BlindSizeInput,
  type BlindSizeResult,
  type BlindType,
  type BlindUnit,
  type DeductionMode,
  type SizingMethod,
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

interface BlindSizeFormProps {
  input: BlindSizeInput;
  errors: BlindSizeFieldErrors;
  result: BlindSizeResult | null;
  onChange: (next: BlindSizeInput) => void;
}

export function BlindSizeForm({
  input,
  errors,
  result: _result,
  onChange,
}: BlindSizeFormProps) {
  void _result;
  const set = (patch: Partial<BlindSizeInput>) =>
    onChange({ ...input, ...patch });

  const switchUnit = (next: BlindUnit) => {
    if (next === input.unit) return;
    const keys = [
      'topWidth',
      'middleWidth',
      'bottomWidth',
      'leftHeight',
      'centerHeight',
      'rightHeight',
      'openingWidth',
      'openingHeight',
      'overlapLeft',
      'overlapRight',
      'overlapTop',
      'overlapBottom',
      'manualWidthDeduction',
      'recessDepth',
      'requiredRecessDepth',
      'diagonal1',
      'diagonal2',
      'manufacturerTolerance',
    ] as const;
    const patch: Partial<BlindSizeInput> = { unit: next };
    for (const key of keys) {
      const raw = input[key];
      if (!raw.trim()) continue;
      const n = parseFractionalInches(raw);
      if (n === null) continue;
      patch[key] = String(
        Number(convertBlindUnits(n, input.unit, next).toPrecision(8)),
      );
    }
    set(patch);
  };

  const measureField = (
    id: string,
    label: string,
    key: keyof BlindSizeInput,
    error?: string,
  ) => (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <FieldShell error={error}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={String(input[key] ?? '')}
          onChange={(e) => set({ [key]: e.target.value } as Partial<BlindSizeInput>)}
          aria-invalid={Boolean(error)}
        />
      </FieldShell>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );

  return (
    <div className="space-y-4">
      <fieldset>
        <legend className={labelClass}>
          How will you mount your blinds?
          <InfoTooltip content="Inside: within the recess. Outside: covering the opening with overlaps." />
        </legend>
        <div className="flex flex-col gap-2">
          {(Object.keys(MOUNT_LABELS) as BlindMountType[]).map((m) => (
            <label
              key={m}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                input.mountType === m
                  ? 'border-primary bg-primary/5 text-accent'
                  : 'border-border text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                name="blind-mount"
                checked={input.mountType === m}
                onChange={() => set({ mountType: m })}
                className="accent-primary"
              />
              <span>
                <span className="font-medium">{MOUNT_LABELS[m]}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {m === 'inside'
                    ? 'Installed inside the window recess'
                    : 'Mounted above or around the opening'}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="blind-type">
            Blind type
          </label>
          <select
            id="blind-type"
            className={selectClass}
            value={input.blindType}
            onChange={(e) => set({ blindType: e.target.value as BlindType })}
          >
            {(Object.keys(BLIND_TYPE_LABELS) as BlindType[]).map((t) => (
              <option key={t} value={t}>
                {BLIND_TYPE_LABELS[t]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="blind-unit">
            Unit
          </label>
          <select
            id="blind-unit"
            className={selectClass}
            value={input.unit}
            onChange={(e) => switchUnit(e.target.value as BlindUnit)}
          >
            {BLIND_UNITS.map((u) => (
              <option key={u} value={u}>
                {BLIND_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {input.mountType === 'inside' ? (
        <>
          <div>
            <p className={labelClass}>Width measurements</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {measureField('bw-top', 'Width top', 'topWidth', errors.topWidth)}
              {measureField(
                'bw-mid',
                'Width middle',
                'middleWidth',
                errors.middleWidth,
              )}
              {measureField(
                'bw-bot',
                'Width bottom',
                'bottomWidth',
                errors.bottomWidth,
              )}
            </div>
          </div>
          <div>
            <p className={labelClass}>Height measurements</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {measureField(
                'bh-left',
                'Height left',
                'leftHeight',
                errors.leftHeight,
              )}
              {measureField(
                'bh-ctr',
                'Height center',
                'centerHeight',
                errors.centerHeight,
              )}
              {measureField(
                'bh-right',
                'Height right',
                'rightHeight',
                errors.rightHeight,
              )}
            </div>
          </div>

          <fieldset>
            <legend className={labelClass}>
              Who handles the inside-mount deduction?
              <InfoTooltip content="Never assume a universal 1/8–1/2 in deduction. Follow the product’s ordering sheet." />
            </legend>
            <div className="flex flex-col gap-1.5">
              {(Object.keys(DEDUCTION_MODE_LABELS) as DeductionMode[]).map(
                (d) => (
                  <label
                    key={d}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                      input.deductionMode === d
                        ? 'border-primary bg-primary/5 text-accent'
                        : 'border-border text-muted-foreground'
                    }`}
                  >
                    <input
                      type="radio"
                      name="blind-deduct"
                      checked={input.deductionMode === d}
                      onChange={() => set({ deductionMode: d })}
                      className="accent-primary"
                    />
                    {DEDUCTION_MODE_LABELS[d]}
                  </label>
                ),
              )}
            </div>
            {input.deductionMode === 'manual'
              ? measureField(
                  'bw-deduct',
                  `Manual width deduction (${input.unit})`,
                  'manualWidthDeduction',
                  errors.manualWidthDeduction,
                )
              : null}
          </fieldset>
        </>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            {measureField(
              'bo-w',
              'Window opening width',
              'openingWidth',
              errors.openingWidth,
            )}
            {measureField(
              'bo-h',
              'Window opening height',
              'openingHeight',
              errors.openingHeight,
            )}
          </div>
          <div>
            <p className={labelClass}>Coverage overlaps (adjustable)</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {measureField(
                'ol-l',
                'Left overlap',
                'overlapLeft',
                errors.overlapLeft,
              )}
              {measureField(
                'ol-r',
                'Right overlap',
                'overlapRight',
                errors.overlapRight,
              )}
              {measureField(
                'ol-t',
                'Top overlap',
                'overlapTop',
                errors.overlapTop,
              )}
              {measureField(
                'ol-b',
                'Bottom overlap',
                'overlapBottom',
                errors.overlapBottom,
              )}
            </div>
          </div>
        </>
      )}

      <fieldset>
        <legend className={labelClass}>Blind sizing method</legend>
        <div className="flex flex-col gap-1.5">
          {(Object.keys(SIZING_METHOD_LABELS) as SizingMethod[]).map((s) => (
            <label
              key={s}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                input.sizingMethod === s
                  ? 'border-primary bg-primary/5 text-accent'
                  : 'border-border text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                name="blind-sizing"
                checked={input.sizingMethod === s}
                onChange={() => set({ sizingMethod: s })}
                className="accent-primary"
              />
              {SIZING_METHOD_LABELS[s]}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <button
          type="button"
          className="text-xs font-medium text-primary underline"
          onClick={() => set({ showAdvanced: !input.showAdvanced })}
        >
          {input.showAdvanced ? 'Hide' : 'Show'} advanced (recess / diagonals)
        </button>
      </div>

      {input.showAdvanced ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          <p className="text-xs text-muted-foreground">
            Recess depth and diagonals are optional. Do not invent product
            minimums—enter values from the manufacturer.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {measureField(
              'br-d',
              'Available recess depth',
              'recessDepth',
              errors.recessDepth,
            )}
            {measureField(
              'br-req',
              'Required recess depth',
              'requiredRecessDepth',
              errors.requiredRecessDepth,
            )}
            {measureField(
              'bd1',
              'Diagonal 1',
              'diagonal1',
              errors.diagonal1,
            )}
            {measureField(
              'bd2',
              'Diagonal 2',
              'diagonal2',
              errors.diagonal2,
            )}
            {measureField(
              'btol',
              'Manufacturer diagonal tolerance',
              'manufacturerTolerance',
              errors.manufacturerTolerance,
            )}
          </div>
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-sm text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
