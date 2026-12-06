import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GOUT_DIAGNOSIS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What is this score?' },
  { id: 'variables', label: 'Seven variables' },
  { id: 'interpretation', label: 'Score groups' },
  { id: 'faq', label: 'FAQ' },
];

export const GOUT_DIAGNOSIS_FAQS = [
  {
    question: 'Does a high score prove I have gout?',
    answer:
      'No. The Janssens rule estimates how often gout was present in the original acute monoarthritis validation cohort. Crystal identification in synovial fluid remains the reference standard when diagnosis changes management.',
  },
  {
    question: 'Why is serum uric acid only one item?',
    answer:
      'Hyperuricemia is common and not specific during flares. The rule treats serum urate above 5.88 mg/dL (0.35 mmol/L) as one weighted clue among clinical features — not as a standalone diagnosis.',
  },
] as const;