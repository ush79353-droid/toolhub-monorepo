/**
 * Superscript Generator — reuses verified maps from Subscript Generator.
 */

import {
  convertToSubscript,
  convertToSuperscript,
} from '../subscript/calculation';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type SuperscriptGeneratorResult,
} from './types';

export { convertToSubscript, convertToSuperscript };

export function generateSuperscriptResult(
  superscriptText: string,
  subscriptText: string
): SuperscriptGeneratorResult {
  const superscript = convertToSuperscript(superscriptText);
  const subscript = convertToSubscript(subscriptText);
  return {
    superscript,
    subscript,
    summaryText: [
      'Superscript Generator',
      '',
      `Superscript: ${superscript}`,
      `Subscript: ${subscript}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: SuperscriptGeneratorResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
