import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BOLT_TORQUE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What This Bolt Torque Calculator Does' },
  { id: 'formula', label: 'How Torque Is Estimated' },
  { id: 'faq', label: 'FAQ' },
];

export const BOLT_TORQUE_FAQS = [
  {
    question: 'What is the formula?',
    answer:
      'T = K × F × d × (1 − l/100), with d in meters. Omni’s zinc-plated example with 40% lubrication yields 187.5 lbf·ft for the documented imperial inputs.',
  },
] as const;
