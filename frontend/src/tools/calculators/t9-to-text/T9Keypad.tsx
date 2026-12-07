'use client';

import { KEYPAD_KEYS } from './mappings';

const keyClass =
  'flex h-[4.25rem] w-full flex-col items-center justify-center rounded-xl border border-border bg-white shadow-sm transition hover:border-primary/40 hover:bg-primary/5 active:scale-[0.97] active:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-border disabled:hover:bg-white disabled:active:scale-100 sm:h-[4.5rem]';

interface Props {
  disabled?: boolean;
  onDigit: (digit: string) => void;
  onSpace?: () => void;
}

export function T9Keypad({ disabled = false, onDigit, onSpace }: Props) {
  return (
    <div
      className="mx-auto grid w-full max-w-sm grid-cols-3 gap-2.5 sm:gap-3"
      role="group"
      aria-label="T9 telephone keypad"
    >
      {KEYPAD_KEYS.map(({ digit, letters }) => (
        <button
          key={digit}
          type="button"
          disabled={disabled}
          onClick={() => onDigit(digit)}
          aria-label={
            letters
              ? `Key ${digit}, letters ${letters.split('').join(' ')}`
              : `Key ${digit}`
          }
          className={keyClass}
        >
          <span className="text-2xl font-semibold leading-none text-accent sm:text-[1.65rem]">
            {digit}
          </span>
          {letters ? (
            <span className="mt-1 text-[10px] font-medium tracking-[0.18em] text-muted-foreground sm:text-[11px]">
              {letters}
            </span>
          ) : (
            <span className="mt-1 text-[10px] text-muted-foreground/70">
              &nbsp;
            </span>
          )}
        </button>
      ))}
      <button
        type="button"
        disabled={disabled}
        onClick={() => (onSpace ? onSpace() : onDigit('0'))}
        aria-label="Key 0, space"
        className={`${keyClass} col-start-2`}
      >
        <span className="text-2xl font-semibold leading-none text-accent sm:text-[1.65rem]">
          0
        </span>
        <span className="mt-1 text-[10px] font-medium tracking-wide text-muted-foreground sm:text-[11px]">
          SPACE
        </span>
      </button>
    </div>
  );
}
