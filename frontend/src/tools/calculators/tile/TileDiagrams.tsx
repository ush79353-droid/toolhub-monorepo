export function GroutGapIllustration() {
  return (
    <svg
      viewBox="0 0 280 160"
      className="mt-3 h-36 w-full max-w-md"
      role="img"
      aria-label="Four tiles with visible grout gaps between them"
    >
      <rect x="8" y="8" width="264" height="144" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
      {[
        [24, 24],
        [140, 24],
        [24, 88],
        [140, 88],
      ].map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="100"
          height="52"
          rx="4"
          fill="#E2E8F0"
          stroke="#64748B"
        />
      ))}
      <line x1="132" y1="24" x2="132" y2="140" stroke="#F59E0B" strokeWidth="8" />
      <line x1="24" y1="84" x2="248" y2="84" stroke="#F59E0B" strokeWidth="8" />
      <text x="148" y="78" className="fill-amber-800 text-[10px] font-semibold">
        grout gap
      </text>
    </svg>
  );
}

export function OverlapIllustration() {
  return (
    <svg
      viewBox="0 0 280 120"
      className="mt-3 h-28 w-full max-w-md"
      role="img"
      aria-label="Two tiles overlapping to illustrate a negative gap"
    >
      <rect x="8" y="8" width="264" height="104" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
      <rect x="40" y="28" width="120" height="64" rx="4" fill="#BFDBFE" stroke="#2563EB" />
      <rect x="120" y="28" width="120" height="64" rx="4" fill="#93C5FD" stroke="#1D4ED8" opacity="0.85" />
      <text x="100" y="100" className="fill-sky-800 text-[10px] font-semibold">
        overlap (negative gap)
      </text>
    </svg>
  );
}

export function LayoutPatternIllustration({
  pattern,
}: {
  pattern: 'straight' | 'running-bond' | 'herringbone' | 'diagonal';
}) {
  if (pattern === 'straight') {
    return (
      <svg viewBox="0 0 200 120" className="mt-2 h-24 w-full max-w-xs" role="img" aria-label="Straight grid tile pattern">
        {[0, 1, 2].flatMap((r) =>
          [0, 1, 2].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={20 + c * 54}
              y={12 + r * 34}
              width="50"
              height="30"
              fill="#E2E8F0"
              stroke="#64748B"
            />
          )),
        )}
      </svg>
    );
  }
  if (pattern === 'running-bond') {
    return (
      <svg viewBox="0 0 200 120" className="mt-2 h-24 w-full max-w-xs" role="img" aria-label="Running bond tile pattern">
        {[0, 1, 2].flatMap((r) =>
          [0, 1, 2].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={20 + c * 54 + (r % 2) * 27}
              y={12 + r * 34}
              width="50"
              height="30"
              fill="#E2E8F0"
              stroke="#64748B"
            />
          )),
        )}
      </svg>
    );
  }
  if (pattern === 'diagonal') {
    return (
      <svg viewBox="0 0 200 120" className="mt-2 h-24 w-full max-w-xs" role="img" aria-label="Diagonal tile pattern">
        <g transform="translate(100 60) rotate(45)">
          {[-1, 0, 1].flatMap((r) =>
            [-1, 0, 1].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={c * 36 - 16}
                y={r * 36 - 16}
                width="32"
                height="32"
                fill="#E2E8F0"
                stroke="#64748B"
              />
            )),
          )}
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 120" className="mt-2 h-24 w-full max-w-xs" role="img" aria-label="Herringbone tile pattern">
      {[
        [30, 20, 0],
        [70, 20, 90],
        [70, 60, 0],
        [110, 60, 90],
        [110, 20, 0],
        [150, 20, 90],
      ].map(([x, y, rot], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="48"
          height="20"
          fill="#E2E8F0"
          stroke="#64748B"
          transform={`rotate(${rot} ${x + 24} ${y + 10})`}
        />
      ))}
    </svg>
  );
}
