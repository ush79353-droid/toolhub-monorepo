'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import {
  formatDateTime,
  formatHumanDuration,
  secondsToUnit,
} from './calculation';
import {
  GUIDANCE_NOTE,
  MODE_OPTIONS,
  TIME_UNITS,
  type DeadlineStatus,
  type RenderMode,
  type ThreeDRenderFieldErrors,
  type ThreeDRenderInput,
  type ThreeDRenderResult,
  type TimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const radioRowClass = 'flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-4 text-sm text-accent';

interface Props {
  input: ThreeDRenderInput;
  errors: ThreeDRenderFieldErrors;
  result: ThreeDRenderResult | null;
  onChange: (next: ThreeDRenderInput) => void;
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
        <div className="space-y-3.5 border-t border-border px-3.5 pb-3.5 pt-3 sm:px-4">
          {children}
        </div>
      ) : null}
    </div>
  );
}

function statusLabel(status: DeadlineStatus): string {
  switch (status) {
    case 'achievable':
      return 'Deadline achievable';
    case 'at-risk':
      return 'Deadline at risk';
    case 'not-achievable':
      return 'Deadline not achievable';
    default:
      return 'No deadline comparison';
  }
}

function statusClass(status: DeadlineStatus): string {
  switch (status) {
    case 'achievable':
      return 'text-emerald-700';
    case 'at-risk':
      return 'text-amber-700';
    case 'not-achievable':
      return 'text-rose-700';
    default:
      return 'text-muted-foreground';
  }
}

