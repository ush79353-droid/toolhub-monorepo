import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOOR_HEADER_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What This Header Chart Does' },
  { id: 'formula', label: 'Span Chart Rule' },
  { id: 'faq', label: 'FAQ' },
];

export const DOOR_HEADER_FAQS = [
  {
    question: 'Is this an engineered header size?',
    answer:
      'No. This is a simplified span chart (depth × 12 in). Real headers require load, species, grade, and code review by a qualified professional.',
  },
] as const;
