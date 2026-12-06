import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const OSTEOPOROSIS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the OST Score?' },
  { id: 'formula', label: 'Formula and Bands' },
  { id: 'limits', label: 'Limits' },
  { id: 'faq', label: 'FAQ' },
];

export const OSTEOPOROSIS_FAQS = [
  {
    question: 'How is the OST score calculated?',
    answer:
      'OST = 0.2 × (body weight in kilograms − age in years), which is the same as (weight kg − age) ÷ 5. Full floating precision is kept; the display may round for readability.',
  },
  {
    question: 'What do the women’s risk bands mean?',
    answer:
      'Educational postmenopausal cutoffs (Ahmadzadeh et al., 2014 / PMC4301225): low when OST > 1, moderate when −3 < OST < 1 (and OST = 1), and high when OST ≤ −3. USPSTF materials often also mention OST < 2 as an increased-risk threshold when considering DXA for postmenopausal women younger than 65.',
  },
  {
    question: 'Why is there no three-tier band for men?',
    answer:
      'USPSTF finds insufficient evidence to recommend routine osteoporosis screening in men. This calculator still shows the numeric OST for men but does not invent unsupported male category labels.',
  },
] as const;
