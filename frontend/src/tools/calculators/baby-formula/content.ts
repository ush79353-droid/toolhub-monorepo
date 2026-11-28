import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BABY_FORMULA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Baby Formula Calculator' },
  { id: 'charts', label: 'Feeding charts' },
  { id: 'how', label: 'How to use this calculator' },
  { id: 'baby-formula-faq', label: 'Frequently Asked Questions' },
];

export const BABY_FORMULA_FAQS: readonly FAQItem[] = [
  {
    question: 'How is daily volume estimated?',
    answer:
      'Age selects an educational mL/kg/day band (30–60 for days 1–4; then 150, 120, or 100). Multiply by weight in kilograms.',
  },
  {
    question: 'What happens at exactly 3 or 6 months?',
    answer:
      'This tool switches at the boundary: age ≥3 months uses 120 mL/kg/day; age ≥6 months uses 100 mL/kg/day through 12 months.',
  },
  {
    question: 'Are answers stored?',
    answer: 'No. Share uses the public page URL only.',
  },
];
