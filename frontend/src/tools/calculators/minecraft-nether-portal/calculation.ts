import {
  DISCLAIMER,
  MODEL_NOTE,
  RATIO,
  type CoordTriple,
  type MinecraftNetherPortalResult,
  type PortalDirection,
} from './types';

/** OW → Nether: floor(x/8), y, floor(z/8). */
export function convertOverworldToNether(
  x: number,
  y: number,
  z: number
): CoordTriple {
  return {
    x: Math.floor(x / RATIO),
    y,
    z: Math.floor(z / RATIO),
  };
}

/** Nether → OW: x*8, y, z*8 (exact for integer Nether coords). */
export function convertNetherToOverworld(
  x: number,
  y: number,
  z: number
): CoordTriple {
  return {
    x: x * RATIO,
    y,
    z: z * RATIO,
  };
}

export function convertHorizontalDistance(
  distance: number,
  direction: PortalDirection
): { source: number; dest: number } {
  if (direction === 'overworld-to-nether') {
    return { source: distance, dest: distance / RATIO };
  }
  return { source: distance, dest: distance * RATIO };
}

export function calculatePortalCoordinates(
  x: number,
  y: number,
  z: number,
  direction: PortalDirection
): { source: CoordTriple; destination: CoordTriple } {
  const source = { x, y, z };
  const destination =
    direction === 'overworld-to-nether'
      ? convertOverworldToNether(x, y, z)
      : convertNetherToOverworld(x, y, z);
  return { source, destination };
}

export function generateCoordinateResult(
  x: number,
  y: number,
  z: number,
  direction: PortalDirection
): MinecraftNetherPortalResult {
  const { source, destination } = calculatePortalCoordinates(x, y, z, direction);
  const toNether = direction === 'overworld-to-nether';
  return {
    mode: 'coordinates',
    direction,
    sourceLabel: toNether ? 'Overworld' : 'Nether',
    destLabel: toNether ? 'Nether' : 'Overworld',
    source,
    destination,
    sourceDistance: null,
    destDistance: null,
    summaryText: `${toNether ? 'OW' : 'Nether'} (${x}, ${y}, ${z}) → ${
      toNether ? 'Nether' : 'OW'
    } (${destination.x}, ${destination.y}, ${destination.z})`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function generateBlocksResult(
  distance: number,
  direction: PortalDirection
): MinecraftNetherPortalResult {
  const { source, dest } = convertHorizontalDistance(distance, direction);
  const toNether = direction === 'overworld-to-nether';
  return {
    mode: 'blocks',
    direction,
    sourceLabel: toNether ? 'Overworld' : 'Nether',
    destLabel: toNether ? 'Nether' : 'Overworld',
    source: null,
    destination: null,
    sourceDistance: source,
    destDistance: dest,
    summaryText: `${source} blocks ${toNether ? 'Overworld' : 'Nether'} ↔ ${dest} blocks ${
      toNether ? 'Nether' : 'Overworld'
    }`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: MinecraftNetherPortalResult,
  pageUrl: string
): string {
  const lines = [result.summaryText, result.disclaimer, pageUrl];
  return lines.join('\n');
}
