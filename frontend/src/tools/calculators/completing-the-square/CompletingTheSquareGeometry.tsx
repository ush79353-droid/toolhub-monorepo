/** Original SVG diagram: x² + bx → completed square. */

export function CompletingTheSquareGeometry({
  className = '',
}: {
  className?: string;
}) {
  return (
    <div
      className={className}
      role="img"
      aria-label="Geometric completing the square: x by x square with two b/2 by x rectangles and a corner square"
    >
      <svg viewBox="0 0 320 220" className="h-auto w-full max-w-md">
        {/* main x×x square */}
        <rect
          x="40"
          y="40"
          width="100"
          height="100"
          fill="#E0F2F1"
          stroke="#087E8B"
          strokeWidth="2"
        />
        <text x="80" y="95" textAnchor="middle" fontSize="14" fill="#163C43">
          x²
        </text>
        {/* right rectangle b/2 × x */}
        <rect
          x="140"
          y="40"
          width="50"
          height="100"
          fill="#FEF3C7"
          stroke="#D97706"
          strokeWidth="2"
        />
        <text
          x="165"
          y="95"
          textAnchor="middle"
          fontSize="11"
          fill="#163C43"
        >
          (b/2)x
        </text>
        {/* bottom rectangle */}
        <rect
          x="40"
          y="140"
          width="100"
          height="50"
          fill="#FEF3C7"
          stroke="#D97706"
          strokeWidth="2"
        />
        <text
          x="90"
          y="170"
          textAnchor="middle"
          fontSize="11"
          fill="#163C43"
        >
          (b/2)x
        </text>
        {/* corner square (b/2)² */}
        <rect
          x="140"
          y="140"
          width="50"
          height="50"
          fill="#FCE7F3"
          stroke="#DB2777"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        <text
          x="165"
          y="170"
          textAnchor="middle"
          fontSize="10"
          fill="#163C43"
        >
          (b/2)²
        </text>
        <text x="40" y="28" fontSize="12" fill="#64748B">
          x
        </text>
        <text x="200" y="100" fontSize="11" fill="#64748B">
          → (x + b/2)²
        </text>
      </svg>
      <p className="mt-2 text-xs text-muted-foreground">
        Split the bx strip into two (b/2)×x rectangles, place them on adjacent
        sides of the x² square, then add the missing corner (b/2)².
      </p>
    </div>
  );
}
