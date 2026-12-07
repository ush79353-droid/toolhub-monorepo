'use client';

import { CIRCLE_MAJOR_ORDER, CIRCLE_MINOR_ORDER, getKey } from './data';
import type { KeyId } from './types';

interface Props {
  activeId: KeyId;
  relativeId: KeyId;
  onSelect?: (id: KeyId) => void;
}

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

export function CircleOfFifths({ activeId, relativeId, onSelect }: Props) {
  const cx = 160;
  const cy = 160;
  const outerR = 118;
  const innerR = 72;
  const step = 30;

  const active = getKey(activeId);

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 320 320"
        className="mx-auto h-auto w-full max-w-sm"
        role="img"
        aria-label={`Circle of fifths highlighting ${active.label}`}
      >
        <title>Circle of fifths</title>
        <circle
          cx={cx}
          cy={cy}
          r={outerR + 18}
          fill="#f8fafc"
          stroke="#cbd5e1"
          strokeWidth={1}
        />
        <circle
          cx={cx}
          cy={cy}
          r={(outerR + innerR) / 2}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={36}
        />
        <circle
          cx={cx}
          cy={cy}
          r={innerR - 16}
          fill="#fff"
          stroke="#cbd5e1"
          strokeWidth={1}
        />
        <text
          x={cx}
          y={cy - 6}
          textAnchor="middle"
          fontSize={11}
          fill="#64748b"
        >
          {active.sharps > 0
            ? `${active.sharps}♯`
            : active.flats > 0
              ? `${active.flats}♭`
              : '0'}
        </text>
        <text
          x={cx}
          y={cy + 10}
          textAnchor="middle"
          fontSize={9}
          fill="#94a3b8"
        >
          fifths
        </text>

        {CIRCLE_MAJOR_ORDER.map((id, i) => {
          const angle = i * step;
          const p = polar(cx, cy, outerR, angle);
          const selected = id === activeId || id === relativeId;
          const isActive = id === activeId;
          const k = getKey(id);
          return (
            <g key={id}>
              <circle
                cx={p.x}
                cy={p.y}
                r={isActive ? 16 : selected ? 14 : 13}
                fill={isActive ? '#0b6e99' : selected ? '#bae6fd' : '#fff'}
                stroke={selected ? '#0b6e99' : '#94a3b8'}
                strokeWidth={1.5}
                className={onSelect ? 'cursor-pointer' : undefined}
                onClick={() => onSelect?.(id)}
              />
              <text
                x={p.x}
                y={p.y + 4}
                textAnchor="middle"
                fontSize={10}
                fontWeight={600}
                fill={isActive ? '#fff' : '#163c43'}
                className={onSelect ? 'cursor-pointer' : undefined}
                onClick={() => onSelect?.(id)}
              >
                {k.tonic.replace('♭', 'b').replace('♯', '#')}
              </text>
            </g>
          );
        })}

        {CIRCLE_MINOR_ORDER.map((id, i) => {
          const angle = i * step;
          const p = polar(cx, cy, innerR, angle);
          const selected = id === activeId || id === relativeId;
          const isActive = id === activeId;
          const k = getKey(id);
          const short = `${k.tonic.replace('♭', 'b').replace('♯', '#')}m`;
          return (
            <g key={id}>
              <circle
                cx={p.x}
                cy={p.y}
                r={isActive ? 14 : selected ? 12 : 11}
                fill={isActive ? '#163c43' : selected ? '#e0f2fe' : '#f1f5f9'}
                stroke={selected ? '#0b6e99' : '#94a3b8'}
                strokeWidth={1.25}
                className={onSelect ? 'cursor-pointer' : undefined}
                onClick={() => onSelect?.(id)}
              />
              <text
                x={p.x}
                y={p.y + 3.5}
                textAnchor="middle"
                fontSize={8}
                fontWeight={600}
                fill={isActive ? '#fff' : '#334155'}
                className={onSelect ? 'cursor-pointer' : undefined}
                onClick={() => onSelect?.(id)}
              >
                {short}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
