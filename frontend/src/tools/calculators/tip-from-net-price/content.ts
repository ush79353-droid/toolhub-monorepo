import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'tn-net-vs-gross', label: 'Net price vs gross price' },
  {
    id: 'tn-how-to',
    label: 'How to use the tip from net price calculator',
  },
  { id: 'tn-faq', label: 'FAQs' },
];

export const TN_FAQS: readonly FAQItem[] = [
  {
    question: "What's the difference between tipping from net or gross price?",
    answer:
      'Tipping from net price means calculating the tip before tax is applied. Tipping from gross price means applying the tip percentage to the tax-inclusive amount. Net-based tips are smaller for the same tip % when tax is positive, because tax is excluded from the tip base.',
  },
  {
    question: 'How do I calculate the tip from net price?',
    answer:
      'Identify the gross price and tax percentage, derive net as Gross ÷ (1 + Tax/100), multiply net by the tip percentage, then add the tip to the gross price for the total payable.',
  },
  {
    question:
      'How much is a 10% tip on a $100 gross price with 20% taxes?',
    answer:
      'Net = 100 ÷ 1.20 ≈ $83.33. Tip = 83.33 × 0.10 ≈ $8.33. Total = 100 + 8.33 = $108.33.',
  },
  {
    question: 'Is it better to tip from net price or gross price?',
    answer:
      'It depends on local customs, personal preference, and the tipping convention you follow. Neither method is universally mandatory—choose the approach that matches the situation you are in.',
  },
];
