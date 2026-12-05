import {
  MAX_HISTORY,
  MODEL_NOTE,
  type DecisionEntry,
  type YesNoAnswer,
  type YesNoGeneratorResult,
  type YesNoStatistics,
} from './types';

export type RandomBitSource = () => 0 | 1;

/** Cryptographic LSB when available; Math.random fallback for non-crypto environments. */
export function createCryptoBitSource(): RandomBitSource {
  if (
    typeof globalThis !== 'undefined' &&
    globalThis.crypto &&
    typeof globalThis.crypto.getRandomValues === 'function'
  ) {
    return () => {
      const values = new Uint32Array(1);
      globalThis.crypto.getRandomValues(values);
      return (values[0]! & 1) === 0 ? 0 : 1;
    };
  }
  return () => (Math.random() < 0.5 ? 0 : 1);
}

/**
 * Unbiased YES/NO when `source` returns a fair bit.
 * Injectable for deterministic tests — never call during SSR for real answers.
 */
export function generateYesOrNo(
  source: RandomBitSource = createCryptoBitSource()
): YesNoAnswer {
  return source() === 0 ? 'YES' : 'NO';
}

export function calculateDecisionStatistics(
  history: readonly DecisionEntry[]
): YesNoStatistics {
  const total = history.length;
  let yesCount = 0;
  let noCount = 0;
  for (const e of history) {
    if (e.answer === 'YES') yesCount += 1;
    else noCount += 1;
  }
  return {
    total,
    yesCount,
    noCount,
    yesPercentage: total > 0 ? Math.round((yesCount / total) * 10000) / 100 : 0,
    noPercentage: total > 0 ? Math.round((noCount / total) * 10000) / 100 : 0,
  };
}

export function limitDecisionHistory(
  history: readonly DecisionEntry[],
  max = MAX_HISTORY
): DecisionEntry[] {
  if (history.length <= max) return [...history];
  return history.slice(0, max);
}

let decisionSeq = 0;

export function createDecisionEntry(
  question: string,
  answer: YesNoAnswer,
  createdAt: number = Date.now()
): DecisionEntry {
  decisionSeq += 1;
  return {
    id: `d-${createdAt}-${decisionSeq}`,
    question: question.trim(),
    answer,
    createdAt,
  };
}

export function formatDecision(answer: YesNoAnswer): string {
  return `${answer}!`;
}

export function formatCopyAnswer(
  question: string,
  answer: YesNoAnswer | null
): string {
  if (answer == null) return '';
  const q = question.trim();
  if (q) {
    return `Question: ${q}\nAnswer: ${formatDecision(answer)}`;
  }
  return formatDecision(answer);
}

export function formatShareText(
  question: string,
  answer: YesNoAnswer | null
): string {
  if (answer == null) return '';
  const q = question.trim();
  if (q) {
    return [
      'I asked the Omega Calculators Yes or No Generator:',
      '',
      q,
      '',
      `The answer was: ${formatDecision(answer)}`,
    ].join('\n');
  }
  return `The Omega Calculators Yes or No Generator said: ${formatDecision(answer)}`;
}

export function formatResultSummary(
  question: string,
  answer: YesNoAnswer | null,
  stats: YesNoStatistics,
  pageUrl: string
): string {
  return [
    'Yes or No Generator — Omega Calculators',
    formatCopyAnswer(question, answer) || 'No answer yet',
    '',
    `Session (last ${MAX_HISTORY} max): ${stats.total} · YES ${stats.yesCount} (${stats.yesPercentage}%) · NO ${stats.noCount} (${stats.noPercentage}%)`,
    MODEL_NOTE,
    pageUrl,
  ].join('\n');
}

export function emptyResult(): YesNoGeneratorResult {
  return {
    currentAnswer: null,
    history: [],
    stats: calculateDecisionStatistics([]),
    modelNote: MODEL_NOTE,
  };
}

export function appendDecision(
  prev: YesNoGeneratorResult,
  question: string,
  answer: YesNoAnswer
): YesNoGeneratorResult {
  const entry = createDecisionEntry(question, answer);
  const history = limitDecisionHistory([entry, ...prev.history]);
  return {
    currentAnswer: answer,
    history,
    stats: calculateDecisionStatistics(history),
    modelNote: MODEL_NOTE,
  };
}
