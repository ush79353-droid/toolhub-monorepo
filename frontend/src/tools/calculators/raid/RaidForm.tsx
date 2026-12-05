'use client';

import * as React from 'react';
import { formatPct, formatStorage } from './calculation';
import { RaidDiagram } from './RaidDiagram';
import { convertDisplayedStorage } from './units';
import {
  GUIDANCE_NOTE,
  RAID_OPTIONS,
  STORAGE_UNITS,
  getRaidMinimumDisks,
  type RaidFieldErrors,
  type RaidInput,
  type RaidLevel,
  type RaidResult,
  type StorageUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 font-mono text-sm text-primary outline-none';

interface Props {
  input: RaidInput;
  errors: RaidFieldErrors;
  result: RaidResult | null;
  onChange: (next: RaidInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function RaidForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<RaidInput>) =>
    onChange({ ...input, ...partial });
  const needsGroup = input.level === 'raid50' || input.level === 'raid60';
  const min = getRaidMinimumDisks(input.level);
  const diskCount = Math.max(1, Number(input.disks) || min);

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="raid-level">
            RAID level
          </label>
          <select
            id="raid-level"
            className={`${selectClass} w-full`}
            value={input.level}
            onChange={(e) => {
              const level = e.target.value as RaidLevel;
              const nextMin = getRaidMinimumDisks(level);
              const n = Number(input.disks);
              const disks =
                !Number.isInteger(n) || n < nextMin
                  ? String(nextMin)
                  : input.disks;
              let disksPerGroup = input.disksPerGroup;
              if (level === 'raid50') disksPerGroup = '3';
              if (level === 'raid60') disksPerGroup = '4';
              patch({ level, disks, disksPerGroup });
            }}
          >
            {RAID_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Minimum disks: {min}
          </p>
        </div>

        <div>
          <label className={labelClass} htmlFor="raid-disks">
            Number of disks
          </label>
          <input
            id="raid-disks"
            className={inputClass}
            inputMode="numeric"
            value={input.disks}
            onChange={(e) => patch({ disks: e.target.value })}
          />
          <FieldError message={errors.disks} />
        </div>

        {needsGroup ? (
          <div>
            <label className={labelClass} htmlFor="raid-k">
              Disks per subgroup
            </label>
            <input
              id="raid-k"
              className={inputClass}
              inputMode="numeric"
              value={input.disksPerGroup}
              onChange={(e) => patch({ disksPerGroup: e.target.value })}
            />
            <FieldError message={errors.disksPerGroup} />
          </div>
        ) : null}

        <div>
          <label className={labelClass} htmlFor="raid-cap">
            Individual disk capacity
          </label>
          <div className="flex gap-2">
            <input
              id="raid-cap"
              className={inputClass}
              inputMode="decimal"
              value={input.diskCapacity}
              onChange={(e) => patch({ diskCapacity: e.target.value })}
            />
            <select
              className={`${selectClass} w-[5.5rem] shrink-0`}
              value={input.capacityUnit}
              onChange={(e) => {
                const next = e.target.value as StorageUnit;
                patch({
                  diskCapacity: convertDisplayedStorage(
                    input.diskCapacity,
                    input.capacityUnit,
                    next
                  ),
                  capacityUnit: next,
                  displayUnit: next,
                });
              }}
              aria-label="Capacity unit"
            >
              {STORAGE_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.diskCapacity} />
          <p className="mt-1 text-[11px] text-muted-foreground">
            1 TB = 1000 GB · 1 TiB = 1024 GiB · equal disk sizes assumed
          </p>
        </div>
      </div>

      <RaidDiagram
        level={input.level}
        disks={diskCount}
        disksPerGroup={
          needsGroup ? Number(input.disksPerGroup) || null : null
        }
      />

      <div className={`${outClass} space-y-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-accent">Results</p>
          <select
            className={`${selectClass} w-[5.5rem]`}
            value={input.displayUnit}
            onChange={(e) =>
              patch({ displayUnit: e.target.value as StorageUnit })
            }
            aria-label="Display unit"
          >
            {STORAGE_UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <p className={labelClass}>Usable storage capacity</p>
          <input
            readOnly
            className={resultInputClass}
            value={
              result
                ? formatStorage(result.usableBytes, input.displayUnit)
                : ''
            }
            placeholder="—"
            aria-live="polite"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className={labelClass}>Total raw capacity</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result
                  ? formatStorage(result.rawBytes, input.displayUnit)
                  : ''
              }
              placeholder="—"
            />
          </div>
          <div>
            <p className={labelClass}>Redundant capacity</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result
                  ? formatStorage(result.redundantBytes, input.displayUnit)
                  : ''
              }
              placeholder="—"
            />
          </div>
          <div>
            <p className={labelClass}>Storage efficiency</p>
            <input
              readOnly
              className={resultInputClass}
              value={result ? formatPct(result.efficiencyPct) : ''}
              placeholder="—"
            />
          </div>
          <div>
            <p className={labelClass}>Guaranteed disk failures</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result != null ? String(result.guaranteedFailures) : ''
              }
              placeholder="—"
            />
          </div>
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">
            {result.faultToleranceText} · RAID is not a backup.
          </p>
        ) : null}
      </div>

      <div className={`${sectionClass} text-xs text-muted-foreground`}>
        <p className="mb-1 font-semibold text-accent">Performance (relative)</p>
        <p>
          Reads/writes depend on controller, drive type, cache, and workload —
          no fixed IOPS promised. Parity levels (5/6/50/60) add write overhead;
          striped mirrors (0/10) favor throughput.
        </p>
      </div>
    </div>
  );
}
