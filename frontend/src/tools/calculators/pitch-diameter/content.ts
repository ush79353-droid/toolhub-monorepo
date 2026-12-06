import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PITCH_DIAMETER_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What Is Pitch Diameter?' },
  { id: 'formula', label: 'Metric Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const PITCH_DIAMETER_FAQS = [
  {
    question: 'What is pitch diameter?',
    answer:
      'Pitch diameter is the diameter of an imaginary cylinder where the thread ridge and groove widths are equal. It governs how external and internal threads fit.',
  },
  {
    question: 'What do 6g and 6H mean?',
    answer:
      'The number is the tolerance grade (zone width). The letter is the fundamental deviation: lowercase e/f/g/h for external threads, uppercase G/H for internal threads.',
  },
] as const;
