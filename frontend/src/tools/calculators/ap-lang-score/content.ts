import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { AP_THRESHOLDS, COMPOSITE_MAX } from './types';

export const AP_LANG_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'aplang-what', label: 'What is AP® Lang score?' },
  { id: 'aplang-dist', label: 'AP® Lang score distribution' },
  { id: 'aplang-calc', label: 'How to calculate AP® Lang score' },
  {
    id: 'aplang-how',
    label: 'How to use the AP® Language and Composition score calculator',
  },
  { id: 'aplang-faq', label: 'FAQs' },
];

export const AP_LANG_FAQS: readonly FAQItem[] = [
  {
    question: 'When do AP® Lang scores come out?',
    answer:
      'AP scores are typically released in early July for May exams. Exact dates vary by year — check College Board’s AP Students site for the current schedule.',
  },
  {
    question: 'How is the AP® Lang exam scored?',
    answer:
      'Multiple-choice (45 questions) is 45% of the composite. Three essays (Synthesis, Rhetorical Analysis, Argument) use a 6-point rubric each and together are 55%. The weighted composite maps to an AP® score 1–5; official cutoffs are set yearly by College Board.',
  },
  {
    question: 'How do I find AP® Lang score?',
    answer:
      'Enter your estimated Reading correct count and three essay rubric scores in this calculator to get a practice composite and estimated 1–5. Official scores appear in your College Board account after release.',
  },
  {
    question: 'Is a 3 a good AP® Lang score?',
    answer:
      'A 3 is classified as “Qualified” and may meet credit or placement requirements at some colleges. Policies differ — verify each school’s AP chart.',
  },
  {
    question: 'What is the highest AP® Lang score?',
    answer: 'The highest possible AP® score is 5.',
  },
  {
    question: 'How many points is each AP Lang essay worth?',
    answer:
      'Each essay is scored on a 6-point rubric: Thesis (0–1), Evidence and Commentary (0–4), and Sophistication (0–1).',
  },
  {
    question: 'How many multiple-choice questions are on AP Lang?',
    answer:
      'The current CED format has 45 multiple-choice questions (about 23–25 reading and 20–22 writing), worth 45% of the exam score.',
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
