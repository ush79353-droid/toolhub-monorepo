import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { AP_THRESHOLDS, COMPOSITE_MAX } from './types';

export const AP_BIO_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'apbio-what', label: 'What is AP® Biology score?' },
  { id: 'apbio-chart', label: 'AP® Biology score conversion chart' },
  { id: 'apbio-dist', label: 'AP® Biology score distribution' },
  { id: 'apbio-how', label: 'How to use the AP® Bio score calculator' },
  { id: 'apbio-faq', label: 'FAQs' },
];

export const AP_BIO_FAQS: readonly FAQItem[] = [
  {
    question: 'How long is the AP® Bio exam?',
    answer:
      'The current College Board format is about 3 hours: 60 multiple-choice questions in 90 minutes and six free-response questions in 90 minutes. Timing can change — confirm on AP Central before exam day.',
  },
  {
    question: 'How hard is AP® Biology?',
    answer:
      'Many students find it challenging because it mixes content knowledge with experimental design, data analysis, and scientific reasoning. Difficulty is personal — practice exams are the best gauge.',
  },
  {
    question: 'Is a 4 a good AP® Bio score?',
    answer:
      'A 4 is labeled “Well qualified.” Many colleges grant credit or placement for a 4, but policies differ — check each school’s AP credit chart.',
  },
  {
    question: 'When do AP® Bio scores come out?',
    answer:
      'AP scores are typically released in early July for May exams. Exact dates are announced by College Board each year.',
  },
  {
    question: 'How do I calculate AP® Bio score?',
    answer:
      'Count MC correct answers, score FRQs with the rubric, apply section weighting to a composite, then map the composite to 1–5 with estimated thresholds. Official cutoffs are set yearly by College Board and are not published in full.',
  },
  {
    question: 'What is the highest AP® Biology score?',
    answer: 'The highest possible AP® score is 5.',
  },
  {
    question: 'Can I get college credit for AP Biology?',
    answer:
      'Yes at many institutions, usually starting at a 3, 4, or 5 depending on the college and major. Always verify the receiving school’s policy.',
  },
];

/** Illustrative composite ranges on the 0–120 weighted practice scale. */
export const CONVERSION_ROWS = AP_THRESHOLDS.map((row, index) => {
  const upper =
    index === 0 ? COMPOSITE_MAX : AP_THRESHOLDS[index - 1].minComposite - 1;
  return {
    ap: row.ap,
    range: `${row.minComposite}–${upper}`,
    label: row.label,
  };
});
