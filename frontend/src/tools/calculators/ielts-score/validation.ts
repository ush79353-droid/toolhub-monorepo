import {
  buildIeltsScoreResult,
  getListeningBandScore,
  getReadingBandScore,
  getSpeakingBandScore,
  getWritingBandScore,
  parseBand,
  parseRawCorrect,
} from './calculation';
import {
  createBlankInput,
  type IeltsScoreFieldErrors,
  type IeltsScoreInput,
  type IeltsScoreResult,
} from './types';

function bandFieldError(
  raw: string,
  label: string,
): string | undefined {
  if (!raw.trim()) return undefined;
  if (parseBand(raw) == null) {
    return `${label} must be 0–9 in 0.5 steps.`;
  }
  return undefined;
}

export function validateIELTSInputs(
  input: IeltsScoreInput,
): IeltsScoreFieldErrors {
  const errors: IeltsScoreFieldErrors = {};

  if (
    input.listeningCorrect.trim() &&
    parseRawCorrect(input.listeningCorrect) == null
  ) {
    errors.listeningCorrect = 'Enter correct answers 0–40.';
  }
  if (
    input.readingCorrect.trim() &&
    parseRawCorrect(input.readingCorrect) == null
  ) {
    errors.readingCorrect = 'Enter correct answers 0–40.';
  }

  if (input.writingMode === 'direct') {
    const e = bandFieldError(input.writingDirect, 'Writing band');
    if (e) errors.writingDirect = e;
  } else {
    const eTa = bandFieldError(input.writingTa, 'Task Achievement');
    const eCc = bandFieldError(input.writingCc, 'Coherence & Cohesion');
    const eLr = bandFieldError(input.writingLr, 'Lexical Resource');
    const eGra = bandFieldError(input.writingGra, 'Grammar');
    const eT1 = bandFieldError(input.writingTask1, 'Task 1');
    const eT2 = bandFieldError(input.writingTask2, 'Task 2');
    if (eTa) errors.writingTa = eTa;
    if (eCc) errors.writingCc = eCc;
    if (eLr) errors.writingLr = eLr;
    if (eGra) errors.writingGra = eGra;
    if (eT1) errors.writingTask1 = eT1;
    if (eT2) errors.writingTask2 = eT2;
    if (
      (input.writingTask1.trim() && !input.writingTask2.trim()) ||
      (!input.writingTask1.trim() && input.writingTask2.trim())
    ) {
      errors.writingTask2 = 'Enter both Task 1 and Task 2, or use the four criteria.';
    }
  }

  if (input.speakingMode === 'direct') {
    const e = bandFieldError(input.speakingDirect, 'Speaking band');
    if (e) errors.speakingDirect = e;
  } else {
    const eFc = bandFieldError(input.speakingFc, 'Fluency & Coherence');
    const eLr = bandFieldError(input.speakingLr, 'Lexical Resource');
    const eGra = bandFieldError(input.speakingGra, 'Grammar');
    const ePr = bandFieldError(input.speakingPron, 'Pronunciation');
    if (eFc) errors.speakingFc = eFc;
    if (eLr) errors.speakingLr = eLr;
    if (eGra) errors.speakingGra = eGra;
    if (ePr) errors.speakingPron = ePr;
  }

  return errors;
}

export function evaluateIeltsScore(input: IeltsScoreInput): {
  errors: IeltsScoreFieldErrors;
  result: IeltsScoreResult | null;
  incomplete: boolean;
  listeningBand: number | null;
  readingBand: number | null;
  writingBand: number | null;
  speakingBand: number | null;
} {
  const errors = validateIELTSInputs(input);
  if (Object.keys(errors).length > 0) {
    return {
      errors,
      result: null,
      incomplete: true,
      listeningBand: null,
      readingBand: null,
      writingBand: null,
      speakingBand: null,
    };
  }

  const listeningCorrect = parseRawCorrect(input.listeningCorrect);
  const readingCorrect = parseRawCorrect(input.readingCorrect);
  const listeningBand =
    listeningCorrect != null
      ? getListeningBandScore(listeningCorrect)
      : null;
  const readingBand =
    readingCorrect != null
      ? getReadingBandScore(readingCorrect, input.testType)
      : null;

  const writingBand = getWritingBandScore({
    mode: input.writingMode,
    direct: parseBand(input.writingDirect),
    ta: parseBand(input.writingTa),
    cc: parseBand(input.writingCc),
    lr: parseBand(input.writingLr),
    gra: parseBand(input.writingGra),
    task1: parseBand(input.writingTask1),
    task2: parseBand(input.writingTask2),
  });

  const speakingBand = getSpeakingBandScore({
    mode: input.speakingMode,
    direct: parseBand(input.speakingDirect),
    fc: parseBand(input.speakingFc),
    lr: parseBand(input.speakingLr),
    gra: parseBand(input.speakingGra),
    pron: parseBand(input.speakingPron),
  });

  if (
    listeningCorrect == null ||
    readingCorrect == null ||
    writingBand == null ||
    speakingBand == null
  ) {
    return {
      errors,
      result: null,
      incomplete: true,
      listeningBand,
      readingBand,
      writingBand,
      speakingBand,
    };
  }

  const result = buildIeltsScoreResult({
    testType: input.testType,
    listeningCorrect,
    readingCorrect,
    writingBand,
    speakingBand,
  });

  if (!result) {
    return {
      errors: { form: 'Unable to calculate IELTS overall band.' },
      result: null,
      incomplete: false,
      listeningBand,
      readingBand,
      writingBand,
      speakingBand,
    };
  }

  return {
    errors: {},
    result,
    incomplete: false,
    listeningBand,
    readingBand,
    writingBand,
    speakingBand,
  };
}

export function applyIeltsEdit(
  prev: IeltsScoreInput,
  patch: Partial<IeltsScoreInput>,
): IeltsScoreInput {
  return { ...prev, ...patch };
}

export function resetIELTSCalculator(
  testType: IeltsScoreInput['testType'] = 'academic',
): IeltsScoreInput {
  return createBlankInput(testType);
}
