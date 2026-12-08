import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sf-reference', label: 'Reference' },
  { id: 'sf-cost', label: 'Calculating Cost Per Square Foot' },
  { id: 'sf-faq', label: 'FAQs' },
];

export const SF_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I find square footage of an irregular lot?',
    answer:
      'Split the surface into rectangles, triangles, circles, or other simple shapes, calculate each area, then add the totals.',
  },
  {
    question: 'What is Heron’s formula?',
    answer:
      'For sides a, b, c: s = (a+b+c)/2 and area = √[s(s−a)(s−b)(s−c)]. The sides must satisfy the triangle inequality.',
  },
  {
    question: 'Does price estimate materials and labor?',
    answer:
      'Price × total area in the selected price unit is a materials-style estimate only. Labor, waste, and coats are not included.',
  },
];
