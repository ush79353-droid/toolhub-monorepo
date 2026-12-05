'use client';

import {
  FILE_SIZE_UNITS,
  GUIDANCE_NOTE,
  SPEED_UNITS,
  type DataTransferInput,
  type DataTransferResult,
  type DtFieldErrors,
  type FileSizeUnit,
  type SolveFor,
  type SpeedUnit,
} from './types';
import { splitSeconds } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: DataTransferInput;
  errors: DtFieldErrors;
  result: DataTransferResult | null;
  onChange: (next: DataTransferInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/50 py-1.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums font-medium text-accent">{value}</span>
    </div>
  );
}

export function DataTransferForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<DataTransferInput>) =>
    onChange({ ...input, ...partial });

  const setSolveFor = (solveFor: SolveFor) => {
    if (solveFor === input.solveFor) return;
    if (result && solveFor === 'time') {
      const parts = splitSeconds(result.timeSeconds);
      patch({
        solveFor,
        hours: String(parts.hours),
        minutes: String(parts.minutes),
        seconds: String(Number(parts.seconds.toFixed(3))),
      });
      return;
    }
    patch({ solveFor });
  };

  const sizeDisabled = input.solveFor === 'size';
  const speedDisabled = input.solveFor === 'speed';
  const timeDisabled = input.solveFor === 'time';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="dt-solve">
          I want to calculate…
        </label>
        <select
          id="dt-solve"
          className={selectClass}
          value={input.solveFor}
          onChange={(e) => setSolveFor(e.target.value as SolveFor)}
        >
          <option value="time">Transfer time</option>
          <option value="speed">Transfer speed</option>
          <option value="size">Data transferred</option>
        </select>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="dt-size">
          File size
          {sizeDisabled ? ' (result)' : ''}
        </label>
        <div className="grid grid-cols-[1fr_5.5rem] gap-2">
          <input
            id="dt-size"
            className={inputClass}
            value={
              sizeDisabled && result ? result.displayFileSize : input.fileSize
            }
            onChange={(e) => patch({ fileSize: e.target.value })}
            placeholder="Enter file size"
            inputMode="decimal"
            readOnly={sizeDisabled}
            disabled={sizeDisabled}
          />
          <select
            className={selectClass}
            value={input.fileSizeUnit}
            onChange={(e) =>
              patch({ fileSizeUnit: e.target.value as FileSizeUnit })
            }
            disabled={sizeDisabled}
            aria-label="File size unit"
          >
            {FILE_SIZE_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          SI: KB=10³ B · IEC: KiB=2¹⁰ B.
        </p>
        <FieldError message={errors.fileSize} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="dt-speed">
          Transfer speed
          {speedDisabled ? ' (result)' : ''}
        </label>
        <div className="grid grid-cols-[1fr_6.5rem] gap-2">
          <input
            id="dt-speed"
            className={inputClass}
            value={
              speedDisabled && result ? result.displaySpeed : input.speed
            }
            onChange={(e) => patch({ speed: e.target.value })}
            placeholder="Enter transfer speed"
            inputMode="decimal"
            readOnly={speedDisabled}
            disabled={speedDisabled}
          />
          <select
            className={selectClass}
            value={input.speedUnit}
            onChange={(e) =>
              patch({ speedUnit: e.target.value as SpeedUnit })
            }
            disabled={speedDisabled}
            aria-label="Speed unit"
          >
            {SPEED_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          bit/s units are bits; B/s·KB/s·MB/s are bytes (×8). 1 MB/s = 8 Mbit/s.
        </p>
        <FieldError message={errors.speed} />
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>
          Time
          {timeDisabled ? ' (result)' : ''}
        </p>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="text-xs text-muted-foreground" htmlFor="dt-h">
              Hours
            </label>
            <input
              id="dt-h"
              className={inputClass}
              value={
                timeDisabled && result
                  ? String(splitSeconds(result.timeSeconds).hours)
                  : input.hours
              }
              onChange={(e) => patch({ hours: e.target.value })}
              inputMode="decimal"
              readOnly={timeDisabled}
              disabled={timeDisabled}
            />
            <FieldError message={errors.hours} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground" htmlFor="dt-m">
              Minutes
            </label>
            <input
              id="dt-m"
              className={inputClass}
              value={
                timeDisabled && result
                  ? String(splitSeconds(result.timeSeconds).minutes)
                  : input.minutes
              }
              onChange={(e) => patch({ minutes: e.target.value })}
              inputMode="decimal"
              readOnly={timeDisabled}
              disabled={timeDisabled}
            />
            <FieldError message={errors.minutes} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground" htmlFor="dt-s">
              Seconds
            </label>
            <input
              id="dt-s"
              className={inputClass}
              value={
                timeDisabled && result
                  ? String(
                      Number(
                        splitSeconds(result.timeSeconds).seconds.toFixed(3)
                      )
                    )
                  : input.seconds
              }
              onChange={(e) => patch({ seconds: e.target.value })}
              inputMode="decimal"
              readOnly={timeDisabled}
              disabled={timeDisabled}
            />
            <FieldError message={errors.seconds} />
          </div>
        </div>
        <FieldError message={errors.time} />
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Result</h3>
        {!result ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter the two known values to calculate the third.
          </p>
        ) : (
          <div className="mt-2">
            <Stat label="File size" value={result.displayFileSize} />
            <Stat label="Speed" value={result.displaySpeed} />
            <Stat label="Time" value={result.displayTime} />
            <Stat label="As Mbit/s" value={result.displayMbps} />
            <Stat label="As MB/s" value={result.displayMBps} />
            {result.solveFor === 'time' ? (
              <Stat
                label="Total seconds"
                value={String(Number(result.timeSeconds.toFixed(3)))}
              />
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
