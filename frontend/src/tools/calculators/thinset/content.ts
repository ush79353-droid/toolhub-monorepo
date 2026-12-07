import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const THINSET_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What is thinset?' },
  { id: 'formula', label: 'How to calculate' },
  { id: 'faq', label: 'FAQ' },
];

export const THINSET_FAQS = [
  {
    question: 'What density does this calculator use?',
    answer:
      'Default wet thinset density is 2162 kg/m³ with 50% dry material (1:1 water:dry), matching Omni’s worked example.',
  },
  {
    question: 'Why does tile size change thickness?',
    answer:
      'Larger tiles need thicker thinset beds. Choosing a tile preset updates the recommended thickness and trowel note; you can still edit thickness.',
  },
] as const;