export function ThreeDRenderForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [summaryOpen, setSummaryOpen] = useState(input.summaryOpen);
  const [electricityOpen, setElectricityOpen] = useState(
    input.electricityOpen,
  );

  const patch = (partial: Partial<ThreeDRenderInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className={labelClass}>I need to find the…</p>
        <div className={radioRowClass} role="radiogroup" aria-label="Calculation mode">
          {MODE_OPTIONS.map((opt) => (
            <label key={opt.id} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="tdr-mode"
                value={opt.id}
                checked={input.mode === opt.id}
                onChange={() => patch({ mode: opt.id as RenderMode })}
              />
              <span
                className={
                  input.mode === opt.id ? 'font-medium' : 'font-normal'
                }
              >
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="tdr-tpf">
          Time per frame (T)
        </label>
        <div className="grid grid-cols-[1fr_7rem] gap-2">
          <input
            id="tdr-tpf"
            className={inputClass}
            value={input.timePerFrame}
            onChange={(e) => patch({ timePerFrame: e.target.value })}
            inputMode="decimal"
            placeholder="e.g. 10"
          />
          <select
            className={selectClass}
            value={input.timeUnit}
            onChange={(e) =>
              patch({ timeUnit: e.target.value as TimeUnit })
            }
            aria-label="Time per frame unit"
          >
            {TIME_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.timePerFrame} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="tdr-frames">
          Number of frames (N)
        </label>
        <input
          id="tdr-frames"
          className={inputClass}
          value={input.frames}
          onChange={(e) => patch({ frames: e.target.value })}
          inputMode="numeric"
          placeholder="e.g. 600"
        />
        <FieldError message={errors.frames} />
      </div>

      {input.mode === 'total-time' ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="tdr-machines">
            Number of machines (M)
          </label>
          <input
            id="tdr-machines"
            className={inputClass}
            value={input.machines}
            onChange={(e) => patch({ machines: e.target.value })}
            inputMode="numeric"
            placeholder="e.g. 5"
          />
          <FieldError message={errors.machines} />
        </div>
      ) : null}

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="tdr-start">
          Start time
        </label>
        <input
          id="tdr-start"
          type="datetime-local"
          className={inputClass}
          value={input.startTime}
          onChange={(e) => patch({ startTime: e.target.value })}
        />
        <FieldError message={errors.startTime} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="tdr-finish">
          Finish time
          {input.mode === 'machines-needed' ? (
            <span className="font-normal text-muted-foreground">
              (deadline)
            </span>
          ) : null}
        </label>
        <input
          id="tdr-finish"
          type="datetime-local"
          className={inputClass}
          value={input.finishTime}
          onChange={(e) => patch({ finishTime: e.target.value })}
        />
        <FieldError message={errors.finishTime} />
      </div>

      <div className={outClass}>
        <p className={labelClass}>
          {input.mode === 'total-time'
            ? 'Total render time'
            : 'Required machines'}
        </p>
        {input.mode === 'total-time' ? (
          <div className="grid grid-cols-[1fr_7rem] gap-2">
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? String(
                      Number(result.totalRenderDisplay.toPrecision(8)),
                    )
                  : ''
              }
              aria-label="Total render time value"
            />
            <select
              className={selectClass}
              value={input.resultTimeUnit}
              onChange={(e) =>
                patch({ resultTimeUnit: e.target.value as TimeUnit })
              }
              aria-label="Result time unit"
            >
              {TIME_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <input
            className={resultInputClass}
            readOnly
            disabled
            value={
              result?.requiredMachines != null
                ? String(result.requiredMachines)
                : ''
            }
            aria-label="Required machines"
          />
        )}
        {result ? (
          <div className="mt-3 space-y-1 text-xs text-muted-foreground">
            <p>
              Human-readable:{' '}
              <span className="font-medium text-accent">
                {result.humanDuration}
              </span>
            </p>
            {result.completionMs != null ? (
              <p>
                Estimated completion:{' '}
                <span className="font-medium text-accent">
                  {formatDateTime(result.completionMs)}
                </span>
              </p>
            ) : null}
            {result.availableSeconds != null ? (
              <p>
                Available window:{' '}
                {formatHumanDuration(result.availableSeconds)}
              </p>
            ) : null}
            {result.maxTimePerFrameSeconds != null ? (
              <p>
                Max time per frame to meet deadline:{' '}
                {Number(
                  secondsToUnit(
                    result.maxTimePerFrameSeconds,
                    result.timeUnit,
                  ).toPrecision(6),
                )}{' '}
                {result.timeUnit}
              </p>
            ) : null}
            <p className={statusClass(result.deadlineStatus)}>
              {statusLabel(result.deadlineStatus)}
            </p>
          </div>
        ) : null}
      </div>

      <Accordion
        title="Animation summary"
        open={summaryOpen}
        onToggle={() => {
          const next = !summaryOpen;
          setSummaryOpen(next);
          patch({ summaryOpen: next });
        }}
      >
        {result ? (
          <dl className="grid gap-2 text-sm text-accent sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">Total frames</dt>
              <dd className="font-medium tabular-nums">{result.frames}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Time per frame</dt>
              <dd className="font-medium tabular-nums">
                {result.timePerFrameDisplay} {result.timeUnit}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Total workload
              </dt>
              <dd className="font-medium">
                {formatHumanDuration(result.workloadSeconds)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Machines</dt>
              <dd className="font-medium tabular-nums">
                {result.machinesUsed}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Est. total duration
              </dt>
              <dd className="font-medium">{result.humanDuration}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Frame distribution
              </dt>
              <dd className="font-medium text-xs leading-relaxed">
                {result.distribution.machinesWithExtra > 0
                  ? `${result.distribution.machinesWithExtra}×${result.distribution.framesHigh} frames, ${result.distribution.machinesBase}×${result.distribution.framesBase} frames`
                  : `${result.machinesUsed}×${result.distribution.framesBase} frames`}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Start</dt>
              <dd className="font-medium">
                {result.startMs != null
                  ? formatDateTime(result.startMs)
                  : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Est. finish
              </dt>
              <dd className="font-medium">
                {result.completionMs != null
                  ? formatDateTime(result.completionMs)
                  : '—'}
              </dd>
            </div>
          </dl>
        ) : (
          <p className="text-xs text-muted-foreground">
            Enter valid render inputs to see the animation summary.
          </p>
        )}
      </Accordion>

      <Accordion
        title="Rendering electricity cost"
        open={electricityOpen}
        onToggle={() => {
          const next = !electricityOpen;
          setElectricityOpen(next);
          patch({ electricityOpen: next });
        }}
      >
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="tdr-power">
              Machine power consumption (W)
            </label>
            <input
              id="tdr-power"
              className={inputClass}
              value={input.powerWatts}
              onChange={(e) => patch({ powerWatts: e.target.value })}
              inputMode="decimal"
              placeholder="e.g. 500"
            />
            <FieldError message={errors.powerWatts} />
          </div>
          <div>
            <label className={labelClass} htmlFor="tdr-price">
              Electricity price per kWh
            </label>
            <input
              id="tdr-price"
              className={inputClass}
              value={input.electricityPrice}
              onChange={(e) => patch({ electricityPrice: e.target.value })}
              inputMode="decimal"
              placeholder="e.g. 0.20"
            />
            <FieldError message={errors.electricityPrice} />
          </div>
          <div>
            <label className={labelClass} htmlFor="tdr-util">
              Machine utilization (%)
            </label>
            <input
              id="tdr-util"
              className={inputClass}
              value={input.utilizationPercent}
              onChange={(e) =>
                patch({ utilizationPercent: e.target.value })
              }
              inputMode="decimal"
              placeholder="100"
            />
            <FieldError message={errors.utilizationPercent} />
          </div>
          {result?.electricity ? (
            <dl className="grid gap-2 rounded-lg border border-border bg-white px-3 py-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted-foreground">
                  Combined power
                </dt>
                <dd className="font-medium tabular-nums">
                  {result.electricity.combinedPowerKw} kW
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  Operating hours
                </dt>
                <dd className="font-medium tabular-nums">
                  {result.electricity.operatingHours}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  Energy use
                </dt>
                <dd className="font-medium tabular-nums">
                  {result.electricity.energyKwh} kWh
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  Estimated cost
                </dt>
                <dd className="font-medium tabular-nums">
                  {result.electricity.estimatedCost}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="text-xs text-muted-foreground">
              Enter power and price to estimate energy use. Figures are
              approximate — not a utility bill.
            </p>
          )}
        </div>
      </Accordion>
    </div>
  );
}
