'use client';

interface Props {
  widthMm: number;
  heightMm: number;
  cropFactor: number;
}

const FF_W = 36;
const FF_H = 24;

/** Rectangular overlay of selected sensor inside full-frame, plus circular vignette. */
export function CropFactorDiagram({ widthMm, heightMm, cropFactor }: Props) {
  if (!(widthMm > 0) || !(heightMm > 0) || !Number.isFinite(cropFactor)) {
    return null;
  }

  const view = 280;
  const pad = 28;
  const maxW = view - pad * 2;
  const maxH = view - pad * 2 - 24;
  const scale = Math.min(maxW / FF_W, maxH / FF_H);
  const ffW = FF_W * scale;
  const ffH = FF_H * scale;
  const ox = (view - ffW) / 2;
  const oy = pad;

  const cropW = Math.min(widthMm, FF_W) * scale;
  const cropH = Math.min(heightMm, FF_H) * scale;
  // Center crop frame inside full-frame (typical FOV crop illustration).
  const cx = ox + (ffW - cropW) / 2;
  const cy = oy + (ffH - cropH) / 2;

  const rOuter = Math.min(ffW, ffH) * 0.72;
  const circleCx = ox + ffW / 2;
  const circleCy = oy + ffH / 2;

  return (
    <div
      className="rounded-xl border border-border bg-white p-3"
      role="img"
      aria-label={`Full-frame ${FF_W} by ${FF_H} millimeters with selected sensor ${widthMm} by ${heightMm} millimeters, crop factor ${cropFactor.toFixed(2)}`}
    >
      <svg viewBox={`0 0 ${view} ${view}`} className="mx-auto h-auto w-full max-w-sm">
        <circle
          cx={circleCx}
          cy={circleCy}
          r={rOuter + 8}
          fill="#f8fafc"
          stroke="#cbd5e1"
          strokeWidth={1}
        />
        <rect
          x={ox}
          y={oy}
          width={ffW}
          height={ffH}
          fill="none"
          stroke="#087E8B"
          strokeWidth={2}
          rx={2}
        />
        <rect
          x={cx}
          y={cy}
          width={cropW}
          height={cropH}
          fill="rgba(220, 38, 38, 0.12)"
          stroke="#DC2626"
          strokeWidth={2}
          rx={1}
        />
        <text
          x={ox}
          y={oy + ffH + 16}
          className="fill-accent"
          fontSize={10}
          fontWeight={600}
        >
          Full-frame 36×24 mm
        </text>
        <text
          x={ox}
          y={oy + ffH + 30}
          className="fill-rose-700"
          fontSize={10}
          fontWeight={600}
        >
          Sensor {Number(widthMm.toPrecision(4))}×{Number(heightMm.toPrecision(4))}{' '}
          mm · CF {cropFactor.toFixed(2)}×
        </text>
      </svg>
      <p className="mt-1 text-center text-xs text-muted-foreground">
        Red frame is the selected sensor area relative to the blue full-frame
        reference (centered for FOV comparison).
      </p>
    </div>
  );
}
