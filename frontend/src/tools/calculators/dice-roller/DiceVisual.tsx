'use client';

/** Classic pip layouts for faces 1–6 (CSS grid 3×3). */
const PIP_MAP: Record<number, readonly number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function SixSidedDie({
  value,
  rolling,
  size = 'md',
}: {
  value: number;
  rolling?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const face = Math.min(6, Math.max(1, Math.round(value) || 1));
  const pips = PIP_MAP[face] ?? PIP_MAP[1]!;
  const dim =
    size === 'lg' ? 'h-24 w-24 sm:h-28 sm:w-28' : size === 'sm' ? 'h-12 w-12' : 'h-16 w-16 sm:h-20 sm:w-20';
  const pip =
    size === 'lg' ? 'h-3.5 w-3.5' : size === 'sm' ? 'h-2 w-2' : 'h-2.5 w-2.5';
  const reduce = prefersReducedMotion();

  return (
    <div
      aria-label={`Die showing ${face}`}
      className={`relative grid grid-cols-3 grid-rows-3 place-items-center rounded-xl border border-slate-700 bg-slate-900 p-2 shadow-[0_8px_20px_-8px_rgba(15,23,42,0.55)] ${dim} ${
        rolling && !reduce ? 'animate-[dice-shake_0.55s_ease-in-out]' : ''
      }`}
    >
      {Array.from({ length: 9 }, (_, i) => (
        <span
          key={i}
          className={`rounded-full ${pip} ${
            pips.includes(i) ? 'bg-white' : 'bg-transparent'
          }`}
        />
      ))}
    </div>
  );
}

export function NumberedDieCard({
  value,
  sides,
  rolling,
}: {
  value: number;
  sides: number;
  rolling?: boolean;
}) {
  const reduce = prefersReducedMotion();
  return (
    <div
      aria-label={`D${sides} showing ${value}`}
      className={`flex h-14 min-w-[3.25rem] flex-col items-center justify-center rounded-xl border border-primary/25 bg-primary/5 px-2 shadow-sm ${
        rolling && !reduce ? 'animate-[dice-shake_0.55s_ease-in-out]' : ''
      }`}
    >
      <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
        D{sides}
      </span>
      <span className="text-xl font-semibold tabular-nums text-accent">
        {value}
      </span>
    </div>
  );
}

/** Lightweight original polyhedra sketches for the shapes section. */
export function DiceShapeIcon({
  kind,
}: {
  kind: 'd4' | 'd6' | 'd8' | 'd10' | 'd12' | 'd20';
}) {
  const common = 'h-16 w-16 text-sky-800';
  switch (kind) {
    case 'd4':
      return (
        <svg viewBox="0 0 64 64" className={common} aria-hidden>
          <polygon
            points="32,8 56,52 8,52"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2"
          />
          <text x="32" y="42" textAnchor="middle" fontSize="12" fill="currentColor">
            4
          </text>
        </svg>
      );
    case 'd6':
      return (
        <svg viewBox="0 0 64 64" className={common} aria-hidden>
          <rect
            x="14"
            y="14"
            width="36"
            height="36"
            rx="6"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="24" cy="24" r="2.5" fill="currentColor" />
          <circle cx="40" cy="24" r="2.5" fill="currentColor" />
          <circle cx="24" cy="40" r="2.5" fill="currentColor" />
          <circle cx="40" cy="40" r="2.5" fill="currentColor" />
          <circle cx="32" cy="32" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'd8':
      return (
        <svg viewBox="0 0 64 64" className={common} aria-hidden>
          <polygon
            points="32,6 54,32 32,58 10,32"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2"
          />
          <text x="32" y="36" textAnchor="middle" fontSize="12" fill="currentColor">
            8
          </text>
        </svg>
      );
    case 'd10':
      return (
        <svg viewBox="0 0 64 64" className={common} aria-hidden>
          <polygon
            points="32,6 50,22 44,52 20,52 14,22"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2"
          />
          <text x="32" y="36" textAnchor="middle" fontSize="11" fill="currentColor">
            10
          </text>
        </svg>
      );
    case 'd12':
      return (
        <svg viewBox="0 0 64 64" className={common} aria-hidden>
          <polygon
            points="32,6 50,16 56,34 44,52 20,52 8,34 14,16"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2"
          />
          <text x="32" y="36" textAnchor="middle" fontSize="11" fill="currentColor">
            12
          </text>
        </svg>
      );
    case 'd20':
      return (
        <svg viewBox="0 0 64 64" className={common} aria-hidden>
          <polygon
            points="32,4 52,16 58,36 44,54 20,54 6,36 12,16"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2"
          />
          <text x="32" y="36" textAnchor="middle" fontSize="11" fill="currentColor">
            20
          </text>
        </svg>
      );
    default:
      return null;
  }
}

/** Inject once — keyframes for roll shake. */
export function DiceAnimationStyles() {
  return (
    <style>{`
      @keyframes dice-shake {
        0%, 100% { transform: rotate(0deg) translateY(0); }
        20% { transform: rotate(-12deg) translateY(-4px); }
        40% { transform: rotate(10deg) translateY(2px); }
        60% { transform: rotate(-8deg) translateY(-2px); }
        80% { transform: rotate(6deg) translateY(1px); }
      }
      @media (prefers-reduced-motion: reduce) {
        .animate-\\[dice-shake_0\\.55s_ease-in-out\\] {
          animation: none !important;
        }
      }
    `}</style>
  );
}

export function FaceFrequencyBars({
  frequencies,
}: {
  frequencies: readonly { face: number; count: number }[];
}) {
  const max = Math.max(1, ...frequencies.map((f) => f.count));
  if (frequencies.length === 0) return null;
  return (
    <div className="space-y-1.5" role="img" aria-label="Face frequency chart">
      {frequencies.map((row) => (
        <div key={row.face} className="flex items-center gap-2 text-xs">
          <span className="w-6 tabular-nums text-muted-foreground">{row.face}</span>
          <div className="h-2 flex-1 overflow-hidden rounded bg-muted">
            <div
              className="h-full rounded bg-primary/70"
              style={{ width: `${(row.count / max) * 100}%` }}
            />
          </div>
          <span className="w-8 text-right tabular-nums text-muted-foreground">
            {row.count}
          </span>
        </div>
      ))}
    </div>
  );
}
