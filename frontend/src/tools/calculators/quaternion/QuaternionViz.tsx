'use client';

import type { QuaternionResult } from './types';

interface Props {
  result: QuaternionResult | null;
  className?: string;
}

/** Simple isometric 2D projection of 3D vectors (not a full 3D renderer). */
export function QuaternionViz({ result, className = '' }: Props) {
  const w = 360;
  const h = 240;
  const ox = w / 2;
  const oy = h / 2 + 10;
  const scale = 50;

  const project = (x: number, y: number, z: number) => {
    const px = ox + (x - z) * scale * 0.866;
    const py = oy + y * scale * -0.9 + (x + z) * scale * 0.25;
    return { px, py };
  };

  if (!result) {
    return (
      <div
        className={`flex h-[200px] items-center justify-center rounded-xl border border-border bg-muted/20 ${className}`}
        role="img"
        aria-label="No visualization"
      >
        <p className="text-sm text-muted-foreground">
          Run a calculation to visualize vectors
        </p>
      </div>
    );
  }

  const o = project(0, 0, 0);
  const ex = project(1.2, 0, 0);
  const ey = project(0, 1.2, 0);
  const ez = project(0, 0, 1.2);

  const drawVec = (
    v: readonly [number, number, number] | null,
    color: string,
    key: string,
  ) => {
    if (!v) return null;
    const len = Math.sqrt(v[0] ** 2 + v[1] ** 2 + v[2] ** 2) || 1;
    const n: [number, number, number] = [v[0] / len, v[1] / len, v[2] / len];
    const p = project(n[0], n[1], n[2]);
    return (
      <line
        key={key}
        x1={o.px}
        y1={o.py}
        x2={p.px}
        y2={p.py}
        stroke={color}
        strokeWidth={2.5}
        markerEnd={`url(#arrow-${key})`}
      />
    );
  };

  return (
    <div className={className} role="img" aria-label="Quaternion 3D projection">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-auto w-full rounded-xl border border-border bg-white"
      >
        <defs>
          {(['vec', 'rot', 'axis'] as const).map((k) => (
            <marker
              key={k}
              id={`arrow-${k}`}
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path
                d="M0,0 L6,3 L0,6 Z"
                fill={
                  k === 'vec' ? '#087E8B' : k === 'rot' ? '#E63946' : '#F0A202'
                }
              />
            </marker>
          ))}
        </defs>
        <line x1={o.px} y1={o.py} x2={ex.px} y2={ex.py} stroke="#94A3B8" />
        <line x1={o.px} y1={o.py} x2={ey.px} y2={ey.py} stroke="#94A3B8" />
        <line x1={o.px} y1={o.py} x2={ez.px} y2={ez.py} stroke="#94A3B8" />
        <text x={ex.px + 4} y={ex.py} fontSize={10} fill="#64748B">
          x
        </text>
        <text x={ey.px + 4} y={ey.py} fontSize={10} fill="#64748B">
          y
        </text>
        <text x={ez.px + 4} y={ez.py} fontSize={10} fill="#64748B">
          z
        </text>
        {drawVec(result.vizAxis, '#F0A202', 'axis')}
        {drawVec(result.vizVector, '#087E8B', 'vec')}
        {drawVec(result.vizRotated, '#E63946', 'rot')}
      </svg>
      <p className="mt-1 text-xs text-muted-foreground">
        Isometric projection — teal: vector/imaginary part
        {result.vizRotated ? '; red: rotated' : ''}
        {result.vizAxis ? '; amber: axis' : ''}.
      </p>
    </div>
  );
}
