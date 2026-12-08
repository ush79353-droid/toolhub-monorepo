'use client';

import * as React from 'react';
import { formatElectricalValue } from './calculation';
import {
  RESISTANCE_UNIT_SHORT,
  type OhmsLawResult,
  type OhmsVariable,
} from './types';

export function CircuitDiagram({ result }: { result: OhmsLawResult | null }) {
  const v =
    result != null
      ? `${formatElectricalValue(result.display.voltage)} ${result.voltageUnit}`
      : 'V';
  const i =
    result != null
      ? `${formatElectricalValue(result.display.current)} ${result.currentUnit}`
      : 'I';
  const r =
    result != null
      ? `${formatElectricalValue(result.display.resistance)} ${RESISTANCE_UNIT_SHORT[result.resistanceUnit]}`
      : 'R';

  return (
    <svg
      viewBox="0 0 320 180"
      className="h-40 w-full max-w-md"
      role="img"
      aria-label={`Simple DC circuit with voltage source ${v}, current ${i}, and resistor ${r}`}
    >
      <rect
        x="8"
        y="8"
        width="304"
        height="164"
        rx="12"
        fill="#F8FAFC"
        stroke="#CBD5E1"
      />
      {/* Battery */}
      <line x1="48" y1="50" x2="48" y2="90" stroke="#163C43" strokeWidth="2" />
      <line x1="40" y1="58" x2="56" y2="58" stroke="#163C43" strokeWidth="3" />
      <line x1="44" y1="70" x2="52" y2="70" stroke="#163C43" strokeWidth="2" />
      <line x1="40" y1="82" x2="56" y2="82" stroke="#163C43" strokeWidth="3" />
      <text x="28" y="42" className="fill-accent text-[11px] font-semibold">
        {v}
      </text>
      {/* Top wire + current arrow */}
      <line x1="48" y1="50" x2="250" y2="50" stroke="#163C43" strokeWidth="2" />
      <polygon points="160,44 172,50 160,56" fill="#0EA5E9" />
      <text x="176" y="42" className="fill-sky-700 text-[11px] font-semibold">
        {i}
      </text>
      {/* Resistor zig-zag */}
      <polyline
        points="250,50 258,40 266,60 274,40 282,60 290,50"
        fill="none"
        stroke="#D97706"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <text x="248" y="78" className="fill-amber-800 text-[11px] font-semibold">
        {r}
      </text>
      {/* Right and bottom return */}
      <line x1="290" y1="50" x2="290" y2="130" stroke="#163C43" strokeWidth="2" />
      <line x1="290" y1="130" x2="48" y2="130" stroke="#163C43" strokeWidth="2" />
      <line x1="48" y1="130" x2="48" y2="90" stroke="#163C43" strokeWidth="2" />
      <text x="120" y="152" className="fill-slate-500 text-[10px]">
        DC resistive loop
      </text>
    </svg>
  );
}

const QUADRANTS: {
  id: OhmsVariable;
  label: string;
  formulas: string[];
  color: string;
  text: string;
}[] = [
  {
    id: 'P',
    label: 'P',
    formulas: ['P = V × I', 'P = V² / R', 'P = I² × R'],
    color: '#DBEAFE',
    text: '#1E3A8A',
  },
  {
    id: 'V',
    label: 'V',
    formulas: ['V = I × R', 'V = P / I', 'V = √(P × R)'],
    color: '#DCFCE7',
    text: '#14532D',
  },
  {
    id: 'I',
    label: 'I',
    formulas: ['I = V / R', 'I = P / V', 'I = √(P / R)'],
    color: '#FEF3C7',
    text: '#78350F',
  },
  {
    id: 'R',
    label: 'R',
    formulas: ['R = V / I', 'R = V² / P', 'R = P / I²'],
    color: '#FCE7F3',
    text: '#9D174D',
  },
];

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

function sectorPath(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number,
): string {
  const start = polar(cx, cy, r, endDeg);
  const end = polar(cx, cy, r, startDeg);
  const large = endDeg - startDeg <= 180 ? 0 : 1;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${large} 0 ${end.x} ${end.y} Z`;
}

export function FormulaWheel({
  selected,
  onSelect,
  highlightPair,
}: {
  selected: OhmsVariable;
  onSelect: (v: OhmsVariable) => void;
  highlightPair?: readonly OhmsVariable[];
}) {
  const cx = 160;
  const cy = 160;
  const r = 140;
  const starts = [0, 90, 180, 270];

  return (
    <div className="space-y-3">
      <svg
        viewBox="0 0 320 320"
        className="mx-auto h-auto w-full max-w-sm"
        role="img"
        aria-label="Ohm's Law formula wheel with P, V, I, and R quadrants"
      >
        {QUADRANTS.map((q, i) => {
          const start = starts[i]!;
          const end = start + 90;
          const active =
            selected === q.id ||
            (highlightPair != null && highlightPair.includes(q.id));
          const mid = polar(cx, cy, r * 0.62, start + 45);
          return (
            <g key={q.id}>
              <path
                d={sectorPath(cx, cy, r, start, end)}
                fill={q.color}
                stroke={active ? '#163C43' : '#94A3B8'}
                strokeWidth={active ? 3 : 1}
                className="cursor-pointer"
                onClick={() => onSelect(q.id)}
                role="button"
                tabIndex={0}
                aria-pressed={selected === q.id}
                aria-label={`${q.label} formulas`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(q.id);
                  }
                }}
              />
              <text
                x={mid.x}
                y={mid.y - 18}
                textAnchor="middle"
                className="pointer-events-none text-lg font-bold"
                fill={q.text}
              >
                {q.label}
              </text>
              {q.formulas.map((f, fi) => (
                <text
                  key={f}
                  x={mid.x}
                  y={mid.y + 2 + fi * 12}
                  textAnchor="middle"
                  className="pointer-events-none text-[9px]"
                  fill={q.text}
                >
                  {f}
                </text>
              ))}
            </g>
          );
        })}
        <circle
          cx={cx}
          cy={cy}
          r="28"
          fill="#FFFFFF"
          stroke="#163C43"
          strokeWidth="2"
        />
        <text
          x={cx}
          y={cy + 5}
          textAnchor="middle"
          className="fill-accent text-sm font-semibold"
        >
          {selected}
        </text>
      </svg>
      <div className="rounded-xl border border-border bg-muted/20 px-3 py-3 text-sm text-accent">
        <p className="font-medium">
          {QUADRANTS.find((q) => q.id === selected)?.label} formulas
        </p>
        <ul className="mt-1 list-disc space-y-0.5 pl-5 text-muted-foreground">
          {QUADRANTS.find((q) => q.id === selected)?.formulas.map((f) => (
            <li key={f} className="font-mono text-xs sm:text-sm">
              {f}
            </li>
          ))}
        </ul>
        {highlightPair && highlightPair.length === 2 ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Known pair highlighted: {highlightPair.join(' + ')}
          </p>
        ) : null}
      </div>
      <div className="flex flex-wrap gap-2">
        {QUADRANTS.map((q) => (
          <button
            key={q.id}
            type="button"
            onClick={() => onSelect(q.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              selected === q.id
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-white text-accent hover:bg-muted/40'
            }`}
            aria-pressed={selected === q.id}
          >
            {q.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function FormulaWheelInteractive({
  known,
}: {
  known?: readonly OhmsVariable[];
}) {
  const [selected, setSelected] = React.useState<OhmsVariable>('P');
  return (
    <FormulaWheel
      selected={selected}
      onSelect={setSelected}
      highlightPair={known}
    />
  );
}
