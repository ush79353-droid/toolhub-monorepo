import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CARBON_EQUIVALENT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What Carbon Equivalent Means' },
  { id: 'formula', label: 'Formulas (AWS, IIW, JWES, Pcm)' },
  { id: 'faq', label: 'FAQ' },
];

export const CARBON_EQUIVALENT_FAQS = [
  {
    question: 'Which formula should I use?',
    answer:
      'CE (IIW) is widely used for carbon–manganese steels. AWS includes silicon with manganese. JWES (WES) uses a different weighting. Pcm (Ito–Bessyo) is often preferred for low-carbon microalloyed steels. Follow your governing welding code.',
  },
] as const;
