import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BEAM_DEFLECTION_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What This Beam Deflection Calculator Does' },
  { id: 'formula', label: 'How Deflection Is Calculated' },
  { id: 'faq', label: 'FAQ' },
];

export const BEAM_DEFLECTION_FAQS = [
  {
    question: 'What is the midspan point-load formula?',
    answer:
      'For a simply-supported beam, δ_max = P L³ / (48 E I). Omni’s pine-bench sample gives about 2.585 mm.',
  },
  {
    question: 'Can I enter EI instead of E and I?',
    answer:
      'Yes. If flexural rigidity EI is provided, it is used directly so E×I is not double-counted.',
  },
] as const;
