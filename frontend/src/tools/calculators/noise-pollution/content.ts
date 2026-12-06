import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const NOISE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is Maximal Noise Exposure Time?' },
  { id: 'formula', label: 'NIOSH Formula' },
  { id: 'limits', label: 'Limits & Caveats' },
  { id: 'faq', label: 'FAQ' },
];

export const NOISE_FAQS = [
  {
    question: 'Which standard does this calculator use?',
    answer:
      'The NIOSH recommended exposure limit: 85 dBA for 8 hours with a 3 dB exchange rate. OSHA permissible exposure uses different criterion and exchange values — do not treat this output as an OSHA compliance determination.',
  },
  {
    question: 'Why might a screenshot show a different time for the same dB?',
    answer:
      'Some illustrations mix standards or round coarsely. Under NIOSH, 91 dBA allows about 2 hours; 95 dBA allows about 47–48 minutes, not 2 hours.',
  },
] as const;
