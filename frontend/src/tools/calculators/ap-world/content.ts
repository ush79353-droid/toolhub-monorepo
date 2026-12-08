import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { AP_SCORE_BOUNDARIES, COMPOSITE_MAX } from './types';

export const AP_WORLD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'apworld-intro', label: 'AP® World Calculator' },
  { id: 'apworld-dist', label: 'AP® World score distribution' },
  { id: 'apworld-calc', label: 'How to calculate AP® World score' },
  { id: 'apworld-convert', label: 'AP World score conversion table' },
  { id: 'apworld-units', label: 'What are AP® World units?' },
  { id: 'apworld-faq', label: 'FAQs' },
];

export const AP_WORLD_FAQS: readonly FAQItem[] = [
  {
    question: 'How long is the AP® World History exam?',
    answer:
      'AP World History: Modern typically includes Section I (multiple-choice and short-answer) and Section II (DBQ and LEQ). Check College Board’s current course and exam description for exact timing for your exam year.',
  },
  {
    question: 'When do AP® World scores come out?',
    answer:
      'AP scores are generally released in the summer after May exams. Exact dates vary by year — check College Board’s AP Students site for the current schedule.',
  },
  {
    question: 'Is AP® World History hard?',
    answer:
      'The exam expects historical knowledge across nine units plus analysis, source interpretation, and timed writing (SAQ, DBQ, LEQ). Difficulty depends on preparation, reading stamina, and writing practice.',
  },
  {
    question: 'How do I calculate AP® World scores?',
    answer:
      'Weight MCQ at 40%, SAQ total at 20%, DBQ at 25%, and LEQ at 15% onto a 0–100 composite, then map that composite to an estimated AP® score 1–5. Official College Board cutoffs are set per administration.',
  },
  {
    question: 'Is a 4 a good AP® World score?',
    answer:
      'A 4 is “Well qualified” and may earn college credit or placement depending on the institution. Always check each school’s AP credit policy.',
  },
  {
    question: 'What is a good AP® World score?',
    answer:
      'Scores run from 1 (No recommendation) to 5 (Extremely well qualified). Many colleges treat 3+ as the minimum for credit consideration, but policies vary.',
  },
  {
    question: 'Can I estimate my AP® World score before the exam results?',
    answer:
      'Yes — enter estimated MCQ, SAQ, DBQ, and LEQ performance here for an unofficial composite and 1–5 prediction. Official scores appear in your College Board account after release.',
  },
];

export const CONVERSION_ROWS = AP_SCORE_BOUNDARIES.map((row) => ({
  ap: row.ap,
  range:
    row.ap === 5
      ? `${row.minComposite}–${COMPOSITE_MAX}`
      : `${row.minComposite}–${row.maxComposite}`,
  label: row.label,
}));
