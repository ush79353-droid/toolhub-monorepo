import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { AP_THRESHOLDS, COMPOSITE_MAX } from './types';

export const AP_CHEM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'apchem-what', label: 'What is AP® Chemistry?' },
  { id: 'apchem-dist', label: 'AP® Chem score distribution' },
  { id: 'apchem-break', label: 'AP® Chem score breakdown' },
  { id: 'apchem-how', label: 'How to use the AP® Chem score calculator' },
  { id: 'apchem-faq', label: 'FAQs' },
];

export const AP_CHEM_FAQS: readonly FAQItem[] = [
  {
    question: 'When do AP® Chem scores come out?',
    answer:
      'AP scores are typically released in early July for May exams. Exact timing can vary by year and how you access scores — check College Board’s AP Students site for the current schedule.',
  },
  {
    question: 'How long is the AP® Chem exam?',
    answer:
      'The current CED format is 3 hours 15 minutes: 60 multiple-choice questions in 90 minutes and seven free-response questions in 105 minutes. Confirm on AP Central before exam day.',
  },
  {
    question: 'Is AP® Chem hard?',
    answer:
      'Many students find it demanding because it mixes quantitative problem-solving, conceptual chemistry, reaction analysis, and free-response lab reasoning. Difficulty is personal — timed practice is the best gauge.',
  },
  {
    question: 'How many units are in AP® Chemistry?',
    answer:
      'The course framework organizes nine units: Atomic Structure and Properties; Compound Structure and Properties; Properties of Substances and Mixtures; Chemical Reactions; Kinetics; Thermochemistry; Principles of Equilibrium; Acids and Bases; and Thermodynamics and Electrochemistry.',
  },
  {
    question: 'Is a 4 a good AP® Chem score?',
    answer:
      'A 4 is labeled “Very well qualified” and is generally a strong score. Credit and placement still depend on each college’s AP policy.',
  },
  {
    question: 'How do I calculate AP® Chem score?',
    answer:
      'Count MC correct answers, score the three long and four short FRQs with the rubric, weight each section at 50% onto a 0–100 composite, then map with estimated thresholds. Official cutoffs are set yearly by College Board.',
  },
  {
    question: 'What is the highest AP® Chemistry score?',
    answer: 'The highest possible AP® score is 5.',
  },
];

export const CONVERSION_ROWS = AP_THRESHOLDS.map((row, index) => {
  const upper =
    index === 0 ? COMPOSITE_MAX : AP_THRESHOLDS[index - 1].minComposite - 1;
  return {
    ap: row.ap,
    range: `${row.minComposite}–${upper}`,
    label: row.label,
  };
});
