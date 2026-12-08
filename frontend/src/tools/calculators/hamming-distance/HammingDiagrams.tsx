/**
 * Educational SVG diagrams for Hamming distance (ADR-028 original figures).
 */

const captionClass = 'mt-2 text-xs text-muted-foreground';
const wrapClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-white p-3';

/** Visual 1 — bit-by-bit comparison with mismatches highlighted. */
export function HammingBitComparisonDiagram() {
  const a = ['1', '0', '1', '1', '1', '0', '1'];
  const b = ['1', '0', '0', '1', '0', '0', '1'];
  const differ = a.map((bit, i) => bit !== b[i]);

  return (
    <figure className={wrapClass}>
      <svg
        viewBox="0 0 420 120"
        className="mx-auto h-auto w-full max-w-md"
        role="img"
        aria-label="Binary strings 1011101 and 1001001 with positions 3 and 5 highlighted as different"
      >
        <text x="8" y="28" className="fill-current text-[12px]" fill="#163c43">
          A
        </text>
        <text x="8" y="68" className="fill-current text-[12px]" fill="#163c43">
          B
        </text>
        {a.map((bit, i) => {
          const x = 40 + i * 52;
          const bad = differ[i];
          return (
            <g key={`a-${i}`}>
              <rect
                x={x}
                y={10}
                width={40}
                height={28}
                rx={4}
                fill={bad ? '#fee2e2' : '#f1f5f9'}
                stroke={bad ? '#ef4444' : '#94a3b8'}
              />
              <text
                x={x + 20}
                y={29}
                textAnchor="middle"
                fontFamily="ui-monospace, monospace"
                fontSize="14"
                fill={bad ? '#b91c1c' : '#163c43'}
              >
                {bit}
              </text>
              <rect
                x={x}
                y={50}
                width={40}
                height={28}
                rx={4}
                fill={bad ? '#fee2e2' : '#f1f5f9'}
                stroke={bad ? '#ef4444' : '#94a3b8'}
              />
              <text
                x={x + 20}
                y={69}
                textAnchor="middle"
                fontFamily="ui-monospace, monospace"
                fontSize="14"
                fill={bad ? '#b91c1c' : '#163c43'}
              >
                {b[i]}
              </text>
              <text
                x={x + 20}
                y={104}
                textAnchor="middle"
                fontSize="10"
                fill="#64748b"
              >
                {i + 1}
              </text>
              {bad ? (
                <line
                  x1={x + 20}
                  y1={38}
                  x2={x + 20}
                  y2={50}
                  stroke="#ef4444"
                  strokeWidth="2"
                />
              ) : null}
            </g>
          );
        })}
      </svg>
      <figcaption className={captionClass}>
        Positions 3 and 5 differ → Hamming distance 2.
      </figcaption>
    </figure>
  );
}

/** Visual 2 — 2-bit Hamming graph (hypercube square). */
export function HammingFourBitGraphDiagram() {
  return (
    <figure className={wrapClass}>
      <svg
        viewBox="0 0 280 220"
        className="mx-auto h-auto w-full max-w-xs"
        role="img"
        aria-label="Square graph of 2-bit strings 00, 01, 11, 10 with edges of Hamming distance 1; path 00 to 11 highlighted"
      >
        {/* edges */}
        <line x1="60" y1="110" x2="140" y2="40" stroke="#94a3b8" strokeWidth="2" />
        <line x1="140" y1="40" x2="220" y2="110" stroke="#94a3b8" strokeWidth="2" />
        <line
          x1="220"
          y1="110"
          x2="140"
          y2="180"
          stroke="#94a3b8"
          strokeWidth="2"
        />
        <line
          x1="140"
          y1="180"
          x2="60"
          y2="110"
          stroke="#94a3b8"
          strokeWidth="2"
        />
        {/* highlighted path 00 → 01 → 11 (distance 2) */}
        <line
          x1="60"
          y1="110"
          x2="140"
          y2="40"
          stroke="#2563eb"
          strokeWidth="3"
        />
        <line
          x1="140"
          y1="40"
          x2="220"
          y2="110"
          stroke="#2563eb"
          strokeWidth="3"
        />
        {[
          { label: '00', x: 60, y: 110 },
          { label: '01', x: 140, y: 40 },
          { label: '11', x: 220, y: 110 },
          { label: '10', x: 140, y: 180 },
        ].map((n) => (
          <g key={n.label}>
            <circle
              cx={n.x}
              cy={n.y}
              r={22}
              fill="#fff"
              stroke="#163c43"
              strokeWidth="2"
            />
            <text
              x={n.x}
              y={n.y + 5}
              textAnchor="middle"
              fontFamily="ui-monospace, monospace"
              fontSize="13"
              fill="#163c43"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className={captionClass}>
        Each edge flips one bit (distance 1). Path 00→01→11 has length 2.
      </figcaption>
    </figure>
  );
}

/** Visual 3 — 3-bit cube sketch with a distance-2 path. */
export function HammingCubeDiagram() {
  return (
    <figure className={wrapClass}>
      <svg
        viewBox="0 0 320 240"
        className="mx-auto h-auto w-full max-w-sm"
        role="img"
        aria-label="Cube of 3-bit vertices with path from 000 to 111 of Hamming distance 3 highlighted"
      >
        {/* back face */}
        <polygon
          points="100,40 200,40 240,80 140,80"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="1.5"
        />
        {/* front face */}
        <polygon
          points="60,100 160,100 200,140 100,140"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="1.5"
        />
        {/* verticals */}
        <line x1="100" y1="40" x2="60" y2="100" stroke="#cbd5e1" />
        <line x1="200" y1="40" x2="160" y2="100" stroke="#cbd5e1" />
        <line x1="240" y1="80" x2="200" y2="140" stroke="#94a3b8" />
        <line x1="140" y1="80" x2="100" y2="140" stroke="#94a3b8" />
        {/* path 000 → 001 → 011 → 111 */}
        <polyline
          points="60,100 100,140 200,140 240,80"
          fill="none"
          stroke="#2563eb"
          strokeWidth="3"
        />
        {[
          { t: '000', x: 60, y: 100 },
          { t: '001', x: 100, y: 140 },
          { t: '011', x: 200, y: 140 },
          { t: '111', x: 240, y: 80 },
          { t: '100', x: 100, y: 40 },
          { t: '110', x: 200, y: 40 },
          { t: '010', x: 140, y: 80 },
          { t: '101', x: 160, y: 100 },
        ].map((n) => (
          <g key={n.t}>
            <circle cx={n.x} cy={n.y} r={14} fill="#fff" stroke="#163c43" />
            <text
              x={n.x}
              y={n.y + 4}
              textAnchor="middle"
              fontFamily="ui-monospace, monospace"
              fontSize="9"
              fill="#163c43"
            >
              {n.t}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className={captionClass}>
        On the 3-bit cube, 000 and 111 differ in all three bits (distance 3).
      </figcaption>
    </figure>
  );
}
