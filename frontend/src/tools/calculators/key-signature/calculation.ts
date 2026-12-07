import {
  findByFlats,
  findBySharps,
  getKey,
  resolveTonicWithSpelling,
} from './data';
import {
  DISCLAIMER,
  FLAT_ORDER,
  MODEL_NOTE,
  SHARP_ORDER,
  type KeyId,
  type KeySignatureInput,
  type KeySignatureResult,
} from './types';

function accidentalsFor(sharps: number, flats: number): readonly string[] {
  if (sharps > 0) return SHARP_ORDER.slice(0, sharps);
  if (flats > 0) return FLAT_ORDER.slice(0, flats);
  return [];
}

function preferFlatsFromOption(optionId: KeyId): boolean {
  return optionId === 'Eb' || optionId === 'Ab' || optionId === 'Bb';
}

function resolveSourceKey(input: KeySignatureInput): KeySignatureDefLike {
  const mode = input.mode;
  try {
    const direct = getKey(input.keyId);
    if (direct.mode === mode) return direct;
  } catch {
    /* fall through to tonic option */
  }
  return getKey(
    resolveTonicWithSpelling(
      input.keyId,
      mode,
      preferFlatsFromOption(input.keyId),
    ),
  );
}

function resolveActiveKey(input: KeySignatureInput): KeySignatureDefLike {
  const mode = input.mode;
  switch (input.calcMode) {
    case 'from-sharps': {
      const n = Number.parseInt(input.sharpCount, 10);
      const major = findBySharps(n, 'major');
      const minor = findBySharps(n, 'minor');
      if (!major || !minor) throw new Error('Invalid sharp count');
      return mode === 'major' ? major : minor;
    }
    case 'from-flats': {
      const n = Number.parseInt(input.flatCount, 10);
      const major = findByFlats(n, 'major');
      const minor = findByFlats(n, 'minor');
      if (!major || !minor) throw new Error('Invalid flat count');
      return mode === 'major' ? major : minor;
    }
    case 'relative':
      return getKey(resolveSourceKey(input).relativeId);
    case 'parallel':
      return getKey(resolveSourceKey(input).parallelId);
    case 'enharmonic': {
      const src = resolveSourceKey(input);
      if (!src.enharmonicId) return src;
      return getKey(src.enharmonicId);
    }
    case 'from-key':
    default:
      return resolveSourceKey(input);
  }
}

type KeySignatureDefLike = ReturnType<typeof getKey>;

function buildInterpretation(k: KeySignatureDefLike): string {
  const rel = getKey(k.relativeId);
  if (k.sharps === 0 && k.flats === 0) {
    return `${k.label} has no sharps or flats. Its relative ${rel.mode} is ${rel.label}.`;
  }
  if (k.sharps > 0) {
    const list = SHARP_ORDER.slice(0, k.sharps).join(', ');
    const noun = k.sharps === 1 ? 'one sharp' : `${k.sharps} sharps`;
    return `For ${k.label}, the key signature contains ${noun}: ${list}. Its relative ${rel.mode} is ${rel.label}.`;
  }
  const list = FLAT_ORDER.slice(0, k.flats).join(', ');
  const noun = k.flats === 1 ? 'one flat' : `${k.flats} flats`;
  return `For ${k.label}, the key signature contains ${noun}: ${list}. Its relative ${rel.mode} is ${rel.label}.`;
}

export function calculateKeySignature(input: KeySignatureInput): KeySignatureResult {
  const k = resolveActiveKey(input);
  const accidentals = accidentalsFor(k.sharps, k.flats);
  const relative = getKey(k.relativeId);
  const parallel = getKey(k.parallelId);
  const enharmonic = k.enharmonicId ? getKey(k.enharmonicId) : null;

  const majorForCount =
    k.sharps > 0
      ? findBySharps(k.sharps, 'major')!
      : k.flats > 0
        ? findByFlats(k.flats, 'major')!
        : getKey('C');
  const minorForCount =
    k.sharps > 0
      ? findBySharps(k.sharps, 'minor')!
      : k.flats > 0
        ? findByFlats(k.flats, 'minor')!
        : getKey('Am');

  const accidentalsJoined =
    accidentals.length === 0 ? 'None (open key)' : accidentals.join(', ');

  const summaryText = [
    `${k.label}`,
    k.sharps > 0 ? `${k.sharps} sharp${k.sharps === 1 ? '' : 's'}` : null,
    k.flats > 0 ? `${k.flats} flat${k.flats === 1 ? '' : 's'}` : null,
    k.sharps === 0 && k.flats === 0 ? 'no accidentals' : null,
    `accidentals: ${accidentalsJoined}`,
    `relative: ${relative.label}`,
    `parallel: ${parallel.label}`,
    enharmonic ? `enharmonic: ${enharmonic.label}` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return {
    keyId: k.id,
    keyLabel: k.label,
    mode: k.mode,
    sharps: k.sharps,
    flats: k.flats,
    accidentals,
    accidentalsJoined,
    relativeId: relative.id,
    relativeLabel: relative.label,
    parallelId: parallel.id,
    parallelLabel: parallel.label,
    enharmonicId: enharmonic?.id ?? null,
    enharmonicLabel: enharmonic?.label ?? null,
    interpretation: buildInterpretation(k),
    fifthsIndex: k.fifthsIndex,
    majorForCount: majorForCount.id,
    minorForCount: minorForCount.id,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

/** Pure helpers exported for tests / tables. */
export function getAccidentals(sharps: number, flats: number): readonly string[] {
  return accidentalsFor(sharps, flats);
}

export function getKeySignatureById(id: KeyId) {
  return getKey(id);
}

export function formatResultSummary(
  result: KeySignatureResult,
  pageUrl: string,
): string {
  return `${result.summaryText}\n${pageUrl}`;
}
