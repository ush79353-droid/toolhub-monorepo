import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SPINDLE_SPACING_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How to Space Spindles' },
  { id: 'formula', label: 'Even and Centered Layouts' },
  { id: 'faq', label: 'FAQ' },
];

export const SPINDLE_SPACING_FAQS = [
  {
    question: 'How do I space 2 cm spindles across 75 cm at 10 cm max?',
    answer:
      'Six spindles. Even spacing 9.0 cm throughout, or centered with 6.5 cm ends and 10 cm gaps.',
  },
] as const;
