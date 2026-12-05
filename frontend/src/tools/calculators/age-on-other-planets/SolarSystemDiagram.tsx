import { PLANETS } from './types';

/**
 * Schematic (not to scale): orbital distance vs planet size are intentionally
 * stylized for educational recognition only.
 */
export function SolarSystemDiagram() {
  const cx = 160;
  const cy = 100;
  // Stylized radii — not physical scale.
  const orbitRadii = [22, 34, 46, 58, 72, 86, 100, 114];
  const planetSizes = [3, 4, 4.5, 3.5, 8, 7, 5.5, 5.5];

  return (
    <div
      className="overflow-hidden rounded-xl border border-border bg-slate-950/95 px-2 py-3"
      role="img"
      aria-label="Schematic solar system showing the Sun and eight planets. Distances and sizes are not to scale."
    >
      <svg
        viewBox="0 0 320 200"
        className="mx-auto h-auto w-full max-w-md"
        aria-hidden="true"
      >
        {orbitRadii.map((r) => (
          <circle
            key={r}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="rgba(148,163,184,0.35)"
            strokeWidth="1"
          />
        ))}
        <circle cx={cx} cy={cy} r={10} fill="#FDB813" />
        <circle
          cx={cx}
          cy={cy}
          r={10}
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2"
          opacity="0.5"
        />
        {PLANETS.map((planet, i) => {
          const r = orbitRadii[i]!;
          const size = planetSizes[i]!;
          // Place each planet at a distinct angle for readability.
          const angle = (-Math.PI / 2) + (i * Math.PI) / 5.2;
          const x = cx + r * Math.cos(angle);
          const y = cy + r * Math.sin(angle);
          return (
            <g key={planet.id}>
              <circle cx={x} cy={y} r={size} fill={planet.color} />
              {planet.id === 'saturn' ? (
                <ellipse
                  cx={x}
                  cy={y}
                  rx={size + 4}
                  ry={size * 0.45}
                  fill="none"
                  stroke="#E4D191"
                  strokeWidth="1.2"
                  opacity="0.85"
                />
              ) : null}
            </g>
          );
        })}
      </svg>
      <ul className="mt-1 flex flex-wrap justify-center gap-x-3 gap-y-1 px-2 text-[10px] text-slate-300">
        {PLANETS.map((p) => (
          <li key={p.id} className="inline-flex items-center gap-1">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: p.color }}
              aria-hidden
            />
            {p.name}
          </li>
        ))}
      </ul>
      <p className="mt-1 text-center text-[10px] text-slate-400">
        Not to scale — orbital distance and size are illustrative only.
      </p>
    </div>
  );
}
