/** Frame-interval visualization — independent of size math. */

interface Props {
  fps: number | null;
  durationSeconds: number | null;
}

export function FrameTimeDiagram({ fps, durationSeconds }: Props) {
  const interval =
    fps != null && fps > 0 ? Number((1 / fps).toPrecision(4)) : null;
  const count =
    fps != null &&
    durationSeconds != null &&
    fps > 0 &&
    durationSeconds > 0
      ? Math.round(fps * durationSeconds)
      : null;

  const marks = 8;
  const width = 360;
  const pad = 24;

  return (
    <figure className="mt-2 overflow-hidden rounded-lg border border-border bg-white p-3">
      <svg
        viewBox={`0 0 ${width} 70`}
        className="h-auto w-full text-accent"
        role="img"
        aria-label={
          interval != null
            ? `Frames spaced every ${interval} seconds at ${fps} fps`
            : 'Frame timing diagram'
        }
      >
        <line
          x1={pad}
          y1={36}
          x2={width - pad}
          y2={36}
          className="stroke-current"
          strokeWidth="2"
        />
        {Array.from({ length: marks }, (_, i) => {
          const x = pad + (i * (width - 2 * pad)) / (marks - 1);
          return (
            <g key={i}>
              <line
                x1={x}
                y1={28}
                x2={x}
                y2={44}
                className="stroke-primary"
                strokeWidth="2"
              />
              <circle cx={x} cy={36} r="3" className="fill-primary" />
            </g>
          );
        })}
        <text x={pad} y={18} className="fill-current text-[10px]">
          Frame ticks over time
        </text>
      </svg>
      <figcaption className="mt-1 text-xs text-muted-foreground">
        {interval != null
          ? `Interval ≈ ${interval} s/frame${count != null ? ` · ~${count.toLocaleString('en-US')} frames in clip` : ''}.`
          : 'Enter FPS and duration to show interval.'}
      </figcaption>
    </figure>
  );
}
