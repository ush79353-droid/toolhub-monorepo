import { collectSelectedNotes, identifyChords, pitchClassOf } from './calculation';
import type {
  ChordFinderFieldErrors,
  ChordFinderInput,
  ChordFinderResult,
} from './types';

export function evaluateChordFinder(input: ChordFinderInput): {
  errors: ChordFinderFieldErrors;
  result: ChordFinderResult | null;
  warnings: string[];
} {
  const errors: ChordFinderFieldErrors = {};
  const warnings: string[] = [];
  const collected = collectSelectedNotes(input);

  if (collected.duplicateWarning) {
    warnings.push(
      'Some notes are repeated. Duplicate notes will only be counted once.'
    );
  }

  if (collected.distinctPcs.length === 0) {
    errors.notes =
      'Please select at least three different notes to identify a chord.';
    return { errors, result: null, warnings };
  }

  if (collected.distinctPcs.length === 1) {
    errors.notes =
      'Please select at least three different notes to identify a chord.';
    return { errors, result: null, warnings };
  }

  if (collected.distinctPcs.length === 2) {
    // Allowed only for power-chord path; still evaluate.
  } else if (collected.distinctPcs.length < 3) {
    errors.notes =
      'Please select at least three different notes to identify a chord.';
    return { errors, result: null, warnings };
  }

  if (input.knowRoot) {
    const rootPc = pitchClassOf(input.root);
    if (!collected.distinctPcs.includes(rootPc)) {
      errors.root =
        'The selected root note does not match the entered chord tones. Try another root note.';
      return { errors, result: null, warnings };
    }
  }

  const result = identifyChords(input);

  if (result.matches.length === 0) {
    if (collected.distinctPcs.length === 2) {
      errors.notes =
        'No standard chord match was found for these notes. Two-note power chords (root + fifth) are supported; otherwise select at least three different notes.';
    } else {
      errors.form =
        'No standard chord match was found for these notes. Try changing your selections.';
    }
    return { errors, result, warnings };
  }

  return { errors, result, warnings };
}
