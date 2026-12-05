'use client';

import type { RaidLevel } from './types';

interface Props {
  level: RaidLevel;
  disks: number;
  disksPerGroup?: number | null;
}

type BlockKind = 'data' | 'mirror' | 'parity' | 'parity2' | 'jbod';

function blockFill(kind: BlockKind): string {
  switch (kind) {
    case 'data':
      return '#3b82f6';
    case 'mirror':
      return '#38bdf8';
    case 'parity':
      return '#f59e0b';
    case 'parity2':
      return '#ef4444';
    case 'jbod':
      return '#64748b';
  }
}

function layoutFor(
  level: RaidLevel,
  disks: number,
  disksPerGroup: number | null | undefined
): BlockKind[] {
  const n = Math.max(1, Math.min(disks, 12));
  switch (level) {
    case 'raid0':
    case 'jbod':
      return Array.from({ length: n }, () =>
        level === 'jbod' ? 'jbod' : 'data'
      );
    case 'raid1':
      return Array.from({ length: n }, (_, i) =>
        i === 0 ? 'data' : 'mirror'
      );
    case 'raid5':
      return Array.from({ length: n }, (_, i) =>
        i === n - 1 ? 'parity' : 'data'
      );
    case 'raid6':
      return Array.from({ length: n }, (_, i) =>
        i >= n - 2 ? (i === n - 1 ? 'parity2' : 'parity') : 'data'
      );
    case 'raid10':
      return Array.from({ length: n }, (_, i) =>
        i % 2 === 0 ? 'data' : 'mirror'
      );
    case 'raid0_1':
      return Array.from({ length: n }, (_, i) =>
        i < n / 2 ? 'data' : 'mirror'
      );
    case 'raid50': {
      const k = disksPerGroup && disksPerGroup > 0 ? disksPerGroup : 3;
      return Array.from({ length: n }, (_, i) =>
        (i % k) === k - 1 ? 'parity' : 'data'
      );
    }
    case 'raid60': {
      const k = disksPerGroup && disksPerGroup > 0 ? disksPerGroup : 4;
      return Array.from({ length: n }, (_, i) => {
        const pos = i % k;
        if (pos === k - 1) return 'parity2';
        if (pos === k - 2) return 'parity';
        return 'data';
      });
    }
    case 'raid1e':
      return Array.from({ length: n }, (_, i) =>
        i % 2 === 0 ? 'data' : 'mirror'
      );
  }
}

export function RaidDiagram({ level, disks, disksPerGroup }: Props) {
  const kinds = layoutFor(level, disks, disksPerGroup);
  const count = kinds.length;
  const width = Math.max(280, count * 48 + 40);
  const label =
    level === 'jbod'
      ? 'JBOD'
      : level === 'raid0_1'
        ? 'RAID 0+1'
        : level.replace('raid', 'RAID ').toUpperCase();

  return (
    <div className="rounded-xl border border-border bg-white px-2 py-3">
      <p className="mb-2 px-1 text-[13px] font-semibold text-accent">
        {label} layout · {disks} disk{disks === 1 ? '' : 's'}
        {disks > 12 ? ' (showing first 12)' : ''}
      </p>
      <svg
        viewBox={`0 0 ${width} 120`}
        className="h-auto w-full"
        role="img"
        aria-label={`${label} schematic with ${disks} disks`}
      >
        {kinds.map((kind, i) => {
          const x = 20 + i * 48;
          return (
            <g key={i}>
              <rect
                x={x}
                y={24}
                width="36"
                height="64"
                rx="4"
                fill={blockFill(kind)}
                stroke="#163c43"
                strokeWidth="1.25"
                opacity="0.9"
              />
              <text
                x={x + 18}
                y="100"
                textAnchor="middle"
                fontSize="9"
                className="fill-muted-foreground"
              >
                D{i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-3 px-1 text-[11px] text-muted-foreground">
        <span>
          <span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-[#3b82f6]" />
          Data
        </span>
        <span>
          <span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-[#38bdf8]" />
          Mirror
        </span>
        <span>
          <span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-[#f59e0b]" />
          Parity
        </span>
        <span>
          <span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-[#ef4444]" />
          Parity 2
        </span>
      </div>
    </div>
  );
}
