'use client';

import {
  FILE_SIZE_UNITS,
  GUIDANCE_NOTE,
  UPLOAD_SPEED_UNITS,
  type FileSizeUnit,
  type UploadSpeedUnit,
  type UploadTimeInput,
  type UploadTimeResult,
  type UtFieldErrors,
} from './types';
import { convertFileSizeUnitValue } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';

interface Props {
  input: UploadTimeInput;
  errors: UtFieldErrors;
  result: UploadTimeResult | null;
  onChange: (next: UploadTimeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function UploadTimeForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<UploadTimeInput>) =>
    onChange({ ...input, ...partial });

  const setFileSizeUnit = (fileSizeUnit: FileSizeUnit) => {
    if (fileSizeUnit === input.fileSizeUnit) return;
    const raw = input.fileSize.trim().replace(/,/g, '');
    const n = Number(raw);
    if (raw !== '' && Number.isFinite(n) && n > 0) {
      const converted = convertFileSizeUnitValue(
        n,
        input.fileSizeUnit,
        fileSizeUnit
      );
      patch({
        fileSizeUnit,
        fileSize: String(Number(converted.toPrecision(12))),
      });
      return;
    }
    patch({ fileSizeUnit });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="ut-size">
          File size
        </label>
        <div className="grid grid-cols-[1fr_5.5rem] gap-2">
          <input
            id="ut-size"
            className={inputClass}
            value={input.fileSize}
            onChange={(e) => patch({ fileSize: e.target.value })}
            placeholder="Enter file size"
            inputMode="decimal"
          />
          <select
            className={selectClass}
            value={input.fileSizeUnit}
            onChange={(e) => setFileSizeUnit(e.target.value as FileSizeUnit)}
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
          Binary units: 1 KB = 1,024 B · 1 MB = 1,024 KB.
        </p>
        <FieldError message={errors.fileSize} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="ut-speed">
          Upload speed
        </label>
        <div className="grid grid-cols-[1fr_6rem] gap-2">
          <input
            id="ut-speed"
            className={inputClass}
            value={input.uploadSpeed}
            onChange={(e) => patch({ uploadSpeed: e.target.value })}
            placeholder="Enter upload speed"
            inputMode="decimal"
          />
          <select
            className={selectClass}
            value={input.uploadSpeedUnit}
            onChange={(e) =>
              patch({ uploadSpeedUnit: e.target.value as UploadSpeedUnit })
            }
            aria-label="Upload speed unit"
          >
            {UPLOAD_SPEED_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Mbps = megabits/s · MB/s = megabytes/s · MB/s = Mbps ÷ 8.
        </p>
        <FieldError message={errors.uploadSpeed} />
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Upload time</p>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="text-xs text-muted-foreground" htmlFor="ut-h">
              Hours
            </label>
            <input
              id="ut-h"
              className={resultInputClass}
              value={result ? result.displayHours : ''}
              readOnly
              disabled
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground" htmlFor="ut-m">
              Minutes
            </label>
            <input
              id="ut-m"
              className={resultInputClass}
              value={result ? result.displayMinutes : ''}
              readOnly
              disabled
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground" htmlFor="ut-s">
              Seconds
            </label>
            <input
              id="ut-s"
              className={resultInputClass}
              value={result ? result.displaySeconds : ''}
              readOnly
              disabled
            />
          </div>
        </div>
        {result ? (
          <div className={`${outClass} mt-3`}>
            <p className="text-xs text-muted-foreground">Estimated upload time</p>
            <p className="mt-1 text-sm font-semibold text-accent">
              {result.displayTime}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
